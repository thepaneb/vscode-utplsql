import * as path from 'node:path';
import * as vscode from 'vscode';
import { getExtensionLocale, readConfig, type UtConfig } from './config';
import {
  type CoverageOutputKind,
  classifyCoverageOutput,
  coverageHtmlReportPath,
  prepareCoverageHtmlReport,
  writeCoverageHtmlReport,
  xmlRootTag,
} from './coverage';
import { mapOracleError, ReporterNotFoundError, UtplsqlError } from './errors';
import { t } from './i18n';
import { parseJUnit } from './junit';
import { logger } from './logger';
import { clearOracleMetadataCache, oracleMetadataCache } from './metadataCache';
import { ensureOracleClient } from './oracleClient';
import { sanitizeSchemaPrefix } from './oracleIdentifiers';
import { pollOutputStream } from './oraclePoll';
import {
  buildCoverageScope,
  buildRandomOrderParams,
  buildReporterList,
  buildRunCall,
} from './oracleRunCall';
import type { PerfProbe } from './perf';
import { maskConnection, redactConnection } from './redact';
import { applyCoverageFromXml, applyResultsFromCases, countResults } from './results';
import type { RunEventBus } from './runEvents';
import type { TestStateManager } from './state';
import {
  looksLikeTnsAlias,
  readTnsnamesFile,
  resolveTnsAlias,
  TNSNAMES_FILENAME,
} from './tnsnames';

type OraclePool = import('oracledb').Pool;
type OracleConnection = import('oracledb').Connection;

/** Versão mínima do utPLSQL exigida pela extensão (PRD-68 RF4). */
export const UTPLSQL_MIN_VERSION = '3.1.0';

/** Comparação semver simplificada (major.minor.patch); tolera prefixo `v`. */
export function semverLt(a: string, b: string): boolean {
  const pa = a.replace(/^v/, '').split('.');
  const pb = b.replace(/^v/, '').split('.');
  for (let i = 0; i < 3; i++) {
    const x = Number.parseInt(pa[i] ?? '0', 10) || 0;
    const y = Number.parseInt(pb[i] ?? '0', 10) || 0;
    if (x !== y) return x < y;
  }
  return false;
}

export function parseConnString(connStr: string): {
  user: string;
  password: string;
  connectionString: string;
} {
  // Split no último '@' e no primeiro '/' das credenciais, para aceitar
  // senhas contendo '/' ou '@'. O connectString é entregue ao oracledb
  // inalterado (Easy Connect, TNS alias, SID…).
  const at = connStr.lastIndexOf('@');
  const cred = at >= 0 ? connStr.slice(0, at) : connStr;
  const connectionString = at >= 0 ? connStr.slice(at + 1) : '';
  const slash = cred.indexOf('/');
  const user = slash >= 0 ? cred.slice(0, slash) : cred;
  const password = slash >= 0 ? cred.slice(slash + 1) : '';
  if (!user || !connectionString) {
    // Nunca ecoar a connection crua: ela contém a senha (CWE-532).
    throw new Error(
      t(getExtensionLocale(), 'oracleRunner.badConnFormat', { conn: maskConnection(connStr) }),
    );
  }
  return { user, password, connectionString };
}

/**
 * Usuário (login) da connection string, em maiúsculas, ou `undefined` se o
 * formato for inválido. Tolera connection sem senha (`user@host/service`) —
 * o que `connStr.split('/')[0]` não faz.
 */
export function connectionUser(connection: string): string | undefined {
  try {
    return parseConnString(connection).user.toUpperCase() || undefined;
  } catch {
    // Formato inválido: o chamador decide como reportar (não há usuário).
    return undefined;
  }
}

let currentPool: { pool: OraclePool; key: string; connection: string } | undefined;
let activeOracleActivities = 0;
let globalPerfProbe: PerfProbe | undefined;

/** Probe global usado pelo runner (PRD-102); `undefined` desliga a medição. */
export function setPerfProbe(probe: PerfProbe | undefined): void {
  globalPerfProbe = probe;
}

/**
 * Token de atividade Oracle (PRD-101): cobre run, cobertura, export, discovery
 * e demais operações que usam o pool. `end()` é idempotente e, no último
 * token, fecha o pool ocioso quando `oraclePoolCloseAfterRun` está ligado.
 */
export interface OracleActivity {
  end(): Promise<void>;
}

export function beginOracleActivity(cfg: UtConfig = readConfig()): OracleActivity {
  activeOracleActivities += 1;
  let ended = false;
  return {
    async end(): Promise<void> {
      if (ended) return;
      ended = true;
      activeOracleActivities = Math.max(0, activeOracleActivities - 1);
      if (activeOracleActivities === 0) await closeIdleOraclePool(cfg);
    },
  };
}

/**
 * Fecha o pool atual se estiver ocioso. Remove do cache **antes** do close
 * assíncrono, para um `ensurePool` concorrente criar um novo pool em vez de
 * receber um pool fechando.
 */
export async function closeIdleOraclePool(cfg: UtConfig = readConfig()): Promise<void> {
  if (!cfg.oraclePoolCloseAfterRun) return;
  const entry = currentPool;
  if (!entry || entry.pool.connectionsInUse > 0) return;
  currentPool = undefined;
  try {
    await entry.pool.close(0);
    logger.info('pool Oracle fechado após a execução');
  } catch (e) {
    logger.warn('falha ao fechar pool Oracle ocioso', {
      error: redactConnection(String(e), entry.connection),
    });
  }
}

/**
 * Resolve o `connectString` para o driver (PRD-82 RF3): se for um alias TNS e
 * houver `tnsAdminPath` resolvido, devolve o descriptor lido do `tnsnames.ora`;
 * caso contrário devolve o valor original (Easy Connect/TNS opaco inalterado).
 * Nunca lança: `tnsnames.ora` ausente/ilegível mantém o valor original.
 */
export function resolveConnectString(connectString: string, tnsAdminPath: string): string {
  if (!tnsAdminPath || !looksLikeTnsAlias(connectString)) return connectString;
  const file = path.join(tnsAdminPath, TNSNAMES_FILENAME);
  const content = readTnsnamesFile(file);
  if (content === undefined) {
    logger.debug('resolveConnectString: tnsnames.ora inacessível', { file });
    return connectString;
  }
  return resolveTnsAlias(content, connectString) ?? connectString;
}

/**
 * Serializa criação/fechamento de pool. Duas chamadas concorrentes com a mesma
 * key não podem criar dois pools e sobrescrever `currentPool` sem fechar o
 * perdedor (BUG-06).
 */
let poolCreation: Promise<OraclePool> | undefined;

async function closeCurrentPool(): Promise<void> {
  if (currentPool) {
    const pool = currentPool.pool;
    currentPool = undefined;
    await pool.close(10).catch(() => {});
  }
}

export async function ensurePool(
  oracledb: typeof import('oracledb'),
  connection: string,
  cfg: UtConfig,
): Promise<OraclePool> {
  const key = `${connection}|${cfg.oraclePoolMin}|${cfg.oraclePoolMax}|${cfg.oraclePoolIncrement}|${cfg.oraclePoolPingInterval}|${cfg.tnsAdminPath}|${cfg.walletLocation}`;
  const client = ensureOracleClient(
    oracledb,
    cfg.oracleClientMode,
    cfg.oracleClientLibDir,
    cfg.oracleClientConfigDir,
  );
  if (client.error) {
    logger.warn('ensurePool: cliente Oracle thick não inicializou', {
      error: redactConnection(String(client.error ?? ''), connection),
    });
  }
  if (currentPool?.key === key) return currentPool.pool;

  // Se outra chamada já está criando, espera e reavalia a key. A criação em si
  // é registrada em `poolCreation` para que `closeOraclePool()` também espere.
  if (poolCreation) {
    await poolCreation.catch(() => {});
    if (currentPool?.key === key) return currentPool.pool;
  }

  const creation = (async () => {
    if (currentPool?.key === key) return currentPool.pool;
    clearOracleMetadataCache();
    await closeCurrentPool();
    const parsed = parseConnString(connection);
    const pool = await oracledb.createPool({
      user: parsed.user,
      password: parsed.password,
      connectString: resolveConnectString(parsed.connectionString, cfg.tnsAdminPath),
      poolMin: cfg.oraclePoolMin,
      poolMax: cfg.oraclePoolMax,
      poolIncrement: cfg.oraclePoolIncrement,
      poolPingInterval: cfg.oraclePoolPingInterval,
      stmtCacheSize: 30,
      ...(cfg.walletLocation ? { walletLocation: cfg.walletLocation } : {}),
      ...(cfg.walletPassword ? { walletPassword: cfg.walletPassword } : {}),
    });
    // `poolCreation` serializa as criações; `closeOraclePool()` espera a
    // criação em andamento antes de fechar. Não há pool "perdedor" aqui.
    currentPool = { pool, key, connection };
    return pool;
  })();

  poolCreation = creation;
  try {
    return await creation;
  } finally {
    if (poolCreation === creation) poolCreation = undefined;
  }
}

/**
 * Marca o pool para recriação no próximo `ensurePool` (lazy), sem derrubar
 * conexões em uso (PRD-66 RF4).
 */
export function invalidatePool(): void {
  if (currentPool) currentPool.key = '';
  clearOracleMetadataCache();
}

/**
 * Descarta o pool atual após um abort (timeout/cancelamento — PRD-150 RF2).
 * Em thick, conexões quebradas por `break()` voltam ao pool e o próximo
 * checkout pode pendurar; aqui o pool é removido do cache imediatamente e
 * fechado em background com drain, sem bloquear a próxima execução nem
 * interromper outras atividades que ainda usem uma conexão.
 */
export function discardOraclePool(): void {
  const entry = currentPool;
  if (!entry) return;
  currentPool = undefined;
  // Drain em background: outras atividades (script/discovery) podem estar com
  // uma conexão do pool; `close(0)` as mataria no meio da operação.
  void entry.pool.close(10).catch((e) => {
    logger.warn('falha ao descartar pool Oracle após abort', {
      error: redactConnection(String(e), entry.connection),
    });
  });
}

export async function closeOraclePool(): Promise<void> {
  // Não fecha o pool enquanto uma criação concorrente está em andamento; senão
  // o `ensurePool` terminaria com um pool já fechado.
  if (poolCreation) await poolCreation.catch(() => {});
  await closeCurrentPool();
}

/**
 * Executa `fn` com uma conexão Oracle (pool ou raw) garantindo o fechamento.
 * Retorna `undefined` se a conexão não puder ser aberta (PRD-66 RF5).
 */
export async function withOracleConnection<T>(
  oracledb: typeof import('oracledb'),
  connection: string,
  cfg: UtConfig,
  fn: (conn: OracleConnection) => Promise<T>,
): Promise<T | undefined> {
  const activity = beginOracleActivity(cfg);
  try {
    const pool = await ensurePool(oracledb, connection, cfg).catch(() => undefined);
    let conn: OracleConnection;
    try {
      conn = pool
        ? await pool.getConnection()
        : await oracledb.getConnection(parseConnString(connection));
    } catch (e) {
      logger.debug('withOracleConnection: falha ao obter conexão', {
        error: redactConnection(String(e), connection),
      });
      return undefined;
    }
    try {
      return await fn(conn);
    } finally {
      await conn.close().catch(() => {});
    }
  } finally {
    await activity.end();
  }
}

export async function acquireRunnerConnections(
  oracledb: typeof import('oracledb'),
  connection: string,
  cfg: UtConfig,
): Promise<{ conn1: OracleConnection; conn2: OracleConnection }> {
  oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
  const pool = await ensurePool(oracledb, connection, cfg).catch(() => undefined);
  if (pool) {
    const conn1 = await pool.getConnection();
    let conn2: OracleConnection;
    try {
      conn2 = await pool.getConnection();
    } catch (e) {
      // Sem a 2ª conexão, devolve a 1ª ao pool em vez de vazá-la.
      await conn1.close().catch(() => {});
      throw e;
    }
    conn1.callTimeout = 0;
    conn2.callTimeout = 0;
    return { conn1, conn2 };
  }
  const parsed = parseConnString(connection);
  const conn1 = await oracledb.getConnection(parsed);
  let conn2: OracleConnection;
  try {
    conn2 = await oracledb.getConnection(parsed);
  } catch (e) {
    await conn1.close().catch(() => {});
    throw e;
  }
  return { conn1, conn2 };
}

export async function discoverUtplsqlSchema(
  conn: {
    execute(
      sql: string,
      bindParams?: Record<string, unknown>,
      options?: Record<string, unknown>,
    ): Promise<{ rows?: unknown[] }>;
  },
  cacheKey?: string,
): Promise<string> {
  const key = cacheKey ? `utSchema|${cacheKey}` : undefined;
  if (key) {
    const cached = oracleMetadataCache.get<string>(key);
    if (cached !== undefined) return cached;
  }
  let prefix = '';
  let resolved = false;
  // Ordem de resolução de nome no Oracle: objeto no schema atual, synonym
  // privado do schema atual, synonym público. O código antigo só olhava o
  // synonym público; um usuário com synonym privado (ex.: DEMO → UT3) caía no
  // schema errado e recebia ORA-00942 em UT_OUTPUT_BUFFER_TMP (PRD-89/92).
  const field = (row: unknown, name: string, index: number): string => {
    if (Array.isArray(row)) return String(row[index] ?? '');
    return String((row as Record<string, unknown> | null)?.[name] ?? '');
  };
  try {
    const result = await conn.execute(
      `SELECT prio, kind, owner, table_owner FROM (
         SELECT 0 AS prio, 'OBJECT' AS kind, owner, NULL AS table_owner
           FROM all_objects
          WHERE object_name = 'UT_RUNNER' AND object_type = 'PACKAGE'
            AND owner = SYS_CONTEXT('USERENV','CURRENT_SCHEMA')
         UNION ALL
         SELECT 1, 'SYNONYM', owner, table_owner
           FROM all_synonyms
          WHERE synonym_name = 'UT_RUNNER'
            AND owner = SYS_CONTEXT('USERENV','CURRENT_SCHEMA')
         UNION ALL
         SELECT 2, 'SYNONYM', owner, table_owner
           FROM all_synonyms
          WHERE synonym_name = 'UT_RUNNER' AND owner = 'PUBLIC'
       ) ORDER BY prio`,
      {},
    );
    const row = result.rows?.[0];
    if (row) {
      const kind = field(row, 'KIND', 1);
      const owner = field(row, 'OWNER', 2);
      const tableOwner = field(row, 'TABLE_OWNER', 3);
      if (kind === 'OBJECT') {
        // O pacote UT_RUNNER está no schema atual: nome sem prefixo resolve.
        prefix = '';
        resolved = true;
      } else if (tableOwner && tableOwner !== owner) {
        // Synonym (privado ou público) aponta para outro schema (UT3).
        prefix = sanitizeSchemaPrefix(`${tableOwner}.`);
        resolved = true;
      } else if (tableOwner) {
        // Synonym aponta para o próprio schema atual.
        prefix = '';
        resolved = true;
      }
    }
  } catch (e) {
    // ALL_OBJECTS/ALL_SYNONYMS podem não estar acessíveis; segue para o fallback.
    logger.debug('discoverUtplsqlSchema: catálogo de objetos/synonyms inacessível', {
      error: String(e),
    });
  }
  if (!resolved) {
    // Sem synonym: pacote UT_RUNNER acessível por grant direto. Prefere UT3
    // (instalação padrão) e, depois, qualquer owner acessível.
    try {
      const result = await conn.execute(
        `SELECT owner FROM all_objects
          WHERE object_name = 'UT_RUNNER' AND object_type = 'PACKAGE'
          ORDER BY CASE WHEN owner = 'UT3' THEN 0 ELSE 1 END, owner`,
        {},
      );
      const rows = result.rows ?? [];
      if (rows.length > 0) {
        const owner = field(rows[0], 'OWNER', 0);
        if (owner) prefix = sanitizeSchemaPrefix(`${owner}.`);
      }
    } catch (e) {
      logger.debug('discoverUtplsqlSchema: fallback ALL_OBJECTS inacessível', {
        error: String(e),
      });
    }
  }
  logger.debug(
    `discoverUtplsqlSchema: prefix=${prefix === '' ? '(schema atual)' : prefix} resolved=${resolved}`,
  );
  if (key) oracleMetadataCache.set(key, prefix, readConfig().discoveryCacheTtlSeconds * 1000);
  return prefix;
}

export interface InvalidUt3Object {
  name: string;
  type: string;
}

/**
 * Verifica objetos inválidos no schema utPLSQL (ALL_OBJECTS).
 * Retorna undefined se a conexão falhar ou a query não for acessível
 * (verificação best-effort, nunca lança).
 */
export async function findInvalidUt3Objects(
  oracledb: typeof import('oracledb'),
  connection: string,
  cfg: UtConfig,
): Promise<{ schema: string; invalid: InvalidUt3Object[] } | undefined> {
  const pool = await ensurePool(oracledb, connection, cfg).catch(() => undefined);
  let conn: OracleConnection;
  try {
    conn = pool
      ? await pool.getConnection()
      : await oracledb.getConnection(parseConnString(connection));
  } catch (e) {
    logger.debug('findInvalidUt3Objects: falha ao obter conexão', {
      error: redactConnection(String(e), connection),
    });
    return undefined;
  }
  const prevTimeout = conn.callTimeout;
  try {
    conn.callTimeout = 5000;
    const prefix = await discoverUtplsqlSchema(conn);
    const schema = prefix.replace(/\.$/, '') || 'UT3';
    const result = await conn.execute(
      `SELECT object_name, object_type FROM all_objects
       WHERE owner = :schema AND status = 'INVALID'
       AND object_type IN ('PACKAGE','TYPE','PACKAGE BODY')`,
      { schema },
    );
    const invalid: InvalidUt3Object[] = [];
    for (const r of result.rows ?? []) {
      if (Array.isArray(r)) {
        invalid.push({ name: String(r[0]), type: String(r[1]) });
      } else {
        const o = r as { OBJECT_NAME?: unknown; OBJECT_TYPE?: unknown };
        invalid.push({ name: String(o.OBJECT_NAME ?? ''), type: String(o.OBJECT_TYPE ?? '') });
      }
    }
    return { schema, invalid };
  } catch (e) {
    logger.debug('findInvalidUt3Objects: ALL_OBJECTS inacessível', {
      error: redactConnection(String(e), connection),
    });
    return undefined;
  } finally {
    conn.callTimeout = prevTimeout;
    await conn.close().catch(() => {});
  }
}

function extractScalar(row: unknown, colName?: string): string | null {
  if (!row) return null;
  if (Array.isArray(row)) return row[0] != null ? String(row[0]) : null;
  const obj = row as Record<string, unknown>;
  if (colName && obj[colName] != null) return String(obj[colName]);
  const vals = Object.values(obj);
  return vals.length > 0 && vals[0] != null ? String(vals[0]) : null;
}

export async function getOracleInfo(
  conn: {
    execute(
      sql: string,
      bindParams?: Record<string, unknown>,
      options?: Record<string, unknown>,
    ): Promise<{ rows?: unknown[] }>;
  },
  cacheKey?: string,
): Promise<{ utVersion: string | null; dbVersion: string | null }> {
  let utVersion: string | null = null;
  let dbVersion: string | null = null;
  try {
    const utSchema = await discoverUtplsqlSchema(conn, cacheKey);
    const r = await conn.execute(`SELECT ${utSchema}ut_runner.version() FROM dual`);
    utVersion = extractScalar(r.rows?.[0]);
  } catch (e) {
    // utRunner pode não existir
    logger.debug('getOracleInfo: ut_runner.version indisponível', { error: String(e) });
  }
  try {
    const r = await conn.execute(
      `SELECT version FROM product_component_version WHERE product LIKE '%Oracle%' AND ROWNUM = 1`,
    );
    dbVersion = extractScalar(r.rows?.[0]);
  } catch (e) {
    // query pode não ser acessível
    logger.debug('getOracleInfo: versão do banco indisponível', { error: String(e) });
  }
  return { utVersion, dbVersion };
}

export async function listReportersOracle(
  conn: {
    execute(
      sql: string,
      bindParams?: Record<string, unknown>,
      options?: Record<string, unknown>,
    ): Promise<{ rows?: unknown[] }>;
  },
  cacheKey?: string,
): Promise<string[]> {
  const key = cacheKey ? `reporters|${cacheKey}` : undefined;
  if (key) {
    const cached = oracleMetadataCache.get<string[]>(key);
    if (cached !== undefined) return cached;
  }
  let reporters: string[] = [];
  try {
    const utSchema = await discoverUtplsqlSchema(conn, cacheKey);
    const result = await conn.execute(
      `SELECT reporter_object_name FROM TABLE(${utSchema}ut_runner.get_reporters_list())`,
    );
    // `get_reporters_list()` devolve o nome qualificado pelo schema
    // (ex.: `UT3.UT_COVERAGE_COBERTURA_REPORTER`); normalizamos para o nome do
    // objeto, que é o que os callers (check de cobertura, QuickPick de
    // reporter) usam.
    reporters = (result.rows ?? []).map((r) => {
      const name = String(extractScalar(r));
      return name.slice(name.lastIndexOf('.') + 1);
    });
  } catch (e) {
    logger.debug('listReportersOracle: ut_runner.get_reporters_list falhou', {
      error: String(e),
    });
  }
  if (key) oracleMetadataCache.set(key, reporters, readConfig().discoveryCacheTtlSeconds * 1000);
  return reporters;
}

export async function checkReporterExists(
  conn: {
    execute(
      sql: string,
      bindParams?: Record<string, unknown>,
      options?: Record<string, unknown>,
    ): Promise<{ rows?: unknown[] }>;
  },
  reporterName: string,
  cacheKey?: string,
): Promise<boolean> {
  const bare = (s: string) => s.slice(s.lastIndexOf('.') + 1).toUpperCase();
  const reporters = await listReportersOracle(conn, cacheKey);
  return reporters.some((r) => bare(r) === bare(reporterName));
}

/**
 * Reconstrói o cache de anotações do utPLSQL no banco (PRD-77) chamando
 * `ut_runner.rebuild_annotation_cache(<owner>)`, com o usuário da conexão como
 * owner. Lança em caso de falha de conexão/execução (o comando trata).
 */
export async function rebuildAnnotationCache(
  oracledb: typeof import('oracledb'),
  connection: string,
  cfg: UtConfig,
): Promise<void> {
  const owner = parseConnString(connection).user.toUpperCase();
  const done = await withOracleConnection(oracledb, connection, cfg, async (conn) => {
    const utSchema = await discoverUtplsqlSchema(conn, connection);
    await conn.execute(
      `BEGIN ${utSchema}ut_runner.rebuild_annotation_cache(:owner); END;`,
      { owner: { dir: oracledb.BIND_IN, type: oracledb.STRING, val: owner } },
      { autoCommit: true },
    );
    return true;
  });
  if (!done) {
    throw new Error(t(getExtensionLocale(), 'ext.noConnection'));
  }
}

export interface CompilationError {
  name: string;
  type: string;
  line: number;
  position: number;
  text: string;
}
export async function checkCompilationErrors(
  conn: {
    execute(
      sql: string,
      bindParams?: Record<string, unknown>,
      options?: Record<string, unknown>,
    ): Promise<{ rows?: unknown[] }>;
  },
  schema: string,
): Promise<CompilationError[]> {
  try {
    const result = await conn.execute(
      `SELECT name, type, line, position, text
       FROM ALL_ERRORS
       WHERE owner = :schema
         AND type IN ('PACKAGE','PACKAGE BODY','TYPE','TYPE BODY','FUNCTION','PROCEDURE','TRIGGER')
         AND attribute = 'ERROR'
       ORDER BY name, type, sequence`,
      { schema },
    );
    return (result.rows ?? []).map((r) => {
      if (Array.isArray(r)) {
        return {
          name: String(r[0] ?? ''),
          type: String(r[1] ?? ''),
          line: Number(r[2] ?? 0),
          position: Number(r[3] ?? 0),
          text: String(r[4] ?? ''),
        };
      }
      const o = r as Record<string, unknown>;
      return {
        name: String(o.NAME ?? ''),
        type: String(o.TYPE ?? ''),
        line: Number(o.LINE ?? 0),
        position: Number(o.POSITION ?? 0),
        text: String(o.TEXT ?? ''),
      };
    });
  } catch (e) {
    logger.debug('checkCompilationErrors: ALL_ERRORS inacessível', { schema, error: String(e) });
    return [];
  }
}

export interface OracleCoverageOptions {
  /** Se true, coleta e aplica cobertura Cobertura. */
  enabled: boolean;
  /** Se true, gera o relatório HTML de cobertura (PRD-108). */
  htmlReport?: boolean;
  /** Root do workspace da suíte executada (destino do `test-results/`). */
  reportRoot?: string;
  /** Callback chamado após gravar o HTML (o runner notifica depois do run.end). */
  onHtmlReport?: (filePath: string) => void;
  /** Owner do schema para coverage (override). */
  owner?: string;
  /** Schemas de cobertura (sobrepõe o owner; vazio = automático). */
  schemes?: string[];
  /** Objetos a incluir na cobertura (formato OWNER.NAME). */
  includeObjects?: string[];
  /** Objetos a excluir da cobertura (formato OWNER.NAME). */
  excludeObjects?: string[];
  /** Regex de schema a incluir na cobertura. */
  includeSchemaExpr?: string;
  /** Regex de objeto a incluir na cobertura. */
  includeObjectExpr?: string;
  /** Regex de schema a excluir da cobertura. */
  excludeSchemaExpr?: string;
  /** Regex de objeto a excluir da cobertura. */
  excludeObjectExpr?: string;
}

export interface OracleExecutionOptions {
  /** Expressão de tags do utPLSQL (ex.: `fast & !integration`); vazio = todas. */
  tags?: string;
  /** Se true, executa os testes em ordem aleatória (`a_random_test_order`). */
  randomOrder?: boolean;
  /** Seed da ordem aleatória (0 = sorteada pelo banco). */
  randomOrderSeed?: number;
  /** Se true, captura DBMS_OUTPUT. */
  dbmsOutput?: boolean;
  /** Timeout em minutos (0 = sem timeout). */
  timeoutMinutes?: number;
}

export interface OracleExportReporter {
  name: string;
  charset?: string;
  colorConsole?: boolean;
}

/**
 * Opções canônicas do runner agrupadas por domínio (PRD-111 RF2).
 * Os campos flat marcados `@deprecated` mantêm compatibilidade dos call sites
 * antigos/testes; novos call sites devem usar `coverage`, `execution`, `output`
 * e `export`.
 */
export interface OracleRunOptions {
  /** Connection string (user/pass@//host:port/service) */
  connection: string;
  /** Path args para ut_runner.run (ex.: ['package', 'package.proc']) */
  pathArgs: string[];
  /** Caminho base do código-fonte para mapeamento de cobertura */
  sourcePath: string;
  /** TestRun atual do VSCode */
  run: vscode.TestRun;
  /** TestItems leaf (suites ou tests individuais) a executar */
  leafTests: vscode.TestItem[];
  /** State manager compartilhado */
  state: TestStateManager;
  /** Callback opcional ao finalizar com contagem de resultados */
  onComplete?: (
    passed: number,
    failed: number,
    skipped: number,
    errored: number,
    durationMs: number,
  ) => void;
  /** Callback opcional com o resultado da cobertura (true = gerada). */
  onCoverageResult?: (generated: boolean) => void;
  /** Workspace folders para resolução de sourceUri */
  folders?: readonly vscode.WorkspaceFolder[];
  /** Cobertura Cobertura/HTML e escopo. */
  coverage: OracleCoverageOptions | boolean;
  /** Opções de execução (tags, ordem aleatória, DBMS_OUTPUT, timeout). */
  execution?: OracleExecutionOptions;
  /** Reporters adicionais. */
  output?: { additionalReporters?: string[] };
  /** Export com reporter arbitrário (PRD-76). */
  export?: { reporter?: OracleExportReporter };
  /** Probe de performance (PRD-102); default: probe global da extensão. */
  perf?: PerfProbe;
  /** Event bus de execução (PRD-128). */
  bus?: RunEventBus;

  /** @deprecated Use `coverage.owner`. */
  coverageOwner?: string;
  /** @deprecated Use `coverage.schemes`. */
  coverageSchemes?: string[];
  /** @deprecated Use `coverage.includeObjects`. */
  coverageIncludeObjects?: string[];
  /** @deprecated Use `coverage.excludeObjects`. */
  coverageExcludeObjects?: string[];
  /** @deprecated Use `coverage.includeSchemaExpr`. */
  coverageIncludeSchemaExpr?: string;
  /** @deprecated Use `coverage.includeObjectExpr`. */
  coverageIncludeObjectExpr?: string;
  /** @deprecated Use `coverage.excludeSchemaExpr`. */
  coverageExcludeSchemaExpr?: string;
  /** @deprecated Use `coverage.excludeObjectExpr`. */
  coverageExcludeObjectExpr?: string;
  /** @deprecated Use `coverage.htmlReport`. */
  coverageHtmlReport?: boolean;
  /** @deprecated Use `coverage.reportRoot`. */
  reportRoot?: string;
  /** @deprecated Use `coverage.onHtmlReport`. */
  onCoverageHtmlReport?: (filePath: string) => void;
  /** @deprecated Use `execution.tags`. */
  tags?: string;
  /** @deprecated Use `execution.randomOrder`. */
  randomOrder?: boolean;
  /** @deprecated Use `execution.randomOrderSeed`. */
  randomOrderSeed?: number;
  /** @deprecated Use `execution.dbmsOutput`. */
  dbmsOutput?: boolean;
  /** @deprecated Use `execution.timeoutMinutes`. */
  timeoutMinutes?: number;
  /** @deprecated Use `output.additionalReporters`. */
  additionalReporters?: string[];
  /** @deprecated Use `export.reporter`. */
  exportReporter?: OracleExportReporter;
}

type LoadedOracledb = typeof import('oracledb');

async function loadOracledb(): Promise<LoadedOracledb | undefined> {
  try {
    const mod = await import('oracledb');
    return ((mod as Record<string, unknown>).default as LoadedOracledb) ?? (mod as LoadedOracledb);
  } catch (e) {
    logger.debug('loadOracledb: oracledb indisponível', { error: String(e) });
    return undefined;
  }
}

/**
 * Lista os reporters do banco numa conexão própria (best-effort). Vazio quando
 * não há oracledb/conexão disponível.
 */
export async function listReportersForConnection(
  connection: string,
  cfg: UtConfig,
): Promise<string[]> {
  const oracledb = await loadOracledb();
  if (!oracledb) return [];
  const result = await withOracleConnection(oracledb, connection, cfg, (conn) =>
    listReportersOracle(conn, connection),
  );
  return result ?? [];
}

interface ReporterPreparation {
  runners: string[];
  exportBinds: Record<string, import('oracledb').BindParameter>;
  coverageEnabled: boolean;
  htmlEnabled: boolean;
}

/** Resolve os reporters do banco e monta a lista do `a_reporters`. */
async function prepareReporters(options: {
  conn1: import('oracledb').Connection;
  exporting: boolean;
  exportReporter?: { name: string; charset?: string; colorConsole?: boolean };
  coverage: boolean;
  coverageHtmlReport?: boolean;
  additionalReporters?: string[];
  state: TestStateManager;
  run: vscode.TestRun;
  oracledb: typeof import('oracledb');
  cacheKey?: string;
  utSchema: string;
}): Promise<ReporterPreparation> {
  let coverageEnabled = !options.exporting && options.coverage;
  let htmlEnabled = false;
  let runners: string[] = [];
  let exportBinds: Record<string, import('oracledb').BindParameter> = {};

  if (options.exporting && options.exportReporter) {
    // Export (PRD-76): só o reporter escolhido; sem JUnit/cobertura adicionais.
    const normalized = options.exportReporter.name.toLowerCase().replace(/\(\)$/, '');
    const known = await listReportersOracle(options.conn1, options.cacheKey);
    const valid =
      /^[a-z0-9_]+$/.test(normalized) &&
      (known.length === 0 || known.some((k) => k.toLowerCase() === normalized));
    if (!valid) {
      throw new ReporterNotFoundError(options.exportReporter.name);
    }
    const list = buildReporterList({
      exporting: true,
      exportReporter: options.exportReporter,
      coverageEnabled: false,
      htmlEnabled: false,
      knownReporters: known,
      oracledb: options.oracledb,
      utSchema: options.utSchema,
    });
    runners = list.runners;
    exportBinds = list.binds;
    return { runners, exportBinds, coverageEnabled: false, htmlEnabled: false };
  }

  if (coverageEnabled) {
    const hasReporter = await checkReporterExists(
      options.conn1,
      'UT_COVERAGE_COBERTURA_REPORTER',
      options.cacheKey,
    );
    if (!hasReporter) {
      coverageEnabled = false;
      options.run.appendOutput(`\r\n${t(getExtensionLocale(), 'runner.reporterMissing')}\r\n`);
    }
  }

  // Relatório HTML (PRD-108): só entra com cobertura ligada e o setting on.
  htmlEnabled = coverageEnabled && !!options.coverageHtmlReport;
  if (htmlEnabled) {
    const hasHtml = await checkReporterExists(
      options.conn1,
      'UT_COVERAGE_HTML_REPORTER',
      options.cacheKey,
    );
    if (!hasHtml) {
      htmlEnabled = false;
      options.run.appendOutput(`\r\n${t(getExtensionLocale(), 'runner.htmlReporterMissing')}\r\n`);
    }
  }

  // Reporter adicional volátil da sessão (PRD-68 RF2): consumo único.
  const sessionReporter = options.state.consumeExtraReporter?.();
  if (sessionReporter) {
    options.run.appendOutput(
      `\r\n${t(getExtensionLocale(), 'runner.extraReporter', { name: sessionReporter })}\r\n`,
    );
  }

  // Validar reporter adicional evita que um nome inexistente aborte todo o
  // `ut_runner.run` com ORA. Lista indisponível (best-effort) → não bloqueia.
  const extraReporters = [...(options.additionalReporters ?? [])];
  if (sessionReporter) extraReporters.push(sessionReporter);
  const knownReporters =
    extraReporters.length > 0 ? await listReportersOracle(options.conn1, options.cacheKey) : [];

  const list = buildReporterList({
    exporting: false,
    coverageEnabled,
    htmlEnabled,
    additionalReporters: options.additionalReporters,
    sessionReporter,
    knownReporters,
    oracledb: options.oracledb,
    utSchema: options.utSchema,
  });
  runners = list.runners;
  exportBinds = list.binds;
  for (const name of list.invalid) {
    logger.warn('reporter adicional ignorado (nome inválido)', { reporter: name });
  }
  for (const name of list.unknown) {
    logger.warn('reporter adicional inexistente ignorado', { reporter: name });
    options.run.appendOutput(
      `\r\n${t(getExtensionLocale(), 'runner.reporterUnknown', { name })}\r\n`,
    );
  }

  return { runners, exportBinds, coverageEnabled, htmlEnabled };
}

export type RunOutcome = 'completed' | 'cancelled' | 'timedOut';

interface RunAndPollResult {
  exportText: string;
  runnerMs: number;
  /** `completed` só quando o `ut_runner.run` terminou por conta própria. */
  outcome: RunOutcome;
}

/** Sinaliza que o run foi interrompido por timeout ou cancelamento do usuário. */
export class RunAbortedError extends UtplsqlError {
  constructor(readonly outcome: Exclude<RunOutcome, 'completed'>) {
    super(t(getExtensionLocale(), outcome === 'timedOut' ? 'runner.timedOut' : 'ext.runCancel'), {
      code: outcome === 'timedOut' ? 'UTPLSQL_TIMEOUT' : 'UTPLSQL_CANCELLED',
      userMessageKey: outcome === 'timedOut' ? 'runner.timedOut' : 'ext.runCancel',
      includeDetail: false,
    });
    this.name = 'RunAbortedError';
  }
}

/** Executa o `ut_runner.run`, faz o poll do buffer e devolve a saída de export. */
async function runAndPoll(options: {
  conn1: import('oracledb').Connection;
  conn2: import('oracledb').Connection;
  utSchema: string;
  plsql: string;
  binds: Record<string, import('oracledb').BindParameter>;
  token: vscode.CancellationToken;
  timeoutMinutes?: number;
  dbmsOutput?: boolean;
  exporting: boolean;
  run: vscode.TestRun;
  outputs: Map<string, { kind: 'unknown' | CoverageOutputKind; text: string }>;
  connection: string;
  oracledb: typeof import('oracledb');
  perf?: PerfProbe;
}): Promise<RunAndPollResult> {
  if (options.dbmsOutput) {
    try {
      // DBMS_OUTPUT é por sessão: habilita em conn1, que executa os testes.
      await options.conn1.execute(`BEGIN DBMS_OUTPUT.ENABLE(NULL); END;`);
    } catch (e) {
      logger.debug('executeRunOracle: DBMS_OUTPUT.ENABLE falhou', {
        error: redactConnection(String(e), options.connection),
      });
    }
  }

  const runnerStart = Date.now();
  let runnerSettled = false;
  const runnerPromise = options.conn1
    .execute(options.plsql, options.binds, { autoCommit: true })
    .finally(() => {
      runnerSettled = true;
    });
  const outputKey = (value: unknown): string =>
    Buffer.isBuffer(value) ? value.toString('hex') : String(value ?? 'default');

  let cancelled = false;
  let timedOut = false;
  const cancelRun = () => {
    options.conn1.break().catch(() => {});
    options.conn2.break().catch(() => {});
  };
  const wakeRun = Promise.withResolvers<void>();
  const cancelSub = options.token.onCancellationRequested(() => {
    if (!runnerSettled) cancelled = true;
    cancelRun();
    wakeRun.resolve();
  });
  const timeoutMs = (options.timeoutMinutes ?? 0) * 60 * 1000;
  const timeoutTimer =
    timeoutMs > 0
      ? setTimeout(() => {
          // Não marca timeout se o `ut_runner.run` já terminou (evita falso
          // timeout por corrida entre o timer e o último tick do poll).
          if (!runnerSettled) timedOut = true;
          cancelRun();
          wakeRun.resolve();
        }, timeoutMs)
      : undefined;

  // Token já cancelado antes do run (ex.: cancelamento imediato do TestRun):
  // não inicia o poll sem antes sinalizar o outcome.
  if (options.token.isCancellationRequested) {
    if (!runnerSettled) cancelled = true;
    cancelRun();
    wakeRun.resolve();
  }

  let exportText = '';
  const endPoll = options.perf?.start('poll');
  try {
    try {
      await pollOutputStream({
        conn: options.conn2,
        utSchema: options.utSchema,
        done: Promise.race([runnerPromise.then(() => true), wakeRun.promise.then(() => true)]),
        onText: (text, outputId) => {
          if (options.exporting) {
            exportText += `${text}\n`;
            options.run.appendOutput(`${text}\r\n`);
            return;
          }

          const key = outputKey(outputId);
          let group = options.outputs.get(key);
          if (!group) {
            group = { kind: 'unknown', text: '' };
            options.outputs.set(key, group);
          }
          // Um chunk inicial só com brancos não pode selar o grupo como
          // `console`; espera o primeiro texto real.
          if (group.kind === 'unknown' && text.trim().length > 0) {
            group.kind = classifyCoverageOutput(text);
          }
          if (group.kind === 'console') {
            options.run.appendOutput(`${text}\r\n`);
          } else {
            group.text += `${text}\n`;
          }
        },
        onError: (e) => {
          // polling pode falhar se conn1 ainda não escreveu — ignorar
          logger.debug('executeRunOracle: poll do buffer falhou', {
            error: redactConnection(String(e), options.connection),
          });
        },
      });
    } catch (e) {
      // `break()` faz o `ut_runner.run` rejeitar; após timeout/cancelamento
      // esse erro é esperado e não deve virar `runner.oracleError`.
      if (!cancelled && !timedOut) throw e;
      logger.debug('executeRunOracle: run interrompido', {
        outcome: timedOut ? 'timedOut' : 'cancelled',
        error: redactConnection(String(e), options.connection),
      });
    }
  } finally {
    endPoll?.();
    cancelSub.dispose();
    if (timeoutTimer) clearTimeout(timeoutTimer);
  }

  const outcome: RunOutcome = timedOut ? 'timedOut' : cancelled ? 'cancelled' : 'completed';
  return { exportText, runnerMs: Date.now() - runnerStart, outcome };
}

export async function executeRunOracle(
  options: OracleRunOptions,
  token: vscode.CancellationToken,
  loadOracledbMod: () => Promise<LoadedOracledb | undefined> = loadOracledb,
): Promise<string | undefined> {
  // PRD-101: cobre run, cobertura e export; o pool só fecha no último `end`.
  const activity = beginOracleActivity();
  try {
    return await executeRunOracleCore(options, token, loadOracledbMod);
  } catch (e) {
    // PRD-150 RF2: em thick, conexões quebradas por timeout/cancelamento
    // voltam ao pool e o próximo checkout pode pendurar. Invalida o pool para
    // o próximo `ensurePool` criar uma instância limpa (o caminho thin não
    // depende disso, mas a invalidação é segura nos dois modos).
    if (e instanceof RunAbortedError) discardOraclePool();
    // PRD-130: ORA de conexão/autenticação e timeout viram erros tipados.
    throw mapOracleError(e);
  } finally {
    await activity.end();
  }
}

async function executeRunOracleCore(
  options: OracleRunOptions,
  token: vscode.CancellationToken,
  loadOracledbMod: () => Promise<LoadedOracledb | undefined> = loadOracledb,
): Promise<string | undefined> {
  const {
    connection,
    pathArgs,
    sourcePath,
    run,
    leafTests,
    state,
    onComplete,
    onCoverageResult,
    folders,
  } = options;
  const perf = options.perf ?? globalPerfProbe;
  const coverageOptions: OracleCoverageOptions =
    typeof options.coverage === 'boolean' ? { enabled: options.coverage } : options.coverage;
  const execution = options.execution ?? {};
  const coverageEnabledRequested = coverageOptions.enabled;
  const coverageOwner = coverageOptions.owner ?? options.coverageOwner;
  const coverageSchemesCfg = coverageOptions.schemes ?? options.coverageSchemes;
  const coverageIncludeObjects = coverageOptions.includeObjects ?? options.coverageIncludeObjects;
  const coverageExcludeObjects = coverageOptions.excludeObjects ?? options.coverageExcludeObjects;
  const coverageIncludeSchemaExpr =
    coverageOptions.includeSchemaExpr ?? options.coverageIncludeSchemaExpr;
  const coverageIncludeObjectExpr =
    coverageOptions.includeObjectExpr ?? options.coverageIncludeObjectExpr;
  const coverageExcludeSchemaExpr =
    coverageOptions.excludeSchemaExpr ?? options.coverageExcludeSchemaExpr;
  const coverageExcludeObjectExpr =
    coverageOptions.excludeObjectExpr ?? options.coverageExcludeObjectExpr;
  const coverageHtmlReport = coverageOptions.htmlReport ?? options.coverageHtmlReport;
  const reportRoot = coverageOptions.reportRoot ?? options.reportRoot;
  const onCoverageHtmlReport = coverageOptions.onHtmlReport ?? options.onCoverageHtmlReport;
  const additionalReporters = options.output?.additionalReporters ?? options.additionalReporters;
  const tags = execution.tags ?? options.tags;
  const randomOrder = execution.randomOrder ?? options.randomOrder;
  const randomOrderSeed = execution.randomOrderSeed ?? options.randomOrderSeed;
  const dbmsOutput = execution.dbmsOutput ?? options.dbmsOutput;
  const timeoutMinutes = execution.timeoutMinutes ?? options.timeoutMinutes;
  const exportReporter = options.export?.reporter ?? options.exportReporter;
  const exporting = !!exportReporter;

  const oracledb = await loadOracledbMod();
  if (!oracledb) {
    throw new Error(t(getExtensionLocale(), 'common.oracledbMissing'));
  }

  const cfg = readConfig();
  const { conn1, conn2 } = await acquireRunnerConnections(oracledb, connection, cfg);
  // PRD-150 RF2: após timeout/cancelamento, `break()` interrompe o cliente mas
  // a sessão do servidor pode continuar rodando e segurando o buffer. Nesse
  // caso as conexões são dropadas (`close({ drop: true })`), não devolvidas ao
  // pool.
  let dropConnections = false;

  try {
    const htmlReportTarget =
      coverageEnabledRequested && coverageHtmlReport
        ? coverageHtmlReportPath(reportRoot)
        : undefined;
    if (htmlReportTarget) {
      try {
        await prepareCoverageHtmlReport(htmlReportTarget, reportRoot);
      } catch (e) {
        logger.debug('executeRunOracle: falha ao preparar o HTML de cobertura', {
          error: redactConnection(String(e), connection),
        });
      }
    }

    const utSchema = sanitizeSchemaPrefix(await discoverUtplsqlSchema(conn1, connection));

    try {
      await conn1.execute(`DELETE FROM ${utSchema}UT_OUTPUT_BUFFER_TMP`, {}, { autoCommit: true });
      await conn1.execute(
        `DELETE FROM ${utSchema}UT_OUTPUT_BUFFER_INFO_TMP`,
        {},
        { autoCommit: true },
      );
    } catch (e) {
      if (/ORA-00942/.test(String(e))) {
        logger.warn(
          `utPLSQL: UT_OUTPUT_BUFFER_TMP não encontrada em ${
            utSchema || 'schema atual'
          }. Verifique se o utPLSQL está instalado nesse schema e se UT_RUNNER resolve para ele (synonym privado/público ou grant direto).`,
        );
      }
      throw e;
    }

    const { runners, exportBinds, coverageEnabled, htmlEnabled } = await prepareReporters({
      conn1,
      exporting,
      exportReporter,
      coverage: coverageEnabledRequested,
      coverageHtmlReport,
      additionalReporters,
      state,
      run,
      oracledb,
      cacheKey: connection,
      utSchema,
    });

    const owner = (coverageOwner ?? '').trim() || parseConnString(connection).user.toUpperCase();

    // Binds tipados (PRD-69): nenhum valor de usuário é concatenado no PL/SQL.
    // `UT_VARCHAR2_LIST` é o tipo da coleção do utPLSQL; o synonym sem prefixo
    // resolve tanto em install próprio quanto shared. Listas vazias viram
    // `null` (utPLSQL roda tudo) — evita bind de coleção vazia ambíguo.
    //
    // Sem `a_source_file_mappings`: o reporter Cobertura então usa
    // `filename="<tipo> <schema>.<objeto>"`, que `mapDbPathsToFiles` converte
    // para caminhos locais (`packages/OBJ.sql`, etc.). Passar o diretório
    // `sourcePath` como `a_file_paths` (diretório, não arquivos) zerava a
    // cobertura — ver PRD-64 e testes de `mapDbPathsToFiles`.
    const scope = buildCoverageScope(oracledb, {
      enabled: coverageEnabled,
      owner,
      utSchema,
      schemes: coverageSchemesCfg,
      includeObjects: coverageIncludeObjects,
      excludeObjects: coverageExcludeObjects,
      includeSchemaExpr: coverageIncludeSchemaExpr,
      includeObjectExpr: coverageIncludeObjectExpr,
      excludeSchemaExpr: coverageExcludeSchemaExpr,
      excludeObjectExpr: coverageExcludeObjectExpr,
    });
    const random = buildRandomOrderParams(oracledb, { randomOrder, randomOrderSeed });
    if (randomOrder) {
      run.appendOutput(
        `\r\n${t(getExtensionLocale(), 'runner.randomOrderSeed', { seed: random.seed })}\r\n`,
      );
    }
    const call = buildRunCall(oracledb, {
      pathArgs,
      runners,
      schemesArg: scope.schemesArg,
      utSchema,
      scopeParams: scope.scopeParams,
      randomOrderParams: random.params,
      tags,
      binds: { ...exportBinds, ...scope.binds, ...random.binds },
    });
    const plsql = call.plsql;
    const binds = call.binds;

    // Cada reporter do utPLSQL escreve em um `output_id` próprio. Agrupar por
    // ele evita que o HTML de cobertura contamine o XML de JUnit/Cobertura e
    // dispensa o estado de CDATA (todas as linhas do grupo XML vão para o XML).
    const outputs = new Map<string, { kind: 'unknown' | CoverageOutputKind; text: string }>();
    const endRun = perf?.start('run');
    let runResult: RunAndPollResult;
    try {
      runResult = await runAndPoll({
        conn1,
        conn2,
        utSchema,
        plsql,
        binds,
        token,
        timeoutMinutes,
        dbmsOutput,
        exporting,
        run,
        outputs,
        connection,
        oracledb,
        perf,
      });
    } finally {
      endRun?.();
    }
    const { exportText, runnerMs, outcome } = runResult;

    // Timeout/cancelamento não são runs concluídos: não parseia JUnit/Cobertura,
    // não aplica resultados parciais e não persiste snapshot.
    if (outcome !== 'completed') {
      dropConnections = true;
      throw new RunAbortedError(outcome);
    }

    if (dbmsOutput) await drainDbmsOutput(conn1, run, oracledb, connection);

    // Export (PRD-76): devolve a saída do reporter sem aplicar resultados/cobertura.
    if (exporting) return exportText;

    const endParse = perf?.start('parseXml');
    try {
      await finalizeRun({
        outputs,
        runnerMs,
        coverageEnabled,
        coverageRequested: coverageEnabledRequested,
        htmlEnabled,
        htmlReportTarget,
        htmlReportRoot: reportRoot,
        onCoverageHtmlReport,
        onCoverageResult,
        onComplete,
        bus: options.bus,
        run,
        leafTests,
        state,
        folders,
        sourcePath,
        token,
        connection,
      });
    } finally {
      endParse?.();
    }
  } finally {
    if (dropConnections) {
      await conn1.close({ drop: true }).catch(() => {});
      await conn2.close({ drop: true }).catch(() => {});
    } else {
      await conn1.close().catch(() => {});
      await conn2.close().catch(() => {});
    }
  }
}

/** Drena o DBMS_OUTPUT da sessão que executou os testes (conn1). */
async function drainDbmsOutput(
  conn1: import('oracledb').Connection,
  run: vscode.TestRun,
  oracledb: typeof import('oracledb'),
  connection: string,
): Promise<void> {
  try {
    for (;;) {
      const r = await conn1.execute(`BEGIN DBMS_OUTPUT.GET_LINE(:line, :status); END;`, {
        line: { dir: oracledb.BIND_OUT, type: oracledb.STRING, maxSize: 32767 },
        status: { dir: oracledb.BIND_OUT, type: oracledb.NUMBER },
      });
      const out = (r.outBinds ?? {}) as { line?: unknown; status?: unknown };
      if (Number(out.status) !== 0 || out.line == null) break;
      run.appendOutput(`${String(out.line)}\r\n`);
    }
  } catch (e) {
    // DBMS_OUTPUT pode não estar habilitado
    logger.debug('executeRunOracle: DBMS_OUTPUT indisponível', {
      error: redactConnection(String(e), connection),
    });
  }
}

interface FinalizeRunOptions {
  outputs: Map<string, { kind: 'unknown' | CoverageOutputKind; text: string }>;
  runnerMs: number;
  coverageEnabled: boolean;
  coverageRequested: boolean;
  htmlEnabled: boolean;
  htmlReportTarget?: string;
  htmlReportRoot?: string;
  onCoverageHtmlReport?: (filePath: string) => void;
  onCoverageResult?: (generated: boolean) => void;
  onComplete?: (
    passed: number,
    failed: number,
    skipped: number,
    errored: number,
    durationMs: number,
  ) => void;
  run: vscode.TestRun;
  leafTests: vscode.TestItem[];
  state: TestStateManager;
  folders?: readonly vscode.WorkspaceFolder[];
  sourcePath: string;
  token: vscode.CancellationToken;
  connection: string;
  bus?: RunEventBus;
}

/** Parseia o JUnit/Cobertura e aplica resultados/cobertura (PRD-111 RF1). */
async function finalizeRun(options: FinalizeRunOptions): Promise<void> {
  // Cada reporter tem seu `output_id`; classificar o XML por grupo evita
  // depender da ordem JUnit→Cobertura e do `indexOf('<coverage')` (BUG-08).
  let junitPart = '';
  let covXml = '';
  for (const group of options.outputs.values()) {
    if (group.kind !== 'xml') continue;
    // A tag raiz ignora o prolog `<?xml ...?>`; antes, um Cobertura com prolog
    // caía no JUnit e a cobertura era perdida.
    if (xmlRootTag(group.text) === 'coverage') covXml += group.text;
    else junitPart += group.text;
  }
  const htmlText = [...options.outputs.values()]
    .filter((group) => group.kind === 'html')
    .map((group) => group.text)
    .join('');

  const cases = parseJUnit(junitPart);
  const resultMap = applyResultsFromCases(cases, options.leafTests, options.run, options.state);
  options.state.setLastResults(resultMap);
  options.state.setLastFailedItems(
    options.leafTests.filter((t) => {
      const r = resultMap.get(t.id);
      return r?.status === 'failed' || r?.status === 'error';
    }),
  );
  // Snapshot do último resultado no workspaceState (PRD-56 RF2).
  options.state.persist();
  void vscode.commands.executeCommand(
    'setContext',
    'utplsql:hasFailures',
    options.state.getLastFailedItems().length > 0,
  );

  if (options.onComplete) {
    const r = countResults(cases);
    options.onComplete(r.passed, r.failed, r.skipped, r.errored, r.totalMs);
  }
  if (options.bus) {
    const r = countResults(cases);
    options.bus.emit({
      type: 'run:complete',
      passed: r.passed,
      failed: r.failed,
      skipped: r.skipped,
      errored: r.errored,
      durationMs: r.totalMs,
    });
  }

  if (options.coverageEnabled) {
    const generated = covXml.trim().length > 0;
    if (generated) {
      const mappedXml = mapDbPathsToFiles(covXml);
      await applyCoverageFromXml(
        mappedXml,
        options.sourcePath,
        options.run,
        options.state,
        options.folders,
      );
    } else {
      options.run.appendOutput(
        `\r\n${t(getExtensionLocale(), 'oracleRunner.coverNotGenerated')}\r\n`,
      );
    }
    if (!options.token.isCancellationRequested) options.onCoverageResult?.(generated);
    if (!options.token.isCancellationRequested) {
      options.bus?.emit({ type: 'coverage:generated', generated });
    }
  } else if (options.coverageRequested && !options.token.isCancellationRequested) {
    // Cobertura pedida, mas o reporter não existe/foi desabilitado: também
    // sinaliza para o diagnóstico de setup.
    options.onCoverageResult?.(false);
    options.bus?.emit({ type: 'coverage:generated', generated: false });
  }

  // HTML (PRD-108): grava só no fim, com o run não cancelado; o runner só
  // notifica depois do `run.end()` (fire-and-forget).
  if (
    options.htmlEnabled &&
    options.htmlReportTarget &&
    htmlText.trim() &&
    !options.token.isCancellationRequested
  ) {
    try {
      await writeCoverageHtmlReport(htmlText, options.htmlReportTarget, options.htmlReportRoot);
      options.onCoverageHtmlReport?.(options.htmlReportTarget);
    } catch (e) {
      const redacted = redactConnection(String(e), options.connection);
      logger.warn('executeRunOracle: falha ao gravar o HTML de cobertura', {
        error: redacted,
      });
      options.run.appendOutput(`\r\n${t(getExtensionLocale(), 'common.error')}: ${redacted}\r\n`);
    }
  }

  options.run.appendOutput(
    `\r\n${t(getExtensionLocale(), 'runner.oracleInfo', { ms: options.runnerMs, chars: junitPart.length })}\r\n`,
  );
}

const COVERAGE_TARGETS: Record<string, { dir: string; ext: string }> = {
  function: { dir: 'functions', ext: '.fnc' },
  procedure: { dir: 'procedures', ext: '.prc' },
  'package body': { dir: 'packages', ext: '.pkb' },
  package: { dir: 'packages', ext: '.pks' },
  'type body': { dir: 'types', ext: '.tpb' },
  type: { dir: 'types', ext: '.typ' },
  view: { dir: 'views', ext: '.sql' },
  trigger: { dir: 'triggers', ext: '.trg' },
};

/**
 * O reporter Cobertura usa `filename="<tipo> <schema>.<objeto>"`. O tipo
 * distingue spec/body; preservar essa distinção na extensão evita que a
 * cobertura do `package body` seja aplicada ao `.pks` (e vice-versa).
 * `resolveSourceUri` ainda testa variantes (`.sql`, etc.) para layouts
 * legados.
 */
export function mapDbPathsToFiles(covXml: string): string {
  return covXml.replace(
    /filename="(function|procedure|package body|package|type body|type|view|trigger)\s+(?:"[^"]+"|[\w$#]+)\.(?:"([^"]+)"|([\w$#]+))"/g,
    (_match, type: string, quotedName: string | undefined, plainName: string | undefined) => {
      const target = COVERAGE_TARGETS[type]!;
      const name = quotedName ?? plainName ?? '';
      return `filename="${target.dir}/${name}${target.ext}"`;
    },
  );
}

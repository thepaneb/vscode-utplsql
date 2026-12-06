import { getExtensionLocale, readConfig, type UtConfig } from './config';
import { t } from './i18n';
import { logger } from './logger';
import { oracleMetadataCache } from './metadataCache';
import { parseConnString } from './oracleConnection';
import { sanitizeSchemaPrefix } from './oracleIdentifiers';
import { ensurePool, withOracleConnection } from './oraclePool';
import { redactConnection } from './redact';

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
  let conn: import('oracledb').Connection;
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

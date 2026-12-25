import { readConfig, type UtConfig } from './config';
import { logger } from './logger';
import { clearOracleMetadataCache } from './metadataCache';
import { ensureOracleClient } from './oracleClient';
import { parseConnString, resolveConnectString } from './oracleConnection';
import { redactConnection } from './redact';

export type OraclePool = import('oracledb').Pool;
export type OracleConnection = import('oracledb').Connection;

let currentPool: { pool: OraclePool; key: string; connection: string } | undefined;
let activeOracleActivities = 0;

/**
 * Token de atividade Oracle (PRD-101): cobre run, cobertura, export, discovery
 * e demais operações que usam o pool. `end()` é idempotente e, no último
 * token, fecha o pool ocioso quando `oraclePoolCloseAfterRun` está ligado.
 */
export interface OracleActivity {
  end(): Promise<void>;
}

export function beginOracleActivity(_cfg?: UtConfig): OracleActivity {
  activeOracleActivities += 1;
  let ended = false;
  return {
    async end(): Promise<void> {
      if (ended) return;
      ended = true;
      activeOracleActivities = Math.max(0, activeOracleActivities - 1);
      // Usa o config fresco no fechamento: uma atividade longa iniciada antes
      // de o usuário mudar `oraclePoolCloseAfterRun` não pode fechar o pool
      // com o snapshot antigo.
      if (activeOracleActivities === 0) await closeIdleOraclePool();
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
  const closing = entry.pool
    .close(0)
    .then(() => {
      logger.info('pool Oracle fechado após a execução');
    })
    .catch((e) => {
      logger.warn('falha ao fechar pool Oracle ocioso', {
        error: redactConnection(String(e), entry.connection),
      });
    });
  // `ensurePool` espera este fechamento antes de criar outro pool: enquanto o
  // alias `default` ainda está no cache do driver, um `createPool` concorrente
  // criaria um pool sem alias (o `getPool()` deixa de enxergá-lo).
  poolClosing = closing;
  try {
    await closing;
  } finally {
    if (poolClosing === closing) poolClosing = undefined;
  }
}

/**
 * Serializa criação/fechamento de pool. Duas chamadas concorrentes com a mesma
 * key não podem criar dois pools e sobrescrever `currentPool` sem fechar o
 * perdedor (BUG-06).
 */
let poolCreation: Promise<OraclePool> | undefined;
let poolClosing: Promise<void> | undefined;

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
  if (poolClosing) {
    await poolClosing;
    if (currentPool?.key === key) return currentPool.pool;
  }

  const creation = (async () => {
    if (currentPool?.key === key) return currentPool.pool;
    if (poolClosing) await poolClosing;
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
  // Não fecha o pool enquanto uma criação/fechamento concorrente está em
  // andamento; senão o `ensurePool` terminaria com um pool já fechado.
  if (poolCreation) await poolCreation.catch(() => {});
  if (poolClosing) await poolClosing;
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

import './setup.js';
import assert from 'node:assert';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { test } from 'node:test';
import type { UtConfig } from '../../config';
import type { TestCaseResult } from '../../junit';
import { clearOracleMetadataCache } from '../../metadataCache';
import { resetOracleClientStateForTests } from '../../oracleClient';
import {
  acquireRunnerConnections,
  checkCompilationErrors,
  checkReporterExists,
  closeOraclePool,
  connectionUser,
  discardOraclePool,
  discoverUtplsqlSchema,
  ensurePool,
  executeRunOracle,
  findInvalidUt3Objects,
  getOracleInfo,
  invalidatePool,
  listReportersOracle,
  mapDbPathsToFiles,
  parseConnString,
  RunAbortedError,
  rebuildAnnotationCache,
  semverLt,
  withOracleConnection,
} from '../../oracleRunner';
import { applyResultsFromCases, countResults } from '../../results';
import type { ItemMeta } from '../../types';
import { makeMeta, makeTestRun as makeRun, makeState, makeTestItem } from '../fixtures';

// ── parseConnString ──────────────────────────────────────────────────

test('parseConnString: string valida', () => {
  const r = parseConnString('UT3/senha@//localhost:1521/freepdb1');
  assert.strictEqual(r.user, 'UT3');
  assert.strictEqual(r.password, 'senha');
  assert.strictEqual(r.connectionString, '//localhost:1521/freepdb1');
});

test('parseConnString: host com ip e porta customizada', () => {
  const r = parseConnString('user/pass@//192.168.1.100:9999/XE');
  assert.strictEqual(r.user, 'user');
  assert.strictEqual(r.password, 'pass');
  assert.strictEqual(r.connectionString, '//192.168.1.100:9999/XE');
});

test('parseConnString: servico com underscore e caracteres validos', () => {
  const r = parseConnString('ADMIN/pass_123@//db.example.com:1521/pdb_svc1');
  assert.strictEqual(r.user, 'ADMIN');
  assert.strictEqual(r.password, 'pass_123');
  assert.strictEqual(r.connectionString, '//db.example.com:1521/pdb_svc1');
});

test('parseConnString: senha com / e @ (split no 1o / e ultimo @)', () => {
  const a = parseConnString('user/pa/ss@//host:1521/svc');
  assert.deepStrictEqual(a, {
    user: 'user',
    password: 'pa/ss',
    connectionString: '//host:1521/svc',
  });

  const b = parseConnString('user/p@ss@//host:1521/svc');
  assert.deepStrictEqual(b, {
    user: 'user',
    password: 'p@ss',
    connectionString: '//host:1521/svc',
  });

  const c = parseConnString('user/p@/ss@//host:1521/svc');
  assert.deepStrictEqual(c, {
    user: 'user',
    password: 'p@/ss',
    connectionString: '//host:1521/svc',
  });
});

test('parseConnString: TNS alias e SID ficam opacos', () => {
  assert.strictEqual(parseConnString('user/pass@MYTNS').connectionString, 'MYTNS');
  assert.strictEqual(parseConnString('user/pass@host:1521:SID').connectionString, 'host:1521:SID');
});

test('parseConnString: IPv6 e sem // ficam opacos (RF3)', () => {
  assert.strictEqual(parseConnString('u/p@[::1]:1521/svc').connectionString, '[::1]:1521/svc');
  assert.strictEqual(parseConnString('u/p@host/svc').connectionString, 'host/svc');
});

test('semverLt: compara major.minor.patch tolerando prefixo v (RF4)', () => {
  assert.strictEqual(semverLt('3.0.0', '3.1.0'), true);
  assert.strictEqual(semverLt('3.1.0', '3.1.0'), false);
  assert.strictEqual(semverLt('v3.1.0', '3.1.0'), false);
  assert.strictEqual(semverLt('3.1.0', 'v2.9.9'), false);
  assert.strictEqual(semverLt('2.9.9', '3.0.0'), true);
  assert.strictEqual(semverLt('3.1', '3.1.1'), true, 'segmento ausente vira 0');
  assert.strictEqual(semverLt('3.1.1', '3.1'), false);
});

test('parseConnString: formato invalido lanca erro', () => {
  assert.throws(() => parseConnString('invalid'));
  assert.throws(() => parseConnString(''));
  assert.throws(() => parseConnString('user/pass@'));
  assert.throws(() => parseConnString('/pass@host'));
});

test('parseConnString: a mensagem de erro não vaza a senha (CWE-532)', () => {
  for (const bad of ['scott/tiger', 'user/s3cr3t@', 'scott/hunter2']) {
    let msg = '';
    try {
      parseConnString(bad);
      assert.fail('deveria lançar para uma connection inválida');
    } catch (e) {
      msg = e instanceof Error ? e.message : String(e);
    }
    assert.ok(!/tiger|s3cr3t|hunter2/.test(msg), `senha vazou na mensagem: ${msg}`);
    assert.match(msg, /Formato de conexão inválido/);
  }
});

test('parseConnString: hostname com subdominios', () => {
  const r = parseConnString('u/p@//ora-prod.us-east1.company.com:1521/proddb');
  assert.strictEqual(r.user, 'u');
  assert.strictEqual(r.password, 'p');
  assert.strictEqual(r.connectionString, '//ora-prod.us-east1.company.com:1521/proddb');
});

test('connectionUser: extrai login com e sem senha', () => {
  assert.strictEqual(connectionUser('scott/tiger@//h:1521/s'), 'SCOTT');
  assert.strictEqual(connectionUser('scott@//h:1521/s'), 'SCOTT');
  assert.strictEqual(connectionUser('user/p@ss@host/svc'), 'USER');
  assert.strictEqual(connectionUser('UT3/senha@MYTNS'), 'UT3');
});

test('connectionUser: formato invalido retorna undefined', () => {
  assert.strictEqual(connectionUser('invalid'), undefined);
  assert.strictEqual(connectionUser(''), undefined);
  assert.strictEqual(connectionUser('user/pass@'), undefined);
  assert.strictEqual(connectionUser('@//h:1521/s'), undefined);
});

// ── applyResultsFromCases ────────────────────────────────────────────

test('applyResultsFromCases: mapeia passed por packageName|procName', () => {
  const cases: TestCaseResult[] = [
    { classname: 'pkg', name: 't_one', status: 'passed', durationMs: 100 },
  ];
  const item = makeTestItem('t1');
  const metaMap = new Map<any, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 't_one' }));

  const run = makeRun();
  const state = makeState(metaMap);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.size, 1);
  assert.strictEqual(resultMap.get('t1')?.status, 'passed');
});

test('applyResultsFromCases: mapeia failed com message', () => {
  const cases: TestCaseResult[] = [
    {
      classname: 'pkg',
      name: 'f_test',
      status: 'failed',
      message: 'expected 1 got 2',
      durationMs: 50,
    },
  ];
  const item = makeTestItem('t2');
  const metaMap = new Map<any, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 'f_test' }));

  const run = makeRun();
  const state = makeState(metaMap);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.get('t2')?.status, 'failed');
  assert.strictEqual(resultMap.get('t2')?.message, 'expected 1 got 2');
});

test('applyResultsFromCases: mapeia skipped', () => {
  const cases: TestCaseResult[] = [{ classname: 'pkg', name: 's_me', status: 'skipped' }];
  const item = makeTestItem('t3');
  const metaMap = new Map<any, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 's_me' }));

  const run = makeRun();
  const state = makeState(metaMap);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.get('t3')?.status, 'skipped');
});

test('applyResultsFromCases: mapeia errored', () => {
  const cases: TestCaseResult[] = [
    { classname: 'pkg', name: 'boom', status: 'error', message: 'ORA-00001' },
  ];
  const item = makeTestItem('t4');
  const metaMap = new Map<any, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 'boom' }));

  const run = makeRun();
  const state = makeState(metaMap);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.get('t4')?.status, 'error');
  assert.strictEqual(resultMap.get('t4')?.message, 'ORA-00001');
});

test('applyResultsFromCases: fallback por description quando procName nao bate', () => {
  const cases: TestCaseResult[] = [{ classname: 'shm.pkg', name: 'Cenario um', status: 'passed' }];
  const item = makeTestItem('t5');
  const metaMap = new Map<any, ItemMeta>();
  metaMap.set(
    item,
    makeMeta({ packageName: 'pkg', procName: 'diff_proc', description: 'Cenario um' }),
  );

  const run = makeRun();
  const state = makeState(metaMap);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.size, 1);
  assert.strictEqual(resultMap.get('t5')?.status, 'passed');
});

test('applyResultsFromCases: fallback por procName sem package', () => {
  const cases: TestCaseResult[] = [
    { classname: 'some_schema.different', name: 'match_by_proc', status: 'passed' },
  ];
  const item = makeTestItem('t6');
  const metaMap = new Map<any, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'different', procName: 'match_by_proc' }));

  const run = makeRun();
  const state = makeState(metaMap);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.get('t6')?.status, 'passed');
});

test('applyResultsFromCases: unmatched items sao skipped', () => {
  const cases: TestCaseResult[] = [];
  const item = makeTestItem('t7');
  const metaMap = new Map<any, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 'no_match' }));

  const run = makeRun();
  const state = makeState(metaMap);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.size, 0);
});

test('applyResultsFromCases: multiplos cases com match misto', () => {
  const cases: TestCaseResult[] = [
    { classname: 'pkg', name: 't_a', status: 'passed', durationMs: 10 },
    { classname: 'pkg', name: 't_b', status: 'failed', message: 'err', durationMs: 20 },
    { classname: 'pkg', name: 'diff_proc', status: 'skipped' },
  ];
  const itemA = makeTestItem('a');
  const itemB = makeTestItem('b');
  const itemC = makeTestItem('c');
  const metaMap = new Map<any, ItemMeta>();
  metaMap.set(itemA, makeMeta({ packageName: 'pkg', procName: 't_a' }));
  metaMap.set(itemB, makeMeta({ packageName: 'pkg', procName: 't_b' }));
  metaMap.set(itemC, makeMeta({ packageName: 'pkg', procName: 'diff_proc' }));
  // itemC uses JUnit name 'diff_proc' which matches procName

  const run = makeRun();
  const state = makeState(metaMap);

  const resultMap = applyResultsFromCases(cases, [itemA, itemB, itemC], run, state);
  assert.strictEqual(resultMap.size, 3);
  assert.strictEqual(resultMap.get('a')?.status, 'passed');
  assert.strictEqual(resultMap.get('b')?.status, 'failed');
  assert.strictEqual(resultMap.get('b')?.message, 'err');
  assert.strictEqual(resultMap.get('c')?.status, 'skipped');
});

// ── countResultsFromCases ────────────────────────────────────────────

test('countResults: conta todos os statuses', () => {
  const cases: TestCaseResult[] = [
    { classname: 'p', name: 'a', status: 'passed', durationMs: 100 },
    { classname: 'p', name: 'b', status: 'failed', durationMs: 50 },
    { classname: 'p', name: 'c', status: 'skipped', durationMs: 0 },
    { classname: 'p', name: 'd', status: 'error', durationMs: 25 },
    { classname: 'p', name: 'e', status: 'passed', durationMs: 10 },
  ];
  const r = countResults(cases);
  assert.strictEqual(r.passed, 2);
  assert.strictEqual(r.failed, 1);
  assert.strictEqual(r.skipped, 1);
  assert.strictEqual(r.errored, 1);
  assert.strictEqual(r.totalMs, 185);
});

test('countResults: durationMs undefined nao quebra', () => {
  const cases: TestCaseResult[] = [
    { classname: 'p', name: 'a', status: 'passed' },
    { classname: 'p', name: 'b', status: 'failed' },
  ];
  const r = countResults(cases);
  assert.strictEqual(r.totalMs, 0);
});

test('countResults: array vazio retorna zeros', () => {
  const r = countResults([]);
  assert.strictEqual(r.passed, 0);
  assert.strictEqual(r.failed, 0);
  assert.strictEqual(r.skipped, 0);
  assert.strictEqual(r.errored, 0);
  assert.strictEqual(r.totalMs, 0);
});

// ── pool (ensurePool / closeOraclePool / acquireRunnerConnections) ──

const POOL_CFG = {
  oraclePoolMin: 3,
  oraclePoolMax: 7,
  oraclePoolIncrement: 2,
  oraclePoolPingInterval: 30,
} as unknown as UtConfig;

function makeFakeOracledb(opts?: { createPoolThrows?: boolean }) {
  const created: Record<string, unknown>[] = [];
  const rawConns: unknown[] = [];
  const pools: {
    attrs: Record<string, unknown>;
    closed: boolean;
    getConnection(): Promise<unknown>;
    close(): Promise<void>;
  }[] = [];
  const mod = {
    OUT_FORMAT_OBJECT: { id: 'object' },
    outFormat: undefined as unknown,
    createPool: async (attrs: Record<string, unknown>) => {
      created.push(attrs);
      if (opts?.createPoolThrows) throw new Error('db down');
      const pool = {
        attrs,
        closed: false,
        getConnection: async () => {
          if (pool.closed) throw new Error('pool fechado');
          return { fromPool: true, callTimeout: 1234 };
        },
        close: async () => {
          pool.closed = true;
        },
      };
      pools.push(pool);
      return pool;
    },
    getConnection: async (attrs?: unknown) => {
      rawConns.push(attrs);
      return { fromPool: false };
    },
  };
  return { mod, created, rawConns, pools };
}

test('ensurePool: cria pool com credenciais parseadas e settings', async () => {
  const { mod, created } = makeFakeOracledb();
  try {
    await ensurePool(mod as never, 'ut3/senha@//localhost:1521/freepdb1', POOL_CFG);
    assert.strictEqual(created.length, 1);
    assert.strictEqual(created[0].user, 'ut3');
    assert.strictEqual(created[0].password, 'senha');
    assert.strictEqual(created[0].connectString, '//localhost:1521/freepdb1');
    assert.strictEqual(created[0].poolMin, 3);
    assert.strictEqual(created[0].poolMax, 7);
    assert.strictEqual(created[0].poolIncrement, 2);
    assert.strictEqual(created[0].poolPingInterval, 30);
    assert.strictEqual(created[0].stmtCacheSize, 30);
  } finally {
    await closeOraclePool();
  }
});

test('ensurePool: inicializa thick mode quando configurado', async () => {
  resetOracleClientStateForTests();
  const { mod } = makeFakeOracledb();
  const initCalls: unknown[] = [];
  (mod as Record<string, unknown>).initOracleClient = (o: unknown) => initCalls.push(o);
  const cfg = {
    ...POOL_CFG,
    oracleClientMode: 'thick',
    oracleClientLibDir: '/opt/ic',
    oracleClientConfigDir: '/opt/ic/network/admin',
  } as unknown as UtConfig;
  try {
    await ensurePool(mod as never, 'u/p@//h:1521/s', cfg);
    assert.strictEqual(initCalls.length, 1);
    assert.deepStrictEqual(initCalls[0], {
      libDir: '/opt/ic',
      configDir: '/opt/ic/network/admin',
    });
  } finally {
    await closeOraclePool();
    resetOracleClientStateForTests();
  }
});

test('ensurePool: nao inicializa thick em thin (default)', async () => {
  resetOracleClientStateForTests();
  const { mod } = makeFakeOracledb();
  let called = 0;
  (mod as Record<string, unknown>).initOracleClient = () => {
    called++;
  };
  try {
    await ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    assert.strictEqual(called, 0);
  } finally {
    await closeOraclePool();
    resetOracleClientStateForTests();
  }
});

test('ensurePool: repassa walletLocation/walletPassword ao pool', async () => {
  await closeOraclePool();
  const { mod, created } = makeFakeOracledb();
  try {
    await ensurePool(mod as never, 'u/p@//h:1521/s', {
      ...POOL_CFG,
      walletLocation: '/wallet',
      walletPassword: 'segredo',
    } as UtConfig);
    assert.strictEqual(created[0].walletLocation, '/wallet');
    assert.strictEqual(created[0].walletPassword, 'segredo');
  } finally {
    await closeOraclePool();
  }
});

test('ensurePool: reutiliza pool quando connection string e igual', async () => {
  const { mod, created } = makeFakeOracledb();
  try {
    const conn = 'u/p@//h:1521/s';
    await ensurePool(mod as never, conn, POOL_CFG);
    await ensurePool(mod as never, conn, POOL_CFG);
    assert.strictEqual(created.length, 1);
  } finally {
    await closeOraclePool();
  }
});

test('ensurePool: chamadas concorrentes criam um único pool', async () => {
  const { mod } = makeFakeOracledb();
  let created = 0;
  const original = mod.createPool;
  mod.createPool = async (attrs: Record<string, unknown>) => {
    created += 1;
    await new Promise((r) => setTimeout(r, 20));
    return original(attrs);
  };
  try {
    const [a, b] = await Promise.all([
      ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG),
      ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG),
    ]);
    assert.strictEqual(created, 1, 'não pode criar dois pools para a mesma key');
    assert.strictEqual(a, b, 'ambas as chamadas devem receber o mesmo pool');
  } finally {
    await closeOraclePool();
  }
});

test('ensurePool: fecha pool antigo e cria novo quando connection muda', async () => {
  const { mod, created, pools } = makeFakeOracledb();
  try {
    await ensurePool(mod as never, 'u1/p@//h1:1521/s1', POOL_CFG);
    await ensurePool(mod as never, 'u2/p@//h2:1521/s2', POOL_CFG);
    assert.strictEqual(created.length, 2);
    assert.strictEqual(pools[0].closed, true);
    assert.strictEqual(created[1].user, 'u2');
  } finally {
    await closeOraclePool();
  }
});

test('closeOraclePool: fecha pool e reseta estado', async () => {
  const { mod, created, pools } = makeFakeOracledb();
  const conn = 'u/p@//h:1521/s';
  try {
    await ensurePool(mod as never, conn, POOL_CFG);
    await closeOraclePool();
    assert.strictEqual(pools[0].closed, true);
    await ensurePool(mod as never, conn, POOL_CFG);
    assert.strictEqual(created.length, 2);
  } finally {
    await closeOraclePool();
  }
});

test('acquireRunnerConnections: usa pool quando disponivel', async () => {
  const { mod, rawConns } = makeFakeOracledb();
  try {
    const { conn1, conn2 } = await acquireRunnerConnections(
      mod as never,
      'u/p@//h:1521/s',
      POOL_CFG,
    );
    assert.strictEqual((conn1 as unknown as Record<string, unknown>).fromPool, true);
    assert.strictEqual((conn2 as unknown as Record<string, unknown>).fromPool, true);
    assert.strictEqual(rawConns.length, 0);
    assert.strictEqual(mod.outFormat, mod.OUT_FORMAT_OBJECT);
  } finally {
    await closeOraclePool();
  }
});

test('acquireRunnerConnections: fallback para conexao raw quando createPool falha', async () => {
  const { mod, rawConns } = makeFakeOracledb({ createPoolThrows: true });
  try {
    const { conn1, conn2 } = await acquireRunnerConnections(
      mod as never,
      'u/p@//h:1521/s',
      POOL_CFG,
    );
    assert.strictEqual((conn1 as unknown as Record<string, unknown>).fromPool, false);
    assert.strictEqual((conn2 as unknown as Record<string, unknown>).fromPool, false);
    assert.strictEqual(rawConns.length, 2);
    const parsed = rawConns[0] as Record<string, unknown>;
    assert.strictEqual(parsed.user, 'u');
    assert.strictEqual(parsed.connectionString, '//h:1521/s');
    assert.strictEqual(mod.outFormat, mod.OUT_FORMAT_OBJECT);
  } finally {
    await closeOraclePool();
  }
});

test('acquireRunnerConnections: zera callTimeout vazado de conexoes do pool', async () => {
  const { mod } = makeFakeOracledb();
  try {
    const { conn1, conn2 } = await acquireRunnerConnections(
      mod as never,
      'u/p@//h:1521/s',
      POOL_CFG,
    );
    assert.strictEqual((conn1 as unknown as Record<string, unknown>).callTimeout, 0);
    assert.strictEqual((conn2 as unknown as Record<string, unknown>).callTimeout, 0);
  } finally {
    await closeOraclePool();
  }
});

test('acquireRunnerConnections: fecha conn1 se a 2ª conexão do pool falhar', async () => {
  await closeOraclePool();
  let calls = 0;
  let conn1Closed = 0;
  const pool = {
    getConnection: async () => {
      calls++;
      if (calls === 2) throw new Error('pool exhausted');
      return {
        fromPool: true,
        callTimeout: 1234,
        close: async () => {
          conn1Closed++;
        },
      };
    },
    close: async () => {},
  };
  const mod = {
    OUT_FORMAT_OBJECT: {},
    outFormat: undefined as unknown,
    createPool: async () => pool,
    getConnection: async () => ({}),
  };
  await assert.rejects(
    () => acquireRunnerConnections(mod as never, 'u/p@//h:1521/s', POOL_CFG),
    /pool exhausted/,
  );
  assert.strictEqual(conn1Closed, 1);
  await closeOraclePool();
});

test('acquireRunnerConnections: fecha conn1 raw se a 2ª conexão raw falhar', async () => {
  await closeOraclePool();
  let calls = 0;
  let conn1Closed = 0;
  const mod = {
    OUT_FORMAT_OBJECT: {},
    outFormat: undefined as unknown,
    createPool: async () => {
      throw new Error('no pool');
    },
    getConnection: async () => {
      calls++;
      if (calls === 2) throw new Error('db down');
      return {
        fromPool: false,
        close: async () => {
          conn1Closed++;
        },
      };
    },
  };
  await assert.rejects(
    () => acquireRunnerConnections(mod as never, 'u/p@//h:1521/s', POOL_CFG),
    /db down/,
  );
  assert.strictEqual(conn1Closed, 1);
});

// ── findInvalidUt3Objects (callTimeout não deve vazar para o pool) ───

function makeFindInvalidMod(conn: {
  execute: (sql: string) => Promise<{ rows: unknown[] }>;
  callTimeout: number;
  close: () => Promise<void>;
}) {
  const mod = {
    OUT_FORMAT_OBJECT: { id: 'object' },
    createPool: async () => ({
      getConnection: async () => conn,
      close: async () => {},
    }),
    getConnection: async () => {
      throw new Error('raw indisponivel');
    },
  };
  return mod;
}

test('findInvalidUt3Objects: restaura callTimeout original ao devolver conexao', async () => {
  const seenTimeouts: number[] = [];
  let closed = false;
  const conn = {
    callTimeout: 777,
    execute: async (sql: string) => {
      seenTimeouts.push(conn.callTimeout);
      if (/ALL_SYNONYMS/i.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      return { rows: [] };
    },
    close: async () => {
      closed = true;
    },
  };
  try {
    const result = await findInvalidUt3Objects(
      makeFindInvalidMod(conn) as never,
      'u/p@//h:1521/s',
      POOL_CFG,
    );
    assert.deepStrictEqual(result, { schema: 'UT3', invalid: [] });
    assert.strictEqual(closed, true);
    assert.strictEqual(conn.callTimeout, 777);
    assert.ok(seenTimeouts.length > 0);
    assert.ok(seenTimeouts.every((t) => t === 5000));
  } finally {
    await closeOraclePool();
  }
});

test('findInvalidUt3Objects: rows ausente e close com erro são tolerados', async () => {
  const conn = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/ALL_SYNONYMS/i.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      return {};
    },
    close: async () => {
      throw new Error('close falhou');
    },
  };
  try {
    const result = await findInvalidUt3Objects(
      makeFindInvalidMod(conn as never) as never,
      'u/p@//h:1521/s',
      POOL_CFG,
    );
    assert.deepStrictEqual(result, { schema: 'UT3', invalid: [] });
  } finally {
    await closeOraclePool();
  }
});

test('findInvalidUt3Objects: aceita rows em objeto (OUT_FORMAT_OBJECT)', async () => {
  const conn = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/ALL_SYNONYMS/i.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      return { rows: [{ OBJECT_NAME: 'PKG_X', OBJECT_TYPE: 'PACKAGE BODY' }] };
    },
    close: async () => {},
  };
  try {
    const result = await findInvalidUt3Objects(
      makeFindInvalidMod(conn) as never,
      'u/p@//h:1521/s',
      POOL_CFG,
    );
    assert.deepStrictEqual(result, {
      schema: 'UT3',
      invalid: [{ name: 'PKG_X', type: 'PACKAGE BODY' }],
    });
  } finally {
    await closeOraclePool();
  }
});

test('findInvalidUt3Objects: restaura callTimeout tambem em caso de erro', async () => {
  const conn = {
    callTimeout: 777,
    execute: async () => {
      throw new Error('ORA-00942');
    },
    close: async () => {},
  };
  try {
    const result = await findInvalidUt3Objects(
      makeFindInvalidMod(conn) as never,
      'u/p@//h:1521/s',
      POOL_CFG,
    );
    assert.strictEqual(result, undefined);
    assert.strictEqual(conn.callTimeout, 777);
  } finally {
    await closeOraclePool();
  }
});

// ── discoverUtplsqlSchema ────────────────────────────────────────────

test('discoverUtplsqlSchema: retorna prefixo do owner', async () => {
  const conn = {
    execute: async () => ({ rows: [{ TABLE_OWNER: 'UT3' }] }),
  };
  const prefix = await discoverUtplsqlSchema(conn as never);
  assert.strictEqual(prefix, 'UT3.');
});

test('discoverUtplsqlSchema: sem synonym retorna vazio', async () => {
  const conn = {
    execute: async () => ({ rows: [] }),
  };
  const prefix = await discoverUtplsqlSchema(conn as never);
  assert.strictEqual(prefix, '');
});

test('discoverUtplsqlSchema: synonym privado do schema atual aponta para UT3', async () => {
  const conn = {
    execute: async (sql: string) =>
      /UNION ALL/.test(sql)
        ? { rows: [{ PRIO: 1, KIND: 'SYNONYM', OWNER: 'DEMO', TABLE_OWNER: 'UT3' }] }
        : { rows: [] },
  };
  const prefix = await discoverUtplsqlSchema(conn as never);
  assert.strictEqual(prefix, 'UT3.');
});

test('discoverUtplsqlSchema: pacote UT_RUNNER no schema atual não cai no fallback', async () => {
  const calls: string[] = [];
  const conn = {
    execute: async (sql: string) => {
      calls.push(sql);
      if (/UNION ALL/.test(sql)) {
        return { rows: [{ PRIO: 0, KIND: 'OBJECT', OWNER: 'DEMO', TABLE_OWNER: null }] };
      }
      throw new Error('fallback não deveria rodar');
    },
  };
  const prefix = await discoverUtplsqlSchema(conn as never);
  assert.strictEqual(prefix, '');
  assert.strictEqual(calls.length, 1);
});

test('discoverUtplsqlSchema: sem synonym usa pacote UT_RUNNER acessível', async () => {
  const conn = {
    execute: async (sql: string) =>
      /UNION ALL/.test(sql) ? { rows: [] } : { rows: [{ OWNER: 'UT3' }] },
  };
  const prefix = await discoverUtplsqlSchema(conn as never);
  assert.strictEqual(prefix, 'UT3.');
});

test('discoverUtplsqlSchema: erro de acesso retorna vazio', async () => {
  const conn = {
    execute: async () => {
      throw new Error('ORA-00942');
    },
  };
  const prefix = await discoverUtplsqlSchema(conn as never);
  assert.strictEqual(prefix, '');
});

test('discoverUtplsqlSchema: cache por connection evita query repetida', async () => {
  clearOracleMetadataCache();
  let queries = 0;
  const conn = {
    execute: async () => {
      queries += 1;
      return { rows: [{ TABLE_OWNER: 'UT3' }] };
    },
  };
  try {
    assert.strictEqual(await discoverUtplsqlSchema(conn, 'conn-1'), 'UT3.');
    assert.strictEqual(await discoverUtplsqlSchema(conn, 'conn-1'), 'UT3.');
    assert.strictEqual(queries, 1);
    clearOracleMetadataCache();
    await discoverUtplsqlSchema(conn, 'conn-1');
    assert.strictEqual(queries, 2);
  } finally {
    clearOracleMetadataCache();
  }
});

// ── mapDbPathsToFiles ────────────────────────────────────────────────

test('checkCompilationErrors: aceita rows em array e em objeto', async () => {
  const errors = await checkCompilationErrors(
    {
      execute: async () => ({
        rows: [
          ['PKG_A', 'PACKAGE', 10, 2, 'missing'],
          { NAME: 'PKG_B', TYPE: 'PROCEDURE', LINE: 3, POSITION: 1, TEXT: 'bad' },
        ],
      }),
    },
    'APP',
  );
  assert.deepStrictEqual(errors, [
    { name: 'PKG_A', type: 'PACKAGE', line: 10, position: 2, text: 'missing' },
    { name: 'PKG_B', type: 'PROCEDURE', line: 3, position: 1, text: 'bad' },
  ]);
});

test('checkCompilationErrors: rows ausentes e valores nulos usam defaults', async () => {
  assert.deepStrictEqual(await checkCompilationErrors({ execute: async () => ({}) }, 'APP'), []);
  const errors = await checkCompilationErrors(
    { execute: async () => ({ rows: [[undefined], {}] }) },
    'APP',
  );
  assert.deepStrictEqual(errors, [
    { name: '', type: '', line: 0, position: 0, text: '' },
    { name: '', type: '', line: 0, position: 0, text: '' },
  ]);
});

test('mapDbPathsToFiles: mapeia tipo para pasta e preserva spec/body', () => {
  const xml = `<coverage><filename="package body APP.CALC" /><filename="package APP.CALC" /><filename="function APP.FN1" /><filename="procedure APP.PR1" /><filename="trigger APP.TR1" /><filename="type body APP.TY1" /><filename="view APP.VW1" /></coverage>`;
  const mapped = mapDbPathsToFiles(xml);
  assert.ok(mapped.includes('filename="packages/CALC.pkb"'));
  assert.ok(mapped.includes('filename="packages/CALC.pks"'));
  assert.ok(mapped.includes('filename="functions/FN1.fnc"'));
  assert.ok(mapped.includes('filename="procedures/PR1.prc"'));
  assert.ok(mapped.includes('filename="triggers/TR1.trg"'));
  assert.ok(mapped.includes('filename="types/TY1.tpb"'));
  assert.ok(mapped.includes('filename="views/VW1.sql"'));
});

test('mapDbPathsToFiles: formato real lower-case do reporter (tipo schema.objeto)', () => {
  const xml =
    '<class filename="function ut3.calcular_desconto" /><class filename="procedure ut3.reajustar_salario" /><class filename="package body ut3.pkg$#1" />';
  const mapped = mapDbPathsToFiles(xml);
  assert.ok(mapped.includes('filename="functions/calcular_desconto.fnc"'));
  assert.ok(mapped.includes('filename="procedures/reajustar_salario.prc"'));
  assert.ok(mapped.includes('filename="packages/pkg$#1.pkb"'));
});

test('mapDbPathsToFiles: xml sem filename permanece inalterado', () => {
  const xml = '<coverage><nothing/></coverage>';
  assert.strictEqual(mapDbPathsToFiles(xml), xml);
});

// ── executeRunOracle (fluxo streaming/poll) ──────────────────────────

const JUNIT_XML =
  '<testsuites tests="1" failures="0"><testsuite name="pkg" tests="1">' +
  '<testcase classname="pkg" name="t1" time="0.05"/></testsuite></testsuites>';
const COV_XML =
  '<coverage><packages><package name="pkg"><classes><class name="app" ' +
  'filename="packages/app.sql"><lines><line number="1" hits="1"/>' +
  '</lines></class></classes></package></packages></coverage>';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function makeOracleRunFake(opts: {
  runMs?: number;
  buffer: Array<string | { id: string; text: string }>;
  runThrows?: boolean;
  reporters?: string[];
  enableDbmsOutputThrows?: boolean;
  /** Simula shared install: descoberta resolve UT_RUNNER para outro schema. */
  utSchema?: string;
}) {
  const captured: { runSql?: string; runBinds?: Record<string, unknown> } = {};
  const conn1 = {
    callTimeout: 0,
    execute: async (sql: string, binds?: Record<string, unknown>) => {
      if (opts.utSchema && /all_synonyms|union all/i.test(sql)) {
        return { rows: [{ TABLE_OWNER: opts.utSchema }] };
      }
      if (/ALL_SYNONYMS/.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      if (/DELETE FROM/.test(sql)) return {};
      if (/ut_runner\.run/.test(sql)) {
        captured.runSql = sql;
        captured.runBinds = binds;
        if (opts.runThrows) throw new Error('ORA-04068: existing state');
        await sleep(opts.runMs ?? 350);
        return {};
      }
      if (/ut_runner\.get_reporters_list/.test(sql)) {
        const reporters = opts.reporters ?? [
          'UT_DOCUMENTATION_REPORTER',
          'UT_COVERAGE_COBERTURA_REPORTER',
        ];
        return { rows: reporters.map((r) => [r]) };
      }
      if (/DBMS_OUTPUT\.ENABLE/.test(sql)) {
        if (opts.enableDbmsOutputThrows) throw new Error('enable falhou');
        return {};
      }
      return {};
    },
    close: async () => {},
    break: async () => {},
  };
  let polls = 0;
  const conn2 = {
    callTimeout: 0,
    execute: async (sql: string, binds?: Record<string, unknown>) => {
      if (/UT_OUTPUT_BUFFER_TMP/.test(sql) && /SELECT/.test(sql)) {
        polls++;
        const last = Number(binds?.last ?? 0);
        if (polls === 1) {
          return {
            rows: [{ OUTPUT_ID: Buffer.from('doc'), MESSAGE_ID: 1, TEXT: 'Doc output' }],
          };
        }
        return {
          rows: opts.buffer
            .map((item, i) => {
              const text = typeof item === 'string' ? item : item.text;
              const outputId = typeof item === 'string' ? 'xml' : item.id;
              return { OUTPUT_ID: outputId, MESSAGE_ID: 2 + i, TEXT: text };
            })
            .filter((r) => r.MESSAGE_ID > last),
        };
      }
      return {};
    },
    close: async () => {},
    break: async () => {},
  };
  const mod = {
    OUT_FORMAT_OBJECT: { id: 'object' },
    BIND_OUT: { dir: 'out' },
    BIND_IN: 'in',
    DB_TYPE_BOOLEAN: 'BOOLEAN',
    STRING: 'STRING',
    NUMBER: 'NUMBER',
    createPool: async () => {
      let i = 0;
      return {
        getConnection: async () => (i++ === 0 ? conn1 : conn2),
        close: async () => {},
      };
    },
    getConnection: async () => {
      throw new Error('raw indisponivel');
    },
  };
  return { mod, conn1, conn2, captured };
}

function makeLeaf() {
  const item = makeTestItem('t1');
  const metaMap = new Map([[item, makeMeta({ packageName: 'pkg', procName: 't1' })]]);
  return { item, metaMap };
}

const neverCancel = {
  isCancellationRequested: false,
  onCancellationRequested: () => ({ dispose: () => {} }),
};

test('executeRunOracle: fluxo feliz aplica resultados e info no output', async () => {
  const { mod } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let complete: number[] | undefined;
  const phases: string[] = [];
  const probe = {
    enabled: true,
    start: (phase: string) => () => phases.push(phase),
    record: (phase: string) => phases.push(phase),
  };
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        perf: probe as never,
        onComplete: (p, f, s, e, ms) => {
          complete = [p, f, s, e, ms];
        },
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }

  assert.strictEqual(run.passedList.length, 1);
  assert.strictEqual(complete?.[0], 1);
  for (const phase of ['run', 'poll', 'parseXml']) assert.ok(phases.includes(phase));
  const out = run.output.join('\n');
  assert.match(out, /Oracle runner/);
  assert.ok(out.includes('Doc output'), 'deveria streamar o reporter de documentação');
});

test('executeRunOracle: export usa só o reporter escolhido e devolve a saída', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: ['Doc export line'] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let text: string | undefined;
  try {
    text = await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        export: { reporter: { name: 'ut_documentation_reporter' } },
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }

  assert.strictEqual(text, 'Doc output\nDoc export line\n');
  assert.match(captured.runSql ?? '', /ut_documentation_reporter\(\)/);
  assert.ok(!(captured.runSql ?? '').includes('ut_junit_reporter'), 'export não usa o JUnit');
  // Não aplica resultados no Test Explorer (RNF1).
  assert.strictEqual(run.passedList.length, 0);
});

test('executeRunOracle: export monta charset/color na allowlist', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: ['x'] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        exportReporter: {
          name: 'ut_documentation_reporter',
          charset: 'WE8ISO8859P1',
          colorConsole: true,
        },
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }

  assert.match(captured.runSql ?? '', /a_client_character_set => :exportCharset/);
  assert.match(captured.runSql ?? '', /a_color_console => :exportColor/);
  assert.strictEqual(
    (captured.runBinds?.exportCharset as { val?: unknown } | undefined)?.val,
    'WE8ISO8859P1',
  );
});

test('executeRunOracle: export com reporter inválido lança sem rodar', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await assert.rejects(
      executeRunOracle(
        {
          connection: 'u/p@//h:1521/s',
          pathArgs: ['pkg'],
          coverage: false,
          sourcePath: 'install',
          run,
          leafTests: [item],
          state: makeState(metaMap),
          exportReporter: { name: 'x; drop' },
        },
        neverCancel as never,
        async () => mod as never,
      ),
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(captured.runSql, undefined, 'não deveria rodar o ut_runner.run');
});

test('executeRunOracle: reporter adicional inexistente é ignorado (não aborta o run)', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        additionalReporters: ['ut_nao_existe_reporter'],
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.ok(
    !captured.runSql?.includes('ut_nao_existe_reporter'),
    'não deve incluir reporter desconhecido no PL/SQL',
  );
  assert.match(run.output.join('\n'), /ut_nao_existe_reporter/);
});

test('executeRunOracle: reporter adicional existente é incluído no run', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_CUSTOM_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        additionalReporters: ['ut_custom_reporter'],
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /ut_custom_reporter\(\)/);
});

test('executeRunOracle: a_paths vira bind tipado UT_VARCHAR2_LIST', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg', 'pkg.t1'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /a_paths => :paths/);
  const paths = captured.runBinds?.paths as { dir?: unknown; type?: unknown; val?: unknown };
  assert.deepStrictEqual(paths, {
    dir: 'in',
    type: 'UT_VARCHAR2_LIST',
    val: ['pkg', 'pkg.t1'],
  });
});

test('executeRunOracle: qualifica ut_runner.run e o tipo quando o utPLSQL está em outro schema', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML], utSchema: 'UT3' });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /^BEGIN UT3\.ut_runner\.run\(/);
  assert.match(
    captured.runSql ?? '',
    /a_reporters => UT3\.ut_reporters\(UT3\.ut_documentation_reporter\(\),UT3\.ut_junit_reporter\(\)\)/,
  );
  assert.deepStrictEqual(captured.runBinds?.paths, {
    dir: 'in',
    type: 'UT3.UT_VARCHAR2_LIST',
    val: ['pkg'],
  });
});

test('executeRunOracle: pathArgs vazio envia a_paths => null (sem bind)', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: [],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /a_paths => null/);
  assert.strictEqual(captured.runBinds?.paths, undefined);
});

test('executeRunOracle: a_tags é bindado como STRING (null quando vazio)', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /a_tags => :tags/);
  assert.deepStrictEqual(captured.runBinds?.tags, { dir: 'in', type: 'STRING', val: null });
});

test('executeRunOracle: tags preenchido é enviado em a_tags', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        tags: 'fast & !slow',
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  const tags = captured.runBinds?.tags as { val?: unknown };
  assert.strictEqual(tags?.val, 'fast & !slow');
});

test('executeRunOracle: cobertura usa bind UT_VARCHAR2_LIST para schemes', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML, COV_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        coverageOwner: 'app',
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /a_coverage_schemes => :schemes/);
  assert.deepStrictEqual(captured.runBinds?.schemes, {
    dir: 'in',
    type: 'UT_VARCHAR2_LIST',
    val: ['app'],
  });
});

test('executeRunOracle: aceita coverage/execution/output agrupados (PRD-111 RF2)', async () => {
  const { mod } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: { enabled: false },
        execution: { tags: 'fast', randomOrder: false, dbmsOutput: false, timeoutMinutes: 5 },
        output: { additionalReporters: [] },
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(run.passedList.length, 1);
});

test('executeRunOracle: cobertura pedida sem reporter sinaliza onCoverageResult(false)', async () => {
  const { mod } = makeOracleRunFake({
    buffer: [JUNIT_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let generated: boolean | undefined;
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        onCoverageResult: (value) => {
          generated = value;
        },
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(generated, false);
});

test('executeRunOracle: sem cobertura envia a_coverage_schemes => null (sem bind)', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /a_coverage_schemes => null/);
  assert.strictEqual(captured.runBinds?.schemes, undefined);
});

test('executeRunOracle: coverage.schemes sobrescreve os schemas de cobertura', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML, COV_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        coverageOwner: 'app',
        coverageSchemes: ['APP', 'UT3'],
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.deepStrictEqual(captured.runBinds?.schemes, {
    dir: 'in',
    type: 'UT_VARCHAR2_LIST',
    val: ['APP', 'UT3'],
  });
});

test('executeRunOracle: includeObjects/excludeObjects viram binds tipados', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML, COV_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        coverageIncludeObjects: ['APP.PKG'],
        coverageExcludeObjects: ['UT3.UT_COVERAGE'],
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /a_include_objects => :includeObjects/);
  assert.match(captured.runSql ?? '', /a_exclude_objects => :excludeObjects/);
  assert.deepStrictEqual(captured.runBinds?.includeObjects, {
    dir: 'in',
    type: 'UT_VARCHAR2_LIST',
    val: ['APP.PKG'],
  });
  assert.deepStrictEqual(captured.runBinds?.excludeObjects, {
    dir: 'in',
    type: 'UT_VARCHAR2_LIST',
    val: ['UT3.UT_COVERAGE'],
  });
});

test('executeRunOracle: regex de escopo viram binds STRING', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML, COV_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        coverageExcludeObjectExpr: '^UT_',
        coverageIncludeSchemaExpr: '^APP$',
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /a_exclude_object_expr => :excludeObjectExpr/);
  assert.match(captured.runSql ?? '', /a_include_schema_expr => :includeSchemaExpr/);
  assert.deepStrictEqual(captured.runBinds?.excludeObjectExpr, {
    dir: 'in',
    type: 'STRING',
    val: '^UT_',
  });
  assert.deepStrictEqual(captured.runBinds?.includeSchemaExpr, {
    dir: 'in',
    type: 'STRING',
    val: '^APP$',
  });
});

test('executeRunOracle: sem cobertura não envia parâmetros de escopo', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        coverageIncludeObjects: ['APP.PKG'],
        coverageExcludeObjectExpr: '^UT_',
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.ok(!(captured.runSql ?? '').includes('a_include_objects'));
  assert.ok(!(captured.runSql ?? '').includes('a_exclude_object_expr'));
  assert.strictEqual(captured.runBinds?.includeObjects, undefined);
});

test('executeRunOracle: randomOrder desligado não adiciona parâmetros', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.ok(!(captured.runSql ?? '').includes('a_random_test_order'));
  assert.strictEqual(captured.runBinds?.randomOrder, undefined);
  assert.strictEqual(captured.runBinds?.randomSeed, undefined);
});

test('executeRunOracle: randomOrder ligado com seed 0 usa bind NULL', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        randomOrder: true,
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /a_random_test_order => :randomOrder/);
  assert.match(captured.runSql ?? '', /a_random_test_order_seed => :randomSeed/);
  assert.deepStrictEqual(captured.runBinds?.randomOrder, {
    dir: 'in',
    type: 'BOOLEAN',
    val: true,
  });
  assert.deepStrictEqual(captured.runBinds?.randomSeed, {
    dir: 'in',
    type: 'NUMBER',
    val: null,
  });
});

test('executeRunOracle: randomOrder com seed positiva é reproduzível e logada', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        randomOrder: true,
        randomOrderSeed: 42,
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.deepStrictEqual(captured.runBinds?.randomSeed, {
    dir: 'in',
    type: 'NUMBER',
    val: 42,
  });
  assert.match(run.output.join('\n'), /seed: 42/);
});

test('executeRunOracle: dbmsOutput habilita e drena DBMS_OUTPUT na conn1', async () => {
  const lines = ['ola-62', 'linha-2'];
  let enabled = false;
  let drainIndex = 0;
  const conn1 = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/ALL_SYNONYMS/.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      if (/DELETE FROM/.test(sql)) return {};
      if (/DBMS_OUTPUT\.ENABLE/.test(sql)) {
        enabled = true;
        return {};
      }
      if (/DBMS_OUTPUT\.GET_LINE/.test(sql)) {
        const line = lines[drainIndex];
        drainIndex++;
        return { outBinds: line != null ? { line, status: 0 } : { line: null, status: 1 } };
      }
      return {};
    },
    close: async () => {},
    break: async () => {},
  };
  let polls = 0;
  const conn2 = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/UT_OUTPUT_BUFFER_TMP/.test(sql) && /SELECT/.test(sql)) {
        polls++;
        if (polls === 1) return { rows: [{ MESSAGE_ID: 1, TEXT: JUNIT_XML }] };
        return { rows: [] };
      }
      return {};
    },
    close: async () => {},
    break: async () => {},
  };
  const mod = {
    OUT_FORMAT_OBJECT: { id: 'object' },
    BIND_OUT: { dir: 'out' },
    BIND_IN: 'in',
    DB_TYPE_BOOLEAN: 'BOOLEAN',
    STRING: 'STRING',
    NUMBER: 'NUMBER',
    createPool: async () => {
      let i = 0;
      return {
        getConnection: async () => (i++ === 0 ? conn1 : conn2),
        close: async () => {},
      };
    },
    getConnection: async () => {
      throw new Error('raw indisponivel');
    },
  };
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        dbmsOutput: true,
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }

  assert.ok(enabled, 'deveria habilitar DBMS_OUTPUT na sessão dos testes');
  const out = run.output.join('\n');
  assert.ok(out.includes('ola-62'), `deveria drenar a primeira linha: ${out}`);
  assert.ok(out.includes('linha-2'), 'deveria drenar a segunda linha');
});

function makeControllableToken() {
  let cb: (() => void) | undefined;
  return {
    token: {
      isCancellationRequested: false,
      onCancellationRequested: (fn: () => void) => {
        cb = fn;
        return {
          dispose: () => {
            cb = undefined;
          },
        };
      },
    },
    cancel: () => cb?.(),
  };
}

function runOpts(
  run: any,
  item: any,
  metaMap: Map<any, ItemMeta>,
  extra: Record<string, unknown> = {},
) {
  return {
    connection: 'u/p@//h:1521/s',
    pathArgs: ['pkg'],
    coverage: false,
    sourcePath: 'install',
    run,
    leafTests: [item],
    state: makeState(metaMap),
    ...extra,
  };
}

function makeGatedRunFake() {
  let release: () => void = () => {};
  const gate = new Promise<void>((r) => {
    release = r;
  });
  let broke1 = 0;
  let broke2 = 0;
  const conn1 = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/ALL_SYNONYMS/.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      if (/DELETE FROM/.test(sql)) return {};
      if (/ut_runner\.run/.test(sql)) {
        await gate;
        return {};
      }
      return {};
    },
    close: async () => {},
    break: async () => {
      broke1 += 1;
      release();
    },
  };
  const conn2 = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/UT_OUTPUT_BUFFER_TMP/.test(sql) && /SELECT/.test(sql)) return { rows: [] };
      return {};
    },
    close: async () => {},
    break: async () => {
      broke2 += 1;
    },
  };
  const mod = {
    OUT_FORMAT_OBJECT: { id: 'object' },
    createPool: async () => {
      let i = 0;
      return {
        getConnection: async () => (i++ === 0 ? conn1 : conn2),
        close: async () => {},
      };
    },
    getConnection: async () => {
      throw new Error('raw indisponivel');
    },
  };
  return { mod, conn1, conn2, broke: () => ({ broke1, broke2 }) };
}

test('executeRunOracle: cancelamento chama break e rejeita com outcome cancelled', async () => {
  const { mod, broke } = makeGatedRunFake();
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  const ctl = makeControllableToken();
  try {
    const p = executeRunOracle(
      runOpts(run, item, metaMap),
      ctl.token as never,
      async () => mod as never,
    );
    await new Promise((r) => setTimeout(r, 20));
    ctl.cancel();
    await assert.rejects(
      p,
      (e: unknown) => e instanceof RunAbortedError && e.outcome === 'cancelled',
    );
  } finally {
    await closeOraclePool();
  }
  assert.deepStrictEqual(broke(), { broke1: 1, broke2: 1 });
  assert.strictEqual(run.passedList.length, 0, 'cancelamento não pode aplicar resultado parcial');
});

test('executeRunOracle: timeout dispara break e rejeita com outcome timedOut', async () => {
  const { mod, broke } = makeGatedRunFake();
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await assert.rejects(
      executeRunOracle(
        runOpts(run, item, metaMap, { timeoutMinutes: 0.002 }),
        neverCancel as never,
        async () => mod as never,
      ),
      (e: unknown) => e instanceof RunAbortedError && e.outcome === 'timedOut',
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(broke().broke1, 1, 'timeout deveria interromper o run');
  assert.strictEqual(run.passedList.length, 0, 'timeout não pode aplicar resultado parcial');
});

test('executeRunOracle: timeout com run rejeitando ainda vira RunAbortedError', async () => {
  const { mod, conn1 } = makeGatedRunFake();
  let rejectRun: ((e: Error) => void) | undefined;
  conn1.execute = async (sql: string) => {
    if (/ut_runner\.run/.test(sql)) {
      return new Promise((_resolve, reject) => {
        rejectRun = reject;
      });
    }
    return {};
  };
  conn1.break = async () => {
    rejectRun?.(new Error('ORA-01013: user requested cancel'));
  };
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await assert.rejects(
      executeRunOracle(
        runOpts(run, item, metaMap, { timeoutMinutes: 0.002 }),
        neverCancel as never,
        async () => mod as never,
      ),
      (e: unknown) => e instanceof RunAbortedError && e.outcome === 'timedOut',
    );
  } finally {
    await closeOraclePool();
  }
});

test('executeRunOracle: erro ao drenar DBMS_OUTPUT não interrompe o run', async () => {
  const { mod, conn1 } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const orig = conn1.execute.bind(conn1);
  conn1.execute = async (sql: string) => {
    if (/DBMS_OUTPUT\.GET_LINE/.test(sql)) throw new Error('dbms off');
    return orig(sql);
  };
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      runOpts(run, item, metaMap, { dbmsOutput: true }),
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(run.passedList.length, 1, 'resultados ainda devem ser aplicados');
});

test('executeRunOracle: CDATA fragmentado do system-out não corrompe o parse do JUnit', async () => {
  // Reproduz a saída do ut_junit_reporter com DBMS_OUTPUT capturado: as linhas
  // de conteúdo e o fechamento `]]>` não começam com '<' e vinham parar no
  // output de documentação, deixando o CDATA aberto no XML.
  const { mod } = makeOracleRunFake({
    buffer: [
      '<testsuites tests="1" failures="0"><testsuite name="pkg" tests="1">',
      '<testcase classname="pkg" name="t1" time="0.05">',
      '<system-out>',
      '<![CDATA[linha 1',
      'linha 2 com "aspas"',
      ']]>',
      '</system-out>',
      '</testcase></testsuite></testsuites>',
    ],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }

  assert.strictEqual(run.passedList.length, 1, 'deveria aplicar o resultado mesmo com CDATA');
  const out = run.output.join('\n');
  assert.ok(!out.includes('linha 1'), 'conteúdo do CDATA não deve vazar para o output');
});

test('executeRunOracle: HTML de cobertura é gravado sem contaminar o JUnit', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-run-html-'));
  const html = '<!DOCTYPE html><html><body>coverage</body></html>';
  const { mod } = makeOracleRunFake({
    buffer: [
      { id: 'junit', text: JUNIT_XML },
      { id: 'html', text: html },
      { id: 'cobertura', text: COV_XML },
    ],
    reporters: [
      'UT_DOCUMENTATION_REPORTER',
      'UT_JUNIT_REPORTER',
      'UT_COVERAGE_HTML_REPORTER',
      'UT_COVERAGE_COBERTURA_REPORTER',
    ],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let reportPath: string | undefined;
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        coverageHtmlReport: true,
        reportRoot: dir,
        onCoverageHtmlReport: (filePath) => {
          reportPath = filePath;
        },
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );

    assert.strictEqual(run.passedList.length, 1, 'JUnit deveria ser aplicado');
    assert.ok(reportPath, 'callback do HTML deveria ser chamado');
    assert.strictEqual(reportPath, path.join(dir, 'test-results', 'coverage.html'));
    assert.match(fs.readFileSync(reportPath as string, 'utf8'), /<!DOCTYPE html>/);
    const out = run.output.join('\n');
    assert.ok(!out.includes('<!DOCTYPE html>'), 'HTML não deve ir para o output');
  } finally {
    await closeOraclePool();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('executeRunOracle: setting off não inclui o reporter HTML', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let called = false;
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        coverageHtmlReport: false,
        onCoverageHtmlReport: () => {
          called = true;
        },
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(called, false);
  assert.ok(!/ut_coverage_html_reporter/.test(captured.runSql ?? ''));
});

test('executeRunOracle: reporter HTML ausente desliga o HTML e avisa', async () => {
  const { mod } = makeOracleRunFake({
    buffer: [JUNIT_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let called = false;
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        coverageHtmlReport: true,
        onCoverageHtmlReport: () => {
          called = true;
        },
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(called, false);
  assert.match(run.output.join('\n'), /ut_coverage_html_reporter não encontrado/);
});

test('executeRunOracle: falha ao preparar/gravar o HTML não derruba o run', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-run-html-fail-'));
  const blocker = path.join(dir, 'blocker');
  fs.writeFileSync(blocker, 'not a directory');
  const { mod } = makeOracleRunFake({
    buffer: [
      { id: 'junit', text: JUNIT_XML },
      { id: 'html', text: '<!DOCTYPE html><html>coverage</html>' },
      { id: 'cobertura', text: COV_XML },
    ],
    reporters: [
      'UT_DOCUMENTATION_REPORTER',
      'UT_JUNIT_REPORTER',
      'UT_COVERAGE_HTML_REPORTER',
      'UT_COVERAGE_COBERTURA_REPORTER',
    ],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let called = false;
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        coverageHtmlReport: true,
        reportRoot: blocker,
        onCoverageHtmlReport: () => {
          called = true;
        },
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
    fs.rmSync(dir, { recursive: true, force: true });
  }
  assert.strictEqual(called, false);
  assert.strictEqual(run.passedList.length, 1, 'JUnit continua sendo aplicado');
  assert.match(run.output.join('\n'), /Falha|Error|error/i);
});

test('executeRunOracle: additionalReporters com HTML não duplica o reporter', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML],
    reporters: [
      'UT_DOCUMENTATION_REPORTER',
      'UT_COVERAGE_HTML_REPORTER',
      'UT_COVERAGE_COBERTURA_REPORTER',
    ],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        coverageHtmlReport: true,
        additionalReporters: ['ut_coverage_html_reporter'],
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  const occurrences = (captured.runSql ?? '').match(/ut_coverage_html_reporter/g) ?? [];
  assert.strictEqual(occurrences.length, 1);
});

test('executeRunOracle: cancelamento não grava o HTML', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-run-html-cancel-'));
  const { mod } = makeOracleRunFake({
    buffer: [{ id: 'html', text: '<!DOCTYPE html><html>partial</html>' }],
    reporters: [
      'UT_DOCUMENTATION_REPORTER',
      'UT_COVERAGE_HTML_REPORTER',
      'UT_COVERAGE_COBERTURA_REPORTER',
    ],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let called = false;
  try {
    await assert.rejects(
      executeRunOracle(
        {
          connection: 'u/p@//h:1521/s',
          pathArgs: ['pkg'],
          coverage: true,
          coverageHtmlReport: true,
          reportRoot: dir,
          onCoverageHtmlReport: () => {
            called = true;
          },
          sourcePath: 'install',
          run,
          leafTests: [item],
          state: makeState(metaMap),
        },
        {
          isCancellationRequested: true,
          onCancellationRequested: () => ({ dispose: () => {} }),
        } as never,
        async () => mod as never,
      ),
      (e: unknown) => e instanceof RunAbortedError && e.outcome === 'cancelled',
    );
  } finally {
    await closeOraclePool();
    fs.rmSync(dir, { recursive: true, force: true });
  }
  assert.strictEqual(called, false);
  assert.ok(!fs.existsSync(path.join(dir, 'test-results', 'coverage.html')));
});

test('executeRunOracle: cobertura sem <coverage> avisa relatório não gerado', async () => {
  const { mod } = makeOracleRunFake({
    buffer: [JUNIT_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  const out = run.output.join('\n');
  assert.match(out, /relatório não gerado|GRANT EXECUTE ON SYS\.DBMS_PROFILER|cobertura/i);
});

test('executeRunOracle: cobertura com COV_XML aplica cobertura', async () => {
  const { mod } = makeOracleRunFake({
    buffer: [JUNIT_XML, COV_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  const out = run.output.join('\n');
  assert.match(out, /Oracle runner/);
  assert.strictEqual(run.passedList.length, 1);
});

test('executeRunOracle: cobertura antes do JUnit não perde os resultados', async () => {
  const { mod } = makeOracleRunFake({
    buffer: [
      { id: 'coverage', text: COV_XML },
      { id: 'junit', text: JUNIT_XML },
    ],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(run.passedList.length, 1, 'JUnit deve ser parseado mesmo depois da cobertura');
});

test('executeRunOracle: Cobertura com prolog XML é reconhecida pela tag raiz', async () => {
  const { mod } = makeOracleRunFake({
    buffer: [
      { id: 'junit', text: JUNIT_XML },
      { id: 'cov', text: `<?xml version="1.0"?>\n${COV_XML}` },
    ],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(run.passedList.length, 1);
  assert.strictEqual(run.coverageList.length, 1, 'cobertura com prolog deve ser aplicada');
});

test('executeRunOracle: chunk inicial em branco não sela o XML como console', async () => {
  const { mod } = makeOracleRunFake({
    buffer: [
      { id: 'result', text: '\n' },
      { id: 'result', text: JUNIT_XML },
    ],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        sourcePath: 'install',
        coverage: false,
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(run.passedList.length, 1, 'o XML não pode ser perdido por whitespace inicial');
});

test('executeRunOracle: cobertura não envia a_source_file_mappings (senão zera o relatório)', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML, COV_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.ok(captured.runSql, 'deveria capturar o SQL do ut_runner.run');
  assert.ok(
    !captured.runSql?.includes('a_source_file_mappings'),
    `não deveria enviar source file mappings: ${captured.runSql}`,
  );
  assert.ok(captured.runSql?.includes('a_coverage_schemes'), 'deveria enviar a_coverage_schemes');
});

test('executeRunOracle: erro do ut_runner.run propaga (fallback CLI no runner.ts)', async () => {
  const { mod } = makeOracleRunFake({ buffer: [], runThrows: true });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let err: Error | undefined;
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    ).catch((e: Error) => {
      err = e;
    });
  } finally {
    await closeOraclePool();
  }
  assert.ok(err, 'deveria propagar o erro');
  assert.match(String(err?.message), /ORA-04068/);
});

test('executeRunOracle: sem oracledb lanca erro orientando a instalar', async () => {
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  let err: Error | undefined;
  await executeRunOracle(
    {
      connection: 'u/p@//h:1521/s',
      pathArgs: ['pkg'],
      coverage: false,
      sourcePath: 'install',
      run,
      leafTests: [item],
      state: makeState(metaMap),
    },
    neverCancel as never,
    async () => undefined,
  ).catch((e: Error) => {
    err = e;
  });
  assert.ok(err);
  assert.match(String(err?.message), /oracledb/);
});

test('executeRunOracle: loader padrão com conexão inválida rejeita (loadOracledb real)', async () => {
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  await assert.rejects(() =>
    executeRunOracle(
      {
        connection: 'formato-invalido',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
    ),
  );
});

test('findInvalidUt3Objects: rows em formato objeto (OUT_FORMAT_OBJECT)', async () => {
  const conn = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/ALL_SYNONYMS/i.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      return { rows: [{ OBJECT_NAME: 'UT_RUNNER', OBJECT_TYPE: 'PACKAGE' }] };
    },
    close: async () => {},
  };
  const mod = {
    OUT_FORMAT_OBJECT: {},
    createPool: async () => ({ getConnection: async () => conn, close: async () => {} }),
    getConnection: async () => conn,
  };
  try {
    const r = await findInvalidUt3Objects(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    assert.strictEqual(r?.invalid[0].name, 'UT_RUNNER');
  } finally {
    await closeOraclePool();
  }
});

test('executeRunOracle: rows com TEXT null são ignorados no poll', async () => {
  let polled = 0;
  const conn1 = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/ALL_SYNONYMS/.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      if (/DELETE FROM/.test(sql)) return {};
      if (/ut_runner\.run/.test(sql)) {
        await new Promise((r) => setTimeout(r, 300));
        return {};
      }
      return {};
    },
    close: async () => {},
    break: async () => {},
  };
  const conn2 = {
    callTimeout: 0,
    execute: async (_sql: string, binds?: Record<string, unknown>) => {
      polled++;
      if (polled === 1) return { rows: [{ MESSAGE_ID: 1, TEXT: null }] };
      const last = Number(binds?.last ?? 0);
      return { rows: last < 2 ? [{ MESSAGE_ID: 2, TEXT: JUNIT_XML }] : [] };
    },
    close: async () => {},
    break: async () => {},
  };
  const mod = {
    OUT_FORMAT_OBJECT: {},
    createPool: async () => {
      let i = 0;
      return { getConnection: async () => (i++ === 0 ? conn1 : conn2), close: async () => {} };
    },
    getConnection: async () => conn1,
  };
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(run.passedList.length, 1);
});

test('findInvalidUt3Objects: objeto sem OBJECT_NAME usa vazio', async () => {
  const conn = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/ALL_SYNONYMS/i.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      return { rows: [{}] };
    },
    close: async () => {},
  };
  const mod = {
    OUT_FORMAT_OBJECT: {},
    createPool: async () => ({ getConnection: async () => conn, close: async () => {} }),
    getConnection: async () => conn,
  };
  try {
    const r = await findInvalidUt3Objects(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    assert.strictEqual(r?.invalid[0].name, '');
  } finally {
    await closeOraclePool();
  }
});

test('executeRunOracle: poll com erro em conn2 é ignorado', async () => {
  let polled = 0;
  const conn1 = {
    callTimeout: 0,
    execute: async (sql: string) => {
      if (/ALL_SYNONYMS/.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
      if (/DELETE FROM/.test(sql)) return {};
      if (/ut_runner\.run/.test(sql)) {
        await new Promise((r) => setTimeout(r, 300));
        return {};
      }
      return {};
    },
    close: async () => {},
    break: async () => {},
  };
  const conn2 = {
    callTimeout: 0,
    execute: async (_sql: string, binds?: Record<string, unknown>) => {
      polled++;
      if (polled === 1) throw new Error('poll temporario');
      const last = Number(binds?.last ?? 0);
      return { rows: last < 1 ? [{ MESSAGE_ID: 1, TEXT: JUNIT_XML }] : [] };
    },
    close: async () => {},
    break: async () => {},
  };
  const mod = {
    OUT_FORMAT_OBJECT: {},
    createPool: async () => {
      let i = 0;
      return { getConnection: async () => (i++ === 0 ? conn1 : conn2), close: async () => {} };
    },
    getConnection: async () => conn1,
  };
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.strictEqual(run.passedList.length, 1);
});

// ── getOracleInfo ────────────────────────────────────────────────────

function infoConn(handler: (sql: string) => unknown) {
  return { execute: async (sql: string) => handler(sql) } as never;
}

test('getOracleInfo: retorna versões das duas queries (linhas array)', async () => {
  const conn = infoConn((sql) =>
    sql.includes('ut_runner.version') ? { rows: [['3.1.10']] } : { rows: [['19.0.0.0.0']] },
  );
  assert.deepStrictEqual(await getOracleInfo(conn), {
    utVersion: '3.1.10',
    dbVersion: '19.0.0.0.0',
  });
});

test('getOracleInfo: lê primeira coluna de linhas objeto', async () => {
  const conn = infoConn((sql) =>
    sql.includes('ut_runner.version')
      ? { rows: [{ VERSION: '3.1.10' }] }
      : { rows: [{ VERSION: '19.0.0.0.0' }] },
  );
  assert.deepStrictEqual(await getOracleInfo(conn), {
    utVersion: '3.1.10',
    dbVersion: '19.0.0.0.0',
  });
});

test('getOracleInfo: falha na primeira query zera só utVersion', async () => {
  const conn = infoConn((sql) => {
    if (sql.includes('ut_runner.version')) throw new Error('ORA-00904');
    return { rows: [['19.0.0.0.0']] };
  });
  assert.deepStrictEqual(await getOracleInfo(conn), { utVersion: null, dbVersion: '19.0.0.0.0' });
});

test('getOracleInfo: falha na segunda query zera só dbVersion', async () => {
  const conn = infoConn((sql) => {
    if (sql.includes('product_component_version')) throw new Error('ORA-00942');
    return { rows: [['3.1.10']] };
  });
  assert.deepStrictEqual(await getOracleInfo(conn), { utVersion: '3.1.10', dbVersion: null });
});

test('getOracleInfo: sem linhas retorna nulos', async () => {
  const conn = infoConn(() => ({ rows: [] }));
  assert.deepStrictEqual(await getOracleInfo(conn), { utVersion: null, dbVersion: null });
});

test('getOracleInfo: qualifica ut_runner.version com o schema descoberto', async () => {
  let versionSql = '';
  const conn = infoConn((sql) => {
    if (/all_synonyms|union all/i.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
    if (sql.includes('ut_runner.version')) {
      versionSql = sql;
      return { rows: [['3.1.10']] };
    }
    return { rows: [['19.0.0.0.0']] };
  });
  assert.deepStrictEqual(await getOracleInfo(conn), {
    utVersion: '3.1.10',
    dbVersion: '19.0.0.0.0',
  });
  assert.match(versionSql, /SELECT UT3\.ut_runner\.version\(\) FROM dual/);
});

// ── listReportersOracle / checkReporterExists ────────────────────────

test('listReportersOracle: mapeia linhas em nomes', async () => {
  const conn = infoConn(() => ({ rows: [['UT_FOO_REPORTER'], ['UT_BAR_REPORTER']] }));
  assert.deepStrictEqual(await listReportersOracle(conn), ['UT_FOO_REPORTER', 'UT_BAR_REPORTER']);
});

test('listReportersOracle: rows ausente e valores nulos usam fallback', async () => {
  assert.deepStrictEqual(await listReportersOracle(infoConn(() => ({}))), []);
  const conn = infoConn(() => ({ rows: [[null], [{}], ['UT_X_REPORTER']] }));
  const names = await listReportersOracle(conn);
  assert.strictEqual(names.length, 3);
  assert.strictEqual(names[2], 'UT_X_REPORTER');
});

test('listReportersOracle: erro retorna array vazio', async () => {
  const conn = infoConn(() => {
    throw new Error('ORA-00942');
  });
  assert.deepStrictEqual(await listReportersOracle(conn), []);
});

test('listReportersOracle: cache por connection evita query repetida', async () => {
  clearOracleMetadataCache();
  let reporterQueries = 0;
  const conn = infoConn((sql) => {
    if (/get_reporters_list/.test(sql)) {
      reporterQueries += 1;
      return { rows: [['UT3.UT_DOCUMENTATION_REPORTER']] };
    }
    if (/all_synonyms|union all/i.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
    return { rows: [] };
  });
  try {
    const first = await listReportersOracle(conn, 'conn-1');
    const second = await listReportersOracle(conn, 'conn-1');
    assert.deepStrictEqual(second, first);
    assert.strictEqual(reporterQueries, 1);
  } finally {
    clearOracleMetadataCache();
  }
});

test('listReportersOracle: qualifica get_reporters_list com o schema do utPLSQL', async () => {
  clearOracleMetadataCache();
  let reporterSql = '';
  const conn = infoConn((sql) => {
    if (/get_reporters_list/.test(sql)) {
      reporterSql = sql;
      return { rows: [['UT3.UT_JUNIT_REPORTER']] };
    }
    if (/all_synonyms|union all/i.test(sql)) return { rows: [{ TABLE_OWNER: 'UT3' }] };
    return { rows: [] };
  });
  try {
    assert.deepStrictEqual(await listReportersOracle(conn, 'conn-qualified'), [
      'UT_JUNIT_REPORTER',
    ]);
    assert.match(reporterSql, /FROM TABLE\(UT3\.ut_runner\.get_reporters_list\(\)\)/);
  } finally {
    clearOracleMetadataCache();
  }
});

test('checkReporterExists: compara sem case', async () => {
  const conn = infoConn(() => ({ rows: [['ut_junit_reporter']] }));
  assert.strictEqual(await checkReporterExists(conn, 'UT_JUNIT_REPORTER'), true);
  assert.strictEqual(await checkReporterExists(conn, 'UT_XYZ'), false);
});

test('listReportersOracle: remove o prefixo de schema do nome', async () => {
  const conn = infoConn(() => ({
    rows: [['UT3.UT_COVERAGE_COBERTURA_REPORTER'], ['UT3.UT_JUNIT_REPORTER']],
  }));
  assert.deepStrictEqual(await listReportersOracle(conn), [
    'UT_COVERAGE_COBERTURA_REPORTER',
    'UT_JUNIT_REPORTER',
  ]);
});

test('checkReporterExists: aceita nome qualificado e não qualificado', async () => {
  const conn = infoConn(() => ({ rows: [['UT3.UT_COVERAGE_COBERTURA_REPORTER']] }));
  assert.strictEqual(await checkReporterExists(conn, 'UT_COVERAGE_COBERTURA_REPORTER'), true);
  assert.strictEqual(await checkReporterExists(conn, 'UT3.UT_COVERAGE_COBERTURA_REPORTER'), true);
  assert.strictEqual(await checkReporterExists(conn, 'UT_DOCUMENTATION_REPORTER'), false);
});

// ── checkCompilationErrors ───────────────────────────────────────────

test('checkCompilationErrors: mapeia linhas array', async () => {
  const conn = infoConn(() => ({
    rows: [['UT_PKG', 'PACKAGE BODY', 10, 5, 'PLS-00103']],
  }));
  assert.deepStrictEqual(await checkCompilationErrors(conn, 'APP'), [
    { name: 'UT_PKG', type: 'PACKAGE BODY', line: 10, position: 5, text: 'PLS-00103' },
  ]);
});

test('checkCompilationErrors: mapeia linhas objeto', async () => {
  const conn = infoConn(() => ({
    rows: [{ NAME: 'UT_FN', TYPE: 'FUNCTION', LINE: 3, POSITION: 1, TEXT: 'PLS-00201' }],
  }));
  assert.deepStrictEqual(await checkCompilationErrors(conn, 'APP'), [
    { name: 'UT_FN', type: 'FUNCTION', line: 3, position: 1, text: 'PLS-00201' },
  ]);
});

test('checkCompilationErrors: envia o schema como bind', async () => {
  let seenBinds: unknown;
  const conn = {
    execute: async (_sql: string, binds?: Record<string, unknown>) => {
      seenBinds = binds;
      return { rows: [] };
    },
  } as never;
  await checkCompilationErrors(conn, 'APP');
  assert.deepStrictEqual(seenBinds, { schema: 'APP' });
});

test('checkCompilationErrors: erro retorna array vazio', async () => {
  const conn = infoConn(() => {
    throw new Error('ORA-00942');
  });
  assert.deepStrictEqual(await checkCompilationErrors(conn, 'APP'), []);
});

test('withOracleConnection: executa fn e fecha a conexão', async () => {
  await closeOraclePool();
  let closed = 0;
  const conn = {
    fromPool: false,
    close: async () => {
      closed++;
    },
  };
  const mod = {
    createPool: async () => {
      throw new Error('sem pool');
    },
    getConnection: async () => conn,
  };
  try {
    const result = await withOracleConnection(
      mod as never,
      'u/p@//h:1521/s',
      POOL_CFG,
      async (c: unknown) => {
        assert.strictEqual(c, conn);
        return 42;
      },
    );
    assert.strictEqual(result, 42);
    assert.strictEqual(closed, 1);
  } finally {
    await closeOraclePool();
  }
});

test('withOracleConnection: conexão indisponível retorna undefined', async () => {
  await closeOraclePool();
  const mod = {
    createPool: async () => {
      throw new Error('sem pool');
    },
    getConnection: async () => {
      throw new Error('db down');
    },
  };
  try {
    const result = await withOracleConnection(
      mod as never,
      'u/p@//h:1521/s',
      POOL_CFG,
      async () => 1,
    );
    assert.strictEqual(result, undefined);
  } finally {
    await closeOraclePool();
  }
});

test('ensurePool: recria quando as settings de pool mudam', async () => {
  await closeOraclePool();
  const { mod, pools } = makeFakeOracledb();
  try {
    await ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    await ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    assert.strictEqual(pools.length, 1, 'mesma key reutiliza o pool');

    await ensurePool(mod as never, 'u/p@//h:1521/s', {
      ...POOL_CFG,
      oraclePoolMax: 99,
    } as UtConfig);
    assert.strictEqual(pools.length, 2, 'settings diferentes recriam o pool');
  } finally {
    await closeOraclePool();
  }
});

test('invalidatePool: força recriação no próximo ensurePool', async () => {
  await closeOraclePool();
  const { mod, pools } = makeFakeOracledb();
  try {
    await ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    invalidatePool();
    await ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    assert.strictEqual(pools.length, 2);
  } finally {
    await closeOraclePool();
  }
});

test('discardOraclePool: descarta o pool e o próximo ensurePool cria outro (PRD-150)', async () => {
  await closeOraclePool();
  const { mod, pools } = makeFakeOracledb();
  try {
    discardOraclePool(); // sem pool: early return
    await ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    discardOraclePool();
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.strictEqual(pools[0].closed, true, 'o pool descartado deve ser fechado');
    await ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    assert.strictEqual(pools.length, 2, 'o próximo run deve criar um pool novo');
  } finally {
    await closeOraclePool();
  }
});

test('discardOraclePool: fecha em background e engole erro do close (PRD-150)', async () => {
  await closeOraclePool();
  let closeCalls = 0;
  const pool = {
    getConnection: async () => ({ callTimeout: 0 }),
    close: async () => {
      closeCalls += 1;
      throw new Error('close falhou');
    },
  };
  const mod = {
    OUT_FORMAT_OBJECT: {},
    outFormat: undefined as unknown,
    createPool: async () => pool,
    getConnection: async () => ({ fromPool: false }),
  };
  try {
    await ensurePool(mod as never, 'u/p@//h:1521/s', POOL_CFG);
    discardOraclePool();
    await new Promise((resolve) => setTimeout(resolve, 0));
    assert.strictEqual(closeCalls, 1);
    discardOraclePool();
    assert.doesNotThrow(() => discardOraclePool());
  } finally {
    await closeOraclePool();
  }
});

// ── rebuildAnnotationCache (PRD-77) ──────────────────────────────────

test('rebuildAnnotationCache: chama ut_runner.rebuild_annotation_cache com o owner', async () => {
  const captured: { sql?: string; binds?: unknown } = {};
  const conn = {
    callTimeout: 0,
    execute: async (sql: string, binds?: unknown) => {
      captured.sql = sql;
      captured.binds = binds;
      return {};
    },
    close: async () => {},
  };
  const mod = {
    BIND_IN: 'in',
    STRING: 'STRING',
    createPool: async () => ({
      getConnection: async () => conn,
      close: async () => {},
    }),
    getConnection: async () => {
      throw new Error('raw indisponivel');
    },
  };
  try {
    await rebuildAnnotationCache(mod as never, 'ut3/senha@//h:1521/s', POOL_CFG);
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.sql ?? '', /ut_runner\.rebuild_annotation_cache/);
  assert.deepStrictEqual(captured.binds, {
    owner: { dir: 'in', type: 'STRING', val: 'UT3' },
  });
});

test('rebuildAnnotationCache: falha de conexão lança erro', async () => {
  const mod = {
    BIND_IN: 'in',
    STRING: 'STRING',
    createPool: async () => {
      throw new Error('db down');
    },
    getConnection: async () => {
      throw new Error('raw indisponivel');
    },
  };
  let err: Error | undefined;
  try {
    await rebuildAnnotationCache(mod as never, 'ut3/senha@//h:1521/s', POOL_CFG);
  } catch (e) {
    err = e as Error;
  } finally {
    await closeOraclePool();
  }
  assert.ok(err, 'deveria lançar quando não há conexão');
});

test('rebuildAnnotationCache: erro na execução propaga', async () => {
  const conn = {
    callTimeout: 0,
    execute: async () => {
      throw new Error('ORA-06550: PLS-00201: identifier must be declared');
    },
    close: async () => {},
  };
  const mod = {
    BIND_IN: 'in',
    STRING: 'STRING',
    createPool: async () => ({ getConnection: async () => conn, close: async () => {} }),
    getConnection: async () => {
      throw new Error('raw indisponivel');
    },
  };
  let err: Error | undefined;
  try {
    await rebuildAnnotationCache(mod as never, 'ut3/senha@//h:1521/s', POOL_CFG);
  } catch (e) {
    err = e as Error;
  } finally {
    await closeOraclePool();
  }
  assert.match(String(err?.message), /ORA-06550/);
});

test('executeRunOracle: tags + randomOrder + cobertura combinados enviam todos os binds', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML, COV_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        tags: 'fast',
        randomOrder: true,
        randomOrderSeed: 7,
        coverageOwner: 'app',
        coverageExcludeObjectExpr: '^UT_',
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  const sql = captured.runSql ?? '';
  assert.match(sql, /a_paths => :paths/);
  assert.match(sql, /a_tags => :tags/);
  assert.match(sql, /a_random_test_order => :randomOrder/);
  assert.match(sql, /a_random_test_order_seed => :randomSeed/);
  assert.match(sql, /a_coverage_schemes => :schemes/);
  assert.match(sql, /a_exclude_object_expr => :excludeObjectExpr/);
  assert.deepStrictEqual(Object.keys(captured.runBinds ?? {}).sort(), [
    'excludeObjectExpr',
    'paths',
    'randomOrder',
    'randomSeed',
    'schemes',
    'tags',
  ]);
});

test('executeRunOracle: cobertura sem escopo configurado não adiciona parâmetros extras', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML, COV_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  const sql = captured.runSql ?? '';
  assert.ok(!sql.includes('a_include_objects'));
  assert.ok(!sql.includes('a_exclude_objects'));
  assert.ok(!sql.includes('a_include_schema_expr'));
  assert.ok(!sql.includes('a_exclude_object_expr'));
  assert.strictEqual(captured.runBinds?.includeObjects, undefined);
});

test('ensurePool: erro do cliente thick apenas loga e segue criando o pool', async () => {
  resetOracleClientStateForTests();
  const { mod, created } = makeFakeOracledb();
  const cfg = {
    ...POOL_CFG,
    oracleClientMode: 'thick',
    oracleClientLibDir: '',
  } as unknown as UtConfig;
  try {
    await ensurePool(mod as never, 'u/p@//h:1521/s', cfg);
    assert.strictEqual(created.length, 1);
  } finally {
    await closeOraclePool();
    resetOracleClientStateForTests();
  }
});

test('executeRunOracle: cobertura sem reporter de cobertura desliga a cobertura', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  const sql = captured.runSql ?? '';
  assert.ok(!sql.includes('ut_coverage_cobertura_reporter()'));
  assert.ok(!sql.includes('a_coverage_schemes => :schemes'));
  assert.match(run.output.join('\n'), /UT_COVERAGE_COBERTURA_REPORTER/);
});

test('executeRunOracle: reporter volátil da sessão é incluído e consumido', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_SESSION_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  const state = makeState(metaMap);
  let consumed = false;
  state.consumeExtraReporter = () => {
    if (consumed) return undefined;
    consumed = true;
    return 'ut_session_reporter';
  };
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state,
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /ut_session_reporter\(\)/);
  assert.match(run.output.join('\n'), /ut_session_reporter/);
});

test('executeRunOracle: reporter adicional com nome inválido é ignorado', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        additionalReporters: ['reporter; DROP TABLE x'],
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.ok(!(captured.runSql ?? '').includes('DROP TABLE'));
});

test('executeRunOracle: reporter padrão repetido em additionalReporters não duplica', async () => {
  const { mod, captured } = makeOracleRunFake({ buffer: [JUNIT_XML] });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        additionalReporters: ['ut_documentation_reporter()'],
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  const matches = (captured.runSql ?? '').match(/ut_documentation_reporter\(\)/g) ?? [];
  assert.strictEqual(matches.length, 1);
});

test('executeRunOracle: includeObjectExpr/excludeSchemaExpr viram binds STRING', async () => {
  const { mod, captured } = makeOracleRunFake({
    buffer: [JUNIT_XML, COV_XML],
    reporters: ['UT_DOCUMENTATION_REPORTER', 'UT_COVERAGE_COBERTURA_REPORTER'],
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  try {
    await executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: true,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        coverageIncludeObjectExpr: '^PKG$',
        coverageExcludeSchemaExpr: '^UT3$',
      },
      neverCancel as never,
      async () => mod as never,
    );
  } finally {
    await closeOraclePool();
  }
  assert.match(captured.runSql ?? '', /a_include_object_expr => :includeObjectExpr/);
  assert.match(captured.runSql ?? '', /a_exclude_schema_expr => :excludeSchemaExpr/);
  assert.deepStrictEqual(captured.runBinds?.includeObjectExpr, {
    dir: 'in',
    type: 'STRING',
    val: '^PKG$',
  });
  assert.deepStrictEqual(captured.runBinds?.excludeSchemaExpr, {
    dir: 'in',
    type: 'STRING',
    val: '^UT3$',
  });
});

test('executeRunOracle: falha ao habilitar DBMS_OUTPUT não interrompe o run', async () => {
  const { mod } = makeOracleRunFake({
    buffer: [JUNIT_XML],
    enableDbmsOutputThrows: true,
  });
  const run = makeRun();
  const { item, metaMap } = makeLeaf();
  await assert.doesNotReject(() =>
    executeRunOracle(
      {
        connection: 'u/p@//h:1521/s',
        pathArgs: ['pkg'],
        coverage: false,
        sourcePath: 'install',
        run,
        leafTests: [item],
        state: makeState(metaMap),
        dbmsOutput: true,
      },
      neverCancel as never,
      async () => mod as never,
    ),
  );
  await closeOraclePool();
  assert.strictEqual(run.passedList.length, 1);
});

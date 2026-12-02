import './setup.js';
import assert from 'node:assert';
import { test } from 'node:test';
import { formatLogLine, isTraceEnabled, logger, setLogSink, setTraceEnabled } from '../../logger';

function capture(fn: () => void): string[] {
  const original = console.debug;
  const calls: string[] = [];
  console.debug = (...args: unknown[]) => {
    calls.push(args.map(String).join(' '));
  };
  try {
    fn();
  } finally {
    console.debug = original;
  }
  return calls;
}

test('logger.debug: silencioso sem UTPLSQL_DEBUG', () => {
  delete process.env.UTPLSQL_DEBUG;
  const calls = capture(() => logger.debug('msg', { a: 1 }));
  assert.strictEqual(calls.length, 0);
});

test('logger.debug: emite com UTPLSQL_DEBUG=1', () => {
  process.env.UTPLSQL_DEBUG = '1';
  try {
    const calls = capture(() => logger.debug('msg', { a: 1 }));
    assert.strictEqual(calls.length, 1);
    assert.match(calls[0], /\[utplsql\]/);
    assert.match(calls[0], /msg/);
  } finally {
    delete process.env.UTPLSQL_DEBUG;
  }
});

test('logger.debug: nunca lanca', () => {
  process.env.UTPLSQL_DEBUG = '1';
  try {
    assert.doesNotThrow(() => logger.debug('x'));
  } finally {
    delete process.env.UTPLSQL_DEBUG;
  }
});

test('logger: sink recebe n├¡vel e contexto (LogOutputChannel)', () => {
  const seen: Array<[string, string]> = [];
  setLogSink((level, msg, ctx) => seen.push([level, formatLogLine(msg, ctx)]));
  const originalWarn = console.warn;
  const originalError = console.error;
  console.warn = () => {};
  console.error = () => {};
  try {
    logger.info('oi', { a: 1 });
    logger.warn('cuidado');
    logger.error('erro', { b: 2 });
    logger.debug('dbg', { c: 3 }); // vai ao sink mesmo sem UTPLSQL_DEBUG (n├¡vel do canal filtra)
  } finally {
    console.warn = originalWarn;
    console.error = originalError;
    setLogSink(undefined);
  }
  assert.deepStrictEqual(
    seen.map((s) => s[0]),
    ['info', 'warn', 'error', 'debug'],
  );
  assert.match(seen[0][1], /"a":1/);
  assert.strictEqual(seen[1][1], 'cuidado');
  assert.match(seen[3][1], /"c":3/);
});

test('logger: sink defeituoso nunca lan├ºa', () => {
  setLogSink(() => {
    throw new Error('boom');
  });
  try {
    assert.doesNotThrow(() => logger.info('x'));
  } finally {
    setLogSink(undefined);
  }
});

test('logger.trace: desligado por padr├úo e ligado por setTraceEnabled (PRD-102)', () => {
  const seen: string[] = [];
  setLogSink((level, msg) => seen.push(`${level}:${msg}`));
  setTraceEnabled(false);
  try {
    logger.trace('sql', { ids: ['a'] });
    assert.deepStrictEqual(seen, []);
    assert.strictEqual(isTraceEnabled(), false);

    setTraceEnabled(true);
    logger.trace('sql', { ids: ['a'] });
    assert.deepStrictEqual(seen, ['trace:sql']);
    assert.strictEqual(isTraceEnabled(), true);
  } finally {
    setTraceEnabled(false);
    setLogSink(undefined);
  }
});

test('logger.trace/error: sem contexto n├úo lan├ºam', () => {
  setTraceEnabled(true);
  const origWarn = console.warn;
  const origError = console.error;
  console.warn = () => {};
  console.error = () => {};
  try {
    assert.doesNotThrow(() => logger.trace('sem ctx'));
    assert.doesNotThrow(() => logger.error('sem ctx'));
  } finally {
    console.warn = origWarn;
    console.error = origError;
    setTraceEnabled(false);
  }
});

test('logger: formatLogLine trata contexto circular sem lan├ºar', () => {
  const circular: Record<string, unknown> = {};
  circular.self = circular;
  assert.strictEqual(formatLogLine('msg', circular), 'msg {"self":"[Circular]"}');
  assert.strictEqual(formatLogLine('msg'), 'msg');
  assert.strictEqual(formatLogLine('msg', {}), 'msg');
  assert.match(formatLogLine('msg', { a: 1 }), /"a":1/);
});

test('logger: redige senha, token e connection no contexto', () => {
  const line = formatLogLine('conn', {
    connection: 'scott/tiger@localhost:1521/XE',
    password: 'S3CR3T-DO-NOT-LOG',
    nested: { token: 'tok-123', user: 'scott' },
    items: [{ secret: 'shh' }],
  });
  assert.ok(!line.includes('tiger'));
  assert.ok(!line.includes('S3CR3T-DO-NOT-LOG'));
  assert.ok(!line.includes('tok-123'));
  assert.ok(!line.includes('shh'));
  assert.match(line, /"connection":"scott@localhost:1521\/XE"/);
  assert.match(line, /"password":"\[REDACTED\]"/);
  assert.match(line, /"user":"scott"/);
});

test('logger: console nunca recebe o contexto (CodeQL #5)', () => {
  process.env.UTPLSQL_DEBUG = '1';
  try {
    const calls = capture(() => logger.debug('msg', { password: 'S3CR3T-DO-NOT-LOG' }));
    assert.strictEqual(calls.length, 1);
    assert.ok(!calls[0].includes('S3CR3T-DO-NOT-LOG'));
    assert.ok(!calls[0].includes('password'));
  } finally {
    delete process.env.UTPLSQL_DEBUG;
  }
});

test('logger: cobre null, Error, profundidade e BigInt', () => {
  const line = formatLogLine('ctx', {
    nil: null,
    missing: undefined,
    flag: true,
    err: new Error('boom'),
  });
  assert.match(line, /"nil":null/);
  assert.match(line, /"flag":true/);
  assert.match(line, /"err":\{"name":"Error","message":"boom"\}/);

  const deep: Record<string, unknown> = {};
  let cur = deep;
  for (let i = 0; i < 6; i++) {
    const next: Record<string, unknown> = {};
    cur.next = next;
    cur = next;
  }
  assert.match(formatLogLine('deep', deep), /\[Truncated\]/);

  // BigInt n├úo ├® serializ├ível: o fallback de formatLogLine devolve s├│ a mensagem.
  assert.strictEqual(formatLogLine('big', { big: 1n }), 'big');
});

test('logger.trace: console com UTPLSQL_DEBUG=1 n├úo recebe o contexto', () => {
  process.env.UTPLSQL_DEBUG = '1';
  setTraceEnabled(true);
  try {
    const calls = capture(() => logger.trace('trace', { secret: 'S3CR3T-DO-NOT-LOG' }));
    assert.strictEqual(calls.length, 1);
    assert.ok(!calls[0].includes('S3CR3T-DO-NOT-LOG'));
  } finally {
    delete process.env.UTPLSQL_DEBUG;
    setTraceEnabled(false);
  }
});
test('logger: sink recebe contexto j├í redigido', () => {
  const seen: Array<Record<string, unknown> | undefined> = [];
  setLogSink((_level, _msg, ctx) => seen.push(ctx));
  try {
    logger.info('x', {
      password: 'S3CR3T-DO-NOT-LOG',
      connection: 'scott/tiger@host:1521/XE',
      user: 'scott',
    });
  } finally {
    setLogSink(undefined);
  }
  const ctx = seen[0];
  assert.strictEqual(ctx?.password, '[REDACTED]');
  assert.strictEqual(ctx?.connection, 'scott@host:1521/XE');
  assert.strictEqual(ctx?.user, 'scott');
  assert.ok(!JSON.stringify(ctx).includes('S3CR3T-DO-NOT-LOG'));
  assert.ok(!JSON.stringify(ctx).includes('tiger'));
});

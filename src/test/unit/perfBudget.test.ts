import './setup.js';
import assert from 'node:assert';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { test } from 'node:test';

const { baselineFromSummary, checkBudget, parseArgs, parseJsonl, run, summarize } =
  require('../../../scripts/perf-budget.cjs') as {
    baselineFromSummary: (
      summary: Record<string, { unit: string; max: number }>,
      tolerance?: number,
    ) => {
      tolerance: number;
      perSuiteMs: Record<string, number>;
      perTestMs: Record<string, number>;
    };
    checkBudget: (
      summary: Record<string, { unit: string; max: number }>,
      baseline: {
        tolerance: number;
        perSuiteMs?: Record<string, number>;
        perTestMs?: Record<string, number>;
      },
    ) => { rows: { phase: string; ok: boolean }[]; failures: string[] };
    parseArgs: (argv: string[]) => {
      mode: string;
      report: string;
      baseline: string;
      packages: number;
      tests: number;
    };
    parseJsonl: (text: string) => { phase: string; ms: number }[];
    run: (argv: string[]) => {
      summary: Record<string, { max: number }>;
      result: { failures: string[] };
    };
    summarize: (
      samples: { phase: string; ms: number; meta?: Record<string, unknown> }[],
      counts?: { suites?: number; tests?: number },
    ) => Record<string, { unit: string; samples: number; max: number; p50: number; p95: number }>;
  };

test('perf-budget: parseJsonl ignora vazias e rejeita amostra inválida', () => {
  const samples = parseJsonl(
    '{"phase":"run","ms":10}\n\n{"phase":"poll","ms":2,"meta":{"tests":5}}\n',
  );
  assert.deepStrictEqual(
    samples.map((sample) => sample.phase),
    ['run', 'poll'],
  );
  assert.throws(() => parseJsonl('{"phase":"run"}\n'), /amostra inválida/);
  assert.throws(() => parseJsonl('não-json\n'), /JSONL inválida/);
});

test('perf-budget: summarize normaliza por suite/teste e usa meta', () => {
  const summary = summarize(
    [
      { phase: 'discovery', ms: 50, meta: { suites: 5 } },
      { phase: 'buildTree', ms: 20, meta: { tests: 10 } },
      { phase: 'run', ms: 100 },
      { phase: 'poll', ms: 10 },
      { phase: 'parseXml', ms: 5 },
    ],
    { suites: 2, tests: 4 },
  );
  assert.strictEqual(summary.discovery.unit, 'suite');
  assert.strictEqual(summary.discovery.max, 10);
  assert.strictEqual(summary.buildTree.max, 2);
  assert.strictEqual(summary.run.max, 25);
  assert.strictEqual(summary.poll.max, 2.5);
  assert.strictEqual(summary.parseXml.max, 1.25);
});

test('perf-budget: checkBudget respeita tolerância e reporta a fase', () => {
  const summary = {
    discovery: { unit: 'suite', max: 12 },
    run: { unit: 'test', max: 30 },
  };
  const ok = checkBudget(summary, {
    tolerance: 2,
    perSuiteMs: { discovery: 10 },
    perTestMs: { run: 20 },
  });
  assert.deepStrictEqual(ok.failures, []);
  assert.ok(ok.rows.every((row) => row.ok));

  const bad = checkBudget(summary, {
    tolerance: 1,
    perSuiteMs: { discovery: 10 },
    perTestMs: { run: 20 },
  });
  assert.strictEqual(bad.failures.length, 2);
  assert.match(bad.failures.join('\n'), /discovery/);
  assert.match(bad.failures.join('\n'), /run/);
});

test('perf-budget: baselineFromSummary separa suite e teste', () => {
  const baseline = baselineFromSummary({
    discovery: { unit: 'suite', max: 10 },
    run: { unit: 'test', max: 2.5 },
  });
  assert.strictEqual(baseline.tolerance, 3);
  assert.deepStrictEqual(baseline.perSuiteMs, { discovery: 10 });
  assert.deepStrictEqual(baseline.perTestMs, { run: 2.5 });
});

test('perf-budget: --write grava baseline e --check compara o relatório', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'perf-budget-'));
  try {
    const report = path.join(dir, 'perf.jsonl');
    const baseline = path.join(dir, 'baseline.json');
    fs.writeFileSync(
      report,
      [
        '{"phase":"discovery","ms":10,"meta":{"suites":2}}',
        '{"phase":"run","ms":30,"meta":{"tests":3}}',
        '{"phase":"poll","ms":3,"meta":{"tests":3}}',
        '{"phase":"parseXml","ms":1,"meta":{"tests":3}}',
        '',
      ].join('\n'),
    );
    const written = run(['--write', '--report', report, '--baseline', baseline]);
    assert.strictEqual(written.result.failures.length, 0);
    assert.ok(fs.existsSync(baseline));

    const checked = run(['--check', '--report', report, '--baseline', baseline]);
    assert.deepStrictEqual(checked.result.failures, []);
    assert.strictEqual(checked.summary.run.max, 10);

    fs.writeFileSync(report, '{"phase":"run","ms":1000,"meta":{"tests":3}}\n');
    const failed = run(['--check', '--report', report, '--baseline', baseline]);
    assert.strictEqual(failed.result.failures.length, 1);
    assert.match(failed.result.failures[0], /run/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('perf-budget: parseArgs aceita flags e rejeita desconhecida', () => {
  const options = parseArgs([
    '--check',
    '--report',
    'a.jsonl',
    '--baseline',
    'b.json',
    '--packages',
    '4',
    '--tests',
    '2',
  ]);
  assert.strictEqual(options.mode, 'check');
  assert.ok(options.report.endsWith('a.jsonl'));
  assert.ok(options.baseline.endsWith('b.json'));
  assert.strictEqual(options.packages, 4);
  assert.strictEqual(options.tests, 2);
  assert.throws(() => parseArgs(['--nope']), /argumento desconhecido/);
  assert.strictEqual(parseArgs(['--packages', '-2']).packages, 0);
  assert.strictEqual(parseArgs(['--tests', 'x']).tests, 15);
});

test('perf-budget: run falha sem amostras ou baseline e ignora fase sem budget', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'perf-budget-empty-'));
  try {
    const report = path.join(dir, 'empty.jsonl');
    const baseline = path.join(dir, 'baseline.json');
    assert.throws(
      () => run(['--check', '--report', report, '--baseline', baseline]),
      /sem amostras/,
    );
    fs.writeFileSync(report, '{"phase":"run","ms":10}\n');
    assert.throws(
      () => run(['--check', '--report', report, '--baseline', baseline]),
      /baseline ausente/,
    );
    fs.writeFileSync(baseline, '{"tolerance":3,"perTestMs":{}}');
    assert.deepStrictEqual(
      run(['--check', '--report', report, '--baseline', baseline]).result.failures,
      [],
    );
    assert.deepStrictEqual(summarize([]), {});
    assert.deepStrictEqual(checkBudget(summarize([]), { tolerance: 1 }).rows, []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

#!/usr/bin/env node
// Compara o relatório JSONL do harness de performance (PRD-149 RF1) com o
// orçamento versionado. PURO em relação ao vscode.
//
// Uso:
//   node scripts/perf-budget.cjs --check [--report file] [--baseline file]
//   node scripts/perf-budget.cjs --write [--report file] [--baseline file]
//
// O relatório tem uma linha por fase (`discovery`, `buildTree`, `run`, `poll`,
// `parseXml`). O custo é normalizado por suite (discovery) ou por teste; o
// `max` de cada fase é comparado com `budget * tolerance`.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const REPO = path.resolve(__dirname, '..');
const DEFAULT_REPORT = path.join(REPO, 'test-results', 'perf-report.jsonl');
const DEFAULT_BASELINE = path.join(REPO, 'src', 'test', 'perf', 'perf-baseline.json');
const PHASES = ['discovery', 'buildTree', 'run', 'poll', 'parseXml'];

function percentile(values, p) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[index];
}

function parseJsonl(text) {
  const samples = [];
  for (const line of String(text).split(/\r?\n/)) {
    if (!line.trim()) continue;
    let parsed;
    try {
      parsed = JSON.parse(line);
    } catch {
      throw new Error(`linha JSONL inválida: ${line.slice(0, 120)}`);
    }
    if (!parsed || typeof parsed.phase !== 'string' || !Number.isFinite(parsed.ms)) {
      throw new Error(`amostra inválida: ${line.slice(0, 120)}`);
    }
    samples.push(parsed);
  }
  return samples;
}

function readSamples(file = DEFAULT_REPORT) {
  if (!fs.existsSync(file)) return [];
  return parseJsonl(fs.readFileSync(file, 'utf8'));
}

/**
 * Normaliza as amostras por suite (discovery) ou por teste. Usa o `meta` da
 * amostra quando presente (contagens reais) e cai para `counts` nas fases
 * emitidas pelo `executeRunOracle`.
 */
function summarize(samples, counts = {}) {
  const fallbackSuites = Math.max(1, Number(counts.suites) || 1);
  const fallbackTests = Math.max(1, Number(counts.tests) || 1);
  const result = {};
  for (const phase of PHASES) {
    const rows = (samples ?? []).filter(
      (sample) => sample?.phase === phase && Number.isFinite(sample.ms),
    );
    if (!rows.length) continue;
    const unit = phase === 'discovery' ? 'suite' : 'test';
    const values = rows.map((sample) => {
      const meta = sample.meta ?? {};
      const divisor =
        phase === 'discovery'
          ? Math.max(1, Number(meta.suites) || fallbackSuites)
          : Math.max(1, Number(meta.tests) || fallbackTests);
      return sample.ms / divisor;
    });
    result[phase] = {
      unit,
      samples: rows.length,
      max: Math.max(...values),
      p50: percentile(values, 50),
      p95: percentile(values, 95),
    };
  }
  return result;
}

function budgetFor(baseline, phase) {
  const value = baseline?.perSuiteMs?.[phase] ?? baseline?.perTestMs?.[phase];
  return Number.isFinite(value) && value >= 0 ? value : undefined;
}

/** Compara o resumo com o baseline. Devolve linhas e falhas legíveis. */
function checkBudget(summary, baseline) {
  const tolerance =
    Number.isFinite(baseline?.tolerance) && baseline.tolerance > 0 ? baseline.tolerance : 1;
  const rows = [];
  const failures = [];
  for (const phase of PHASES) {
    const measured = summary?.[phase];
    const budget = budgetFor(baseline, phase);
    if (!measured || budget === undefined) continue;
    const limit = budget * tolerance;
    const ok = measured.max <= limit;
    rows.push({ phase, unit: measured.unit, measured: measured.max, budget, limit, ok });
    if (!ok) {
      failures.push(
        `${phase}: ${measured.max.toFixed(3)} ms/${measured.unit} > ${limit.toFixed(3)} ` +
          `(budget ${budget} ms/${measured.unit} x ${tolerance})`,
      );
    }
  }
  return { tolerance, rows, failures };
}

function baselineFromSummary(summary, tolerance = 3) {
  const perSuiteMs = {};
  const perTestMs = {};
  for (const phase of PHASES) {
    const measured = summary?.[phase];
    if (!measured) continue;
    const target = measured.unit === 'suite' ? perSuiteMs : perTestMs;
    target[phase] = Number(measured.max.toFixed(4));
  }
  return { tolerance, perSuiteMs, perTestMs };
}

function parseArgs(argv) {
  const options = {
    mode: 'check',
    report: DEFAULT_REPORT,
    baseline: DEFAULT_BASELINE,
    packages: Number(process.env.UTPLSQL_PERF_PACKAGES ?? 0),
    tests: Number(process.env.UTPLSQL_PERF_TESTS ?? 15),
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--write') options.mode = 'write';
    else if (arg === '--check') options.mode = 'check';
    else if (arg === '--report') options.report = path.resolve(argv[++i] ?? '');
    else if (arg === '--baseline') options.baseline = path.resolve(argv[++i] ?? '');
    else if (arg === '--packages') options.packages = Number(argv[++i] ?? 0);
    else if (arg === '--tests') options.tests = Number(argv[++i] ?? 15);
    else throw new Error(`argumento desconhecido: ${arg}`);
  }
  if (!Number.isFinite(options.packages) || options.packages < 0) options.packages = 0;
  if (!Number.isFinite(options.tests) || options.tests < 0) options.tests = 15;
  return options;
}

function run(argv = process.argv.slice(2)) {
  const options = parseArgs(argv);
  const samples = readSamples(options.report);
  const counts = { suites: options.packages, tests: options.packages * options.tests };
  const summary = summarize(samples, counts);
  if (options.mode === 'write') {
    if (!samples.length) throw new Error(`sem amostras em ${options.report}`);
    const baseline = baselineFromSummary(summary);
    fs.mkdirSync(path.dirname(options.baseline), { recursive: true });
    fs.writeFileSync(options.baseline, `${JSON.stringify(baseline, null, 2)}\n`, 'utf8');
    console.log(`OK: baseline gravado em ${path.relative(REPO, options.baseline)}`);
    return { summary, baseline, result: { rows: [], failures: [] } };
  }
  if (!samples.length)
    throw new Error(`sem amostras em ${options.report}; rode o harness primeiro`);
  if (!fs.existsSync(options.baseline)) {
    throw new Error(`baseline ausente: ${path.relative(REPO, options.baseline)}`);
  }
  const baseline = JSON.parse(fs.readFileSync(options.baseline, 'utf8'));
  const result = checkBudget(summary, baseline);
  for (const row of result.rows) {
    console.log(
      `${row.ok ? '✓' : '✗'} ${row.phase.padEnd(10)} ${row.measured.toFixed(3).padStart(10)} ` +
        `ms/${row.unit} (limite ${row.limit.toFixed(3)})`,
    );
  }
  if (result.failures.length) {
    for (const failure of result.failures) console.error(`[perf] ${failure}`);
  }
  return { summary, baseline, result };
}

if (require.main === module) {
  try {
    const { result } = run();
    if (result.failures.length) {
      console.error(`\n${result.failures.length} fase(s) acima do orçamento.`);
      process.exit(1);
    }
    console.log(`\nOK: performance dentro do orçamento (tolerância ${result.tolerance}x).`);
  } catch (error) {
    console.error(`[perf] ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  }
}

module.exports = {
  PHASES,
  DEFAULT_BASELINE,
  DEFAULT_REPORT,
  baselineFromSummary,
  checkBudget,
  parseArgs,
  parseJsonl,
  readSamples,
  run,
  summarize,
};

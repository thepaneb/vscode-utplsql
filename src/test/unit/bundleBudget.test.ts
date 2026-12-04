import './setup.js';
import assert from 'node:assert';
import { spawnSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { test } from 'node:test';

const { checkBundle, main, DEFAULT_BUDGET_BYTES } =
  require('../../../scripts/bundle-budget.cjs') as {
    checkBundle: (file: string, budget?: number) => { size: number; budget: number; ok: boolean };
    main: (argv?: string[]) => number;
    DEFAULT_BUDGET_BYTES: number;
  };

test('bundle-budget: compara o tamanho com o teto', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bundle-budget-'));
  try {
    const file = path.join(dir, 'extension.mjs');
    fs.writeFileSync(file, Buffer.alloc(10));
    assert.deepStrictEqual(checkBundle(file, 20), { size: 10, budget: 20, ok: true });
    assert.deepStrictEqual(checkBundle(file, 5), { size: 10, budget: 5, ok: false });
    assert.strictEqual(DEFAULT_BUDGET_BYTES, 1_000_000);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('bundle-budget: main retorna 0 dentro do teto e 1 para arquivo ausente', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bundle-budget-main-'));
  try {
    const file = path.join(dir, 'extension.mjs');
    fs.writeFileSync(file, Buffer.alloc(10));
    assert.strictEqual(main([file]), 0);
    assert.strictEqual(main([path.join(dir, 'missing.mjs')]), 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('bundle-budget: main falha acima do teto via env', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bundle-budget-over-'));
  const previous = process.env.UTPLSQL_BUNDLE_BUDGET_BYTES;
  try {
    const file = path.join(dir, 'extension.mjs');
    fs.writeFileSync(file, Buffer.alloc(10));
    process.env.UTPLSQL_BUNDLE_BUDGET_BYTES = '5';
    assert.strictEqual(main([file]), 1);
  } finally {
    if (previous === undefined) delete process.env.UTPLSQL_BUNDLE_BUDGET_BYTES;
    else process.env.UTPLSQL_BUNDLE_BUDGET_BYTES = previous;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('bundle-budget: CLI executa via node e retorna 0 dentro do teto', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bundle-budget-cli-'));
  try {
    const file = path.join(dir, 'extension.mjs');
    fs.writeFileSync(file, Buffer.alloc(10));
    const script = path.resolve(__dirname, '../../../scripts/bundle-budget.cjs');
    const result = spawnSync(process.execPath, [script, file], { encoding: 'utf8' });
    assert.strictEqual(result.status, 0, result.stderr);
    assert.match(result.stdout, /bundle: 10 bytes/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

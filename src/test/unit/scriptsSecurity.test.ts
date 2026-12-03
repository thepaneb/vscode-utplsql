import './setup.js';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const { parseStringMap, readEnGbOverrides } = require('../../../scripts/i18n-export.cjs');
const { getRepo } = require('../../../scripts/sync-prds.cjs');

test('i18n-export: parseStringMap lê strings, escapes e multilinha', () => {
  const map = parseStringMap(`
    'a': 'one',
    'b': 'line\\nnext',
    'c': 'quote\\'s',
    'd': 'tab\\tend',
    'e': 'back\\\\slash',
    'f': 'ret\\rurn',
  `);
  assert.deepStrictEqual(map, {
    a: 'one',
    b: 'line\nnext',
    c: "quote's",
    d: 'tab\tend',
    e: 'back\\slash',
    f: 'ret\rurn',
  });
});

test('i18n-export: parseStringMap rejeita formato inválido', () => {
  assert.throws(() => parseStringMap(`a: 'x'`), /esperava string/);
  assert.throws(() => parseStringMap(`'a' 'b'`), /esperava ":"/);
  assert.throws(() => parseStringMap(`'a': 'unterminated`), /string não terminada/);
});

test('i18n-export: readEnGbOverrides lê o arquivo e falha sem o bloco', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-i18n-'));
  try {
    const dir = path.join(root, 'src', 'i18n', 'locales');
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, 'en-gb.ts');
    fs.writeFileSync(
      file,
      `export const enGb: Record<string, string> = {\n  ...en,\n  'k': 'v',\n};`,
    );
    assert.deepStrictEqual(readEnGbOverrides(root), { k: 'v' });

    fs.writeFileSync(file, `export const other = {};`);
    assert.throws(() => readEnGbOverrides(root), /não foi possível/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('sync-prds: getRepo usa GITHUB_REPOSITORY e o remote', () => {
  const previous = process.env.GITHUB_REPOSITORY;
  process.env.GITHUB_REPOSITORY = 'owner/repo';
  try {
    assert.strictEqual(getRepo(), 'owner/repo');
  } finally {
    if (previous === undefined) delete process.env.GITHUB_REPOSITORY;
    else process.env.GITHUB_REPOSITORY = previous;
  }
  assert.match(getRepo(), /^[^/]+\/[^/]+$/);
});

import './setup.js';
import assert from 'node:assert';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { test } from 'node:test';

const root = process.cwd();

function readJsonc(file: string): Record<string, unknown> {
  const text = fs
    .readFileSync(path.join(root, file), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
  return JSON.parse(text) as Record<string, unknown>;
}

test('tsconfig: produção usa noUncheckedIndexedAccess e noUnusedLocals', () => {
  const config = readJsonc('tsconfig.json');
  const options = config.compilerOptions as Record<string, unknown>;
  assert.strictEqual(options.noUncheckedIndexedAccess, true);
  assert.strictEqual(options.noUnusedLocals, true);
  assert.ok(
    (config.exclude as string[]).includes('src/test/**'),
    'os testes devem ficar no tsconfig.test.json nesta fase',
  );
});

test('tsconfig.test: herda o estrito e desliga as flags nos testes', () => {
  const config = readJsonc('tsconfig.test.json');
  const options = config.compilerOptions as Record<string, unknown>;
  assert.strictEqual(config.extends, './tsconfig.json');
  assert.strictEqual(options.noUncheckedIndexedAccess, false);
  assert.strictEqual(options.noUnusedLocals, false);
});

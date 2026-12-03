import './setup.js';
import assert from 'node:assert';
import { test } from 'node:test';
import { decodeBytes } from '../../charset';
import type { ProfileCharset } from '../../types';

// PRD-116 RF2: BOM e diferença latin1 × windows-1252 na leitura de scripts.

test('charset: utf8 decodifica e remove o BOM', () => {
  assert.strictEqual(decodeBytes(Buffer.from('héllo', 'utf8'), 'utf8'), 'héllo');
  assert.strictEqual(decodeBytes(new Uint8Array([0xef, 0xbb, 0xbf, 0x61]), 'utf8'), 'a');
});

test('charset: latin1 é ISO-8859-1 real (0xE9 → é) e não remove BOM', () => {
  assert.strictEqual(decodeBytes(new Uint8Array([0xe9]), 'latin1'), 'é');
  assert.strictEqual(decodeBytes(new Uint8Array([0xef, 0xbb, 0xbf, 0x61]), 'latin1'), 'ï»¿a');
});

test('charset: win1252 mapeia 0x80 para € (distinto de latin1)', () => {
  assert.strictEqual(decodeBytes(new Uint8Array([0x80]), 'win1252'), '€');
  assert.strictEqual(decodeBytes(new Uint8Array([0x80]), 'latin1'), '\u0080');
});

test('charset: ausente ou inválido cai em utf8', () => {
  const bytes = Buffer.from('ação', 'utf8');
  assert.strictEqual(decodeBytes(bytes), 'ação');
  assert.strictEqual(decodeBytes(bytes, 'nope' as unknown as ProfileCharset), 'ação');
});

test('charset: bytes vazios retornam string vazia', () => {
  assert.strictEqual(decodeBytes(new Uint8Array(), 'utf8'), '');
});

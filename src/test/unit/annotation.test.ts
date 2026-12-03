import './setup.js';
import assert from 'node:assert';
import { test } from 'node:test';
import { findAnnotationAtLine } from '../../annotation';

// PRD-116 RF1: bordas do `findAnnotationAtLine` (base do Run/Debug at Cursor).
const TEXT = [
  'create or replace package test_demo as',
  '  --%suite(Demo)',
  '  --%test(First)',
  '  procedure first;',
  '',
  '  --%test(Second)',
  '  procedure second;',
  'end;',
].join('\n');

test('annotation: cursor na linha do %suite retorna a suite', () => {
  const item = findAnnotationAtLine(TEXT, 1);
  assert.strictEqual(item?.type, 'suite');
  assert.strictEqual(item?.description, 'Demo');
  assert.strictEqual(item?.line, 1);
});

test('annotation: cursor na linha do %test retorna o teste', () => {
  const first = findAnnotationAtLine(TEXT, 2);
  assert.strictEqual(first?.type, 'test');
  assert.strictEqual(first?.description, 'First');
  assert.strictEqual(first?.procName, 'first');

  const second = findAnnotationAtLine(TEXT, 5);
  assert.strictEqual(second?.type, 'test');
  assert.strictEqual(second?.description, 'Second');
  assert.strictEqual(second?.procName, 'second');
});

test('annotation: cursor entre annotations usa a de maior linha <= cursor', () => {
  assert.strictEqual(findAnnotationAtLine(TEXT, 4)?.description, 'First');
  assert.strictEqual(findAnnotationAtLine(TEXT, 7)?.description, 'Second');
});

test('annotation: antes do primeiro annotation retorna undefined', () => {
  assert.strictEqual(findAnnotationAtLine(TEXT, 0), undefined);
});

test('annotation: texto sem annotations retorna undefined', () => {
  assert.strictEqual(
    findAnnotationAtLine('create or replace package p as\nprocedure x;\nend;', 1),
    undefined,
  );
});

test('annotation: CRLF mantém a numeração das linhas', () => {
  const crlf = TEXT.replace(/\n/g, '\r\n');
  assert.strictEqual(findAnnotationAtLine(crlf, 2)?.description, 'First');
  assert.strictEqual(findAnnotationAtLine(crlf, 5)?.description, 'Second');
});

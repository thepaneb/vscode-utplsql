import './setup.js';
import assert from 'node:assert';
import { test } from 'node:test';
import { splitScript } from '../../scriptRunner';

// PRD-117: testes de propriedade do `splitScript` com gerador PRNG próprio
// (sem dependência nova). A seed e o input mínimo saem na mensagem de falha.
const BASE_SEED = 0x5eed;
const ITERS = Math.max(1, Number(process.env.UTPLSQL_FUZZ_ITERS ?? 120));

/** PRNG determinístico (mulberry32). */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rand: () => number, values: readonly T[]): T {
  return values[Math.floor(rand() * values.length)];
}

const WORDS = [
  'SELECT',
  'FROM',
  'dual',
  'BEGIN',
  'END',
  'DECLARE',
  'NULL',
  'CREATE',
  'OR',
  'REPLACE',
  'PACKAGE',
  'PROCEDURE',
  'NUMBER',
  'VARCHAR2',
  'p',
  'x',
  'y',
  'schema.pkg',
] as const;
const LITERALS = [
  "'simple'",
  "'it''s'",
  "'semi;colon'",
  "'slash/inside'",
  "'line\nbreak'",
  "'--not a comment'",
  "'/* not block */'",
  '"Ident;Com"',
] as const;
const COMMENTS = ['-- line ; comment\n', '/* block ; comment */', '/* multi\n/ line */'] as const;

function randomFragment(rand: () => number): string {
  switch (Math.floor(rand() * 7)) {
    case 0:
      return pick(rand, WORDS);
    case 1:
      return pick(rand, LITERALS);
    case 2:
      return pick(rand, COMMENTS);
    case 3:
      return ';';
    case 4:
      return '\n';
    case 5:
      return '\n/\n';
    default:
      return pick(rand, [' ', '\r\n', '\0', 'é', '/*', '--', "'", '"']);
  }
}

function randomText(seed: number): string {
  const rand = mulberry32(seed);
  const length = 1 + Math.floor(rand() * 24);
  let out = '';
  for (let i = 0; i < length; i++) out += randomFragment(rand);
  return out;
}

function codeStatement(rand: () => number): string {
  switch (Math.floor(rand() * 5)) {
    case 0:
      return `SELECT ${pick(rand, LITERALS)} FROM dual;`;
    case 1:
      return `SELECT ${pick(rand, WORDS)}, ${pick(rand, WORDS)} FROM ${pick(rand, WORDS)};`;
    case 2:
      return 'BEGIN\n  NULL;\nEND;\n/';
    case 3:
      return 'SET TRANSACTION READ ONLY;';
    default:
      return `SET ROLE ${pick(rand, ['dba', 'app', 'readonly'])};`;
  }
}

function codeScript(seed: number): string {
  const rand = mulberry32(seed);
  const count = 1 + Math.floor(rand() * 6);
  const parts: string[] = [];
  for (let i = 0; i < count; i++) parts.push(codeStatement(rand));
  return parts.join(pick(rand, ['\n', '\r\n', '\n\n']));
}

/** Remove espaços, `;` e linhas `/` (terminador/separador) para comparar código. */
function codeOnly(text: string): string {
  return text.replace(/^[ \t]*\/[ \t]*$/gm, '').replace(/[\s;]+/g, '');
}

function normalized(text: string): { text: string; plsql: boolean }[] {
  return splitScript(text).map((s) => ({
    text: s.text.replace(/\r\n/g, '\n'),
    plsql: s.plsql === true,
  }));
}

test('splitScript: totalidade em entradas arbitrárias (nunca lança)', () => {
  for (let i = 0; i < ITERS; i++) {
    const seed = BASE_SEED + i;
    const input = randomText(seed);
    assert.doesNotThrow(() => splitScript(input), `seed=${seed} input=${JSON.stringify(input)}`);
  }
});

test('splitScript: round-trip não perde código (scripts sem comentários)', () => {
  for (let i = 0; i < ITERS; i++) {
    const seed = BASE_SEED + i;
    const input = codeScript(seed);
    const output = splitScript(input)
      .map((s) => s.text)
      .join('\n');
    assert.strictEqual(
      codeOnly(output),
      codeOnly(input),
      `seed=${seed} input=${JSON.stringify(input)} output=${JSON.stringify(output)}`,
    );
  }
});

test('splitScript: ; dentro de literal/comentário não separa statement', () => {
  for (const fragment of [...LITERALS, ...COMMENTS]) {
    const input = `SELECT ${fragment} FROM dual;`;
    assert.strictEqual(
      splitScript(input).length,
      1,
      `input=${JSON.stringify(input)} fragment=${JSON.stringify(fragment)}`,
    );
  }
});

test('splitScript: / dentro de comentário de bloco não termina o statement', () => {
  const input = 'SELECT 1 /*\n/\n*/ FROM dual;';
  assert.strictEqual(splitScript(input).length, 1);
});

test('splitScript: classifica PL/SQL vs SQL por statement', () => {
  const plsql = splitScript(
    'BEGIN\n  NULL;\nEND;\n/\nDECLARE\n  x NUMBER;\nBEGIN\n  NULL;\nEND;\n/',
  );
  assert.deepStrictEqual(
    plsql.map((s) => s.plsql),
    [true, true],
  );
  const sql = splitScript('SELECT 1 FROM dual;\nSELECT 2 FROM dual;');
  assert.deepStrictEqual(
    sql.map((s) => s.plsql),
    [false, false],
  );
});

test('splitScript: SET TRANSACTION e SET ROLE não são diretivas SQL*Plus', () => {
  const text =
    'SET TRANSACTION READ ONLY;\nSET ROLE app;\nSET SERVEROUTPUT ON\nSELECT 1 FROM dual;';
  const statements = splitScript(text);
  assert.deepStrictEqual(
    statements.map((s) => s.text),
    ['SET TRANSACTION READ ONLY;', 'SET ROLE app;', 'SELECT 1 FROM dual;'],
  );
});

test('splitScript: CRLF produz a mesma sequência normalizada', () => {
  for (let i = 0; i < ITERS; i++) {
    const seed = BASE_SEED + i;
    const input = codeScript(seed);
    assert.deepStrictEqual(
      normalized(input.replace(/\n/g, '\r\n')),
      normalized(input),
      `seed=${seed} input=${JSON.stringify(input)}`,
    );
  }
});

test('splitScript: determinístico para a mesma seed', () => {
  const a = codeScript(BASE_SEED);
  const b = codeScript(BASE_SEED);
  assert.strictEqual(a, b);
  assert.deepStrictEqual(normalized(a), normalized(b));
});

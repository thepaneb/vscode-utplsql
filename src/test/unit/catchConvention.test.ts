import './setup.js';
import assert from 'node:assert';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { test } from 'node:test';

// RNF3 (PRD-112): todo `catch {}` precisa logar, relançar ou justificar a
// supressão com um comentário. O scanner é textual (o TypeScript 7 não expõe a
// API do compilador) e ignora strings/comentários ao procurar o `catch`.
const ROOT = path.resolve(__dirname, '../../..');
const SRC = path.join(ROOT, 'src');

function listTsFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'test') continue;
      out.push(...listTsFiles(full));
    } else if (entry.isFile() && entry.name.endsWith('.ts')) {
      out.push(full);
    }
  }
  return out;
}

function blank(chars: string[], from: number, to: number): void {
  for (let i = from; i < to && i < chars.length; i++) {
    if (chars[i] !== '\n') chars[i] = ' ';
  }
}

/**
 * `noCode`: strings e comentários viram espaço (para achar `catch`/`logger`).
 * `noStrings`: só strings viram espaço (para detectar comentários de verdade).
 */
function maskSource(text: string): { noCode: string; noStrings: string } {
  const noCode = text.split('');
  const noStrings = text.split('');
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    const next = text[i + 1];
    if (c === '/' && next === '/') {
      const end = text.indexOf('\n', i);
      const to = end < 0 ? text.length : end;
      blank(noCode, i, to);
      i = to;
    } else if (c === '/' && next === '*') {
      const end = text.indexOf('*/', i + 2);
      const to = end < 0 ? text.length : end + 2;
      blank(noCode, i, to);
      i = to;
    } else if (c === "'" || c === '"' || c === '`') {
      let j = i + 1;
      while (j < text.length) {
        if (text[j] === '\\') j += 2;
        else if (text[j] === c) {
          j++;
          break;
        } else j++;
      }
      blank(noCode, i, j);
      blank(noStrings, i, j);
      i = j;
    } else {
      i++;
    }
  }
  return { noCode: noCode.join(''), noStrings: noStrings.join('') };
}

function findClosing(text: string, start: number, open: string, close: string): number {
  let depth = 0;
  for (let i = start; i < text.length; i++) {
    if (text[i] === open) depth++;
    else if (text[i] === close) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function lineAt(text: string, index: number): number {
  return text.slice(0, index).split('\n').length;
}

test('convenção: catch sem binding loga, relança ou justifica com comentário', () => {
  const offenders: string[] = [];
  for (const file of listTsFiles(SRC)) {
    const text = fs.readFileSync(file, 'utf8');
    const { noCode, noStrings } = maskSource(text);
    // `(?<![\w$.])` evita casar `promise.catch(...)`.
    for (const match of noCode.matchAll(/(?<![\w$.])catch\b/g)) {
      const start = match.index;
      let i = start + match[0].length;
      while (i < text.length && /\s/.test(noCode[i])) i++;
      if (noCode[i] === '(') continue; // com binding: fora do escopo da RNF3
      if (noCode[i] !== '{') continue;
      const end = findClosing(noCode, i, '{', '}');
      if (end < 0) continue;
      const code = noCode.slice(i, end + 1);
      const withComments = noStrings.slice(i, end + 1);
      const hasLog = /logger\.(trace|debug|info|warn|error)\s*\(/.test(code);
      const hasThrow = /\bthrow\b/.test(code);
      const hasComment = /\/\/|\/\*/.test(withComments);
      if (!hasLog && !hasThrow && !hasComment) {
        offenders.push(`${path.relative(ROOT, file).replace(/\\/g, '/')}:${lineAt(text, start)}`);
      }
    }
  }
  assert.deepStrictEqual(
    offenders,
    [],
    `catch sem log/throw/comentário (RNF3 da PRD-112):\n${offenders.join('\n')}`,
  );
});

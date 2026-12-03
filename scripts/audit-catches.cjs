#!/usr/bin/env node
// Inventário de `catch` em src/ (PRD-112). Scanner textual (o TypeScript 7 não
// expõe a API do compilador): lista catch sem binding, binding não usado e se o
// bloco loga/relança. Uso:
//   node scripts/audit-catches.cjs [--json] [--out <arquivo>]
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');

/** Decisão da PRD-112 para cada tipo detectado. */
const DECISION = {
  silent: 'faltando',
  'silent-justified': 'justificado',
  'binding-logged': 'logado',
  'binding-unlogged': 'propagado',
  discard: 'faltando',
  'discard-justified': 'justificado',
};

function listTsFiles(dir) {
  const out = [];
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

/** Troca strings/comentários por espaços (mantém \n), para achar `catch` só em código. */
function maskSource(text) {
  const chars = text.split('');
  let i = 0;
  const blank = (from, to) => {
    for (let k = from; k < to && k < chars.length; k++) {
      if (chars[k] !== '\n') chars[k] = ' ';
    }
  };
  while (i < text.length) {
    const c = text[i];
    const next = text[i + 1];
    if (c === '/' && next === '/') {
      const end = text.indexOf('\n', i);
      const to = end < 0 ? text.length : end;
      blank(i, to);
      i = to;
    } else if (c === '/' && next === '*') {
      const end = text.indexOf('*/', i + 2);
      const to = end < 0 ? text.length : end + 2;
      blank(i, to);
      i = to;
    } else if (c === "'" || c === '"') {
      let j = i + 1;
      while (j < text.length) {
        if (text[j] === '\\') j += 2;
        else if (text[j] === c) {
          j++;
          break;
        } else j++;
      }
      blank(i, j);
      i = j;
    } else if (c === '`') {
      let j = i + 1;
      while (j < text.length) {
        if (text[j] === '\\') j += 2;
        else if (text[j] === '`') {
          j++;
          break;
        } else j++;
      }
      blank(i, j);
      i = j;
    } else {
      i++;
    }
  }
  return chars.join('');
}

function findClosing(text, start, open, close) {
  let depth = 0;
  let i = start;
  while (i < text.length) {
    const c = text[i];
    const next = text[i + 1];
    if (c === '/' && next === '/') {
      const end = text.indexOf('\n', i);
      i = end < 0 ? text.length : end;
      continue;
    }
    if (c === '/' && next === '*') {
      const end = text.indexOf('*/', i + 2);
      i = end < 0 ? text.length : end + 2;
      continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      i++;
      while (i < text.length) {
        if (text[i] === '\\') i += 2;
        else if (text[i] === c) {
          i++;
          break;
        } else i++;
      }
      continue;
    }
    if (c === open) depth++;
    else if (c === close) {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}

function enclosingFunction(masked, index) {
  const before = masked.slice(0, index);
  const patterns = [
    /(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/g,
    /(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>/g,
    /([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*(?::\s*[^{]+)?\{/g,
    /([A-Za-z_$][\w$]*)\s*:\s*(?:async\s*)?\([^)]*\)\s*=>/g,
  ];
  let best = null;
  for (const re of patterns) {
    for (const match of before.matchAll(re)) {
      const name = match[1];
      if (/^(if|for|while|switch|catch|function)$/.test(name)) continue;
      const idx = match.index ?? 0;
      if (!best || idx > best.idx) best = { idx, name };
    }
  }
  return best?.name ?? '<top-level>';
}

function scanFile(file) {
  const text = fs.readFileSync(file, 'utf8');
  const masked = maskSource(text);
  const rows = [];
  // `(?<![\w$.])` evita casar `promise.catch(...)`.
  const re = /(?<![\w$.])catch\b/g;
  let m;
  // biome-ignore lint/suspicious/noAssignInExpressions: leitura sequencial do regex
  while ((m = re.exec(masked))) {
    let i = m.index + m[0].length;
    const skipWs = () => {
      while (i < text.length && /\s/.test(text[i])) i++;
    };
    skipWs();
    let binding = null;
    const bindStart = i;
    if (text[i] === '(') {
      const end = findClosing(text, i, '(', ')');
      binding = text.slice(i + 1, end).trim();
      i = end + 1;
    }
    skipWs();
    if (text[i] !== '{') continue;
    const end = findClosing(text, i, '{', '}');
    if (end < 0) continue;
    const block = text.slice(i, end + 1);
    const varName = binding ? (binding.match(/^([A-Za-z_$][\w$]*)/)?.[1] ?? null) : null;
    const used = varName ? new RegExp(`\\b${varName}\\b`).test(block) : false;
    const hasLog = /logger\.(trace|debug|info|warn|error)\s*\(/.test(block);
    const hasThrow = /\bthrow\b/.test(block);
    const hasComment = /\/\/|\/\*/.test(block);
    const { line } = lineAt(text, m.index);
    const kind = !varName
      ? hasLog || hasThrow || hasComment
        ? 'silent-justified'
        : 'silent'
      : used
        ? hasLog || hasThrow
          ? 'binding-logged'
          : 'binding-unlogged'
        : hasLog || hasThrow || hasComment
          ? 'discard-justified'
          : 'discard';
    rows.push({
      file: path.relative(ROOT, file).replace(/\\/g, '/'),
      line,
      fn: enclosingFunction(masked, bindStart),
      binding: varName,
      used,
      hasLog,
      hasThrow,
      hasComment,
      kind,
      decision: DECISION[kind] ?? kind,
    });
  }
  return rows;
}

function lineAt(text, index) {
  return { line: text.slice(0, index).split('\n').length };
}

function render(rows, counts) {
  const lines = [
    '# Inventário de `catch` — PRD-112',
    '',
    `Total: **${rows.length}** catches em \`src/\` (sem \`src/test\`).`,
    '',
    '| Tipo | Qtde |',
    '|---|---:|',
    ...Object.entries(counts)
      .sort()
      .map(([k, v]) => `| \`${k}\` | ${v} |`),
    '',
    '| Arquivo:linha | Função | Binding | Usado | Log | Throw | Comentário | Tipo | Decisão |',
    '|---|---|---|---|---|---|---|---|---|',
    ...rows.map(
      (r) =>
        `| \`${r.file}:${r.line}\` | \`${r.fn}\` | ${r.binding ? `\`${r.binding}\`` : '—'} | ${r.used ? 'sim' : 'não'} | ${r.hasLog ? 'sim' : 'não'} | ${r.hasThrow ? 'sim' : 'não'} | ${r.hasComment ? 'sim' : 'não'} | \`${r.kind}\` | ${r.decision} |`,
    ),
    '',
  ];
  return lines.join('\n');
}

function main() {
  const files = listTsFiles(SRC);
  const rows = files
    .flatMap(scanFile)
    .sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
  const counts = rows.reduce((acc, r) => {
    acc[r.kind] = (acc[r.kind] || 0) + 1;
    return acc;
  }, {});
  const json = process.argv.includes('--json');
  const outIdx = process.argv.indexOf('--out');
  const out = outIdx >= 0 ? path.resolve(process.argv[outIdx + 1]) : null;
  const payload = json ? JSON.stringify({ counts, rows }, null, 2) : render(rows, counts);
  if (out) {
    fs.writeFileSync(out, payload);
    console.log(`Inventário: ${out} (${rows.length} catches)`);
  } else {
    console.log(payload);
  }
}

main();

#!/usr/bin/env node
'use strict';

/**
 * Auditoria local dos posts e artigos do LinkedIn.
 *
 * Verifica o que os gates de perfil (linkedin-drift.cjs) e de features
 * (docs-features-check.cjs) não cobrem:
 *  - paridade numérica PT/EN dos 44 posts;
 *  - card 1200x627 presente nos dois idiomas;
 *  - links fixos, hashtags e limite de 3000 caracteres;
 *  - estado da fila (published.json / published.pt.json) coerente com os arquivos;
 *  - artigos publicados com URL, capa 1200x644 e crédito/legenda;
 *  - rótulos em inglês em posts PT e termos obsoletos.
 *
 * Uso:
 *   node scripts/linkedin-audit.cjs --check
 *   node scripts/linkedin-audit.cjs --warn
 *
 * `--warn` imprime os erros mas sai 0 (útil em ambiente sem docs/linkedin).
 * Sem a pasta local, o script imprime SKIP e sai 0.
 */

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const LINKEDIN = path.join(ROOT, 'docs', 'linkedin');

const FIXED_LINKS = [
  'https://thepaneb.github.io/vscode-utplsql/',
  'https://github.com/thepaneb/vscode-utplsql',
  'https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql',
];

const CARD = { width: 1200, height: 627 };
const COVER = { width: 1200, height: 644 };
const MAX_POST_CHARS = 3000;

const PT_STALE_LABELS = [
  'Run with Coverage',
  'Run Suite',
  'Run Test',
  'Run All',
  'Run File',
  'Run at Cursor',
  'Run Failed Only',
  'Rerun Last',
  'Rerun Failed',
];

const OBSOLETE_TERMS = ['build_file_mappings', 'type_mapping', 'ut_file_mapper'];

function readText(file) {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch {
    return undefined;
  }
}

function listFiles(dir, extension) {
  try {
    return fs
      .readdirSync(dir)
      .filter((name) => name.endsWith(extension))
      .sort();
  } catch {
    return [];
  }
}

function numericPrefix(name) {
  const match = /^(\d+)-/.exec(name);
  return match ? Number(match[1]) : undefined;
}

function parsePngSize(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 24) return undefined;
  if (buffer.readUInt32BE(0) !== 0x89504e47 || buffer.readUInt32BE(4) !== 0x0d0a1a0a) {
    return undefined;
  }
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function parsePostMeta(text) {
  const image = /!\[[^\]]*\]\(([^)]+)\)/.exec(text)?.[1];
  const lines = text.split(/\r?\n/);
  const lastLine = [...lines].reverse().find((line) => line.trim().length > 0) ?? '';
  return {
    image,
    firstLine: (lines[0] ?? '').trim(),
    hasHashtags: /^#\S/.test(lastLine.trim()),
    links: FIXED_LINKS.filter((link) => text.includes(link)),
    length: text.length,
  };
}

function checkPost(text, options) {
  const { file, lang, imageSize } = options;
  const errors = [];
  const warnings = [];
  const meta = parsePostMeta(text);

  for (const link of FIXED_LINKS) {
    if (!text.includes(link)) errors.push(`${file}: link fixo ausente: ${link}`);
  }
  if (!meta.hasHashtags) errors.push(`${file}: hashtags ausentes na última linha`);
  if (!meta.image) errors.push(`${file}: imagem/card ausente`);
  if (imageSize === undefined) {
    errors.push(`${file}: card ausente ou ilegível`);
  } else if (imageSize.width !== CARD.width || imageSize.height !== CARD.height) {
    errors.push(
      `${file}: card ${imageSize.width}x${imageSize.height} (esperado ${CARD.width}x${CARD.height})`,
    );
  }
  if (meta.length > MAX_POST_CHARS) {
    errors.push(`${file}: ${meta.length} caracteres (limite ${MAX_POST_CHARS})`);
  }
  if (!/^\p{Extended_Pictographic}/u.test(meta.firstLine)) {
    warnings.push(`${file}: gancho sem emoji na primeira linha`);
  }
  for (const term of OBSOLETE_TERMS) {
    if (text.includes(term)) errors.push(`${file}: termo obsoleto "${term}"`);
  }
  if (lang === 'pt') {
    for (const label of PT_STALE_LABELS) {
      if (text.includes(label)) {
        warnings.push(`${file}: rótulo em inglês "${label}" em post PT`);
      }
    }
  }
  return { errors, warnings };
}

function checkParity(ptFiles, enFiles) {
  const errors = [];
  const warnings = [];
  const seen = (files, lang) => {
    const map = new Map();
    for (const name of files) {
      const number = numericPrefix(name);
      if (number === undefined) {
        warnings.push(`${lang}: arquivo sem prefixo numérico: ${name}`);
        continue;
      }
      if (map.has(number)) {
        errors.push(`${lang}: número ${number} duplicado (${map.get(number)} e ${name})`);
      } else {
        map.set(number, name);
      }
    }
    return map;
  };

  const pt = seen(ptFiles, 'PT');
  const en = seen(enFiles, 'EN');
  for (const [number, name] of pt) {
    if (!en.has(number)) errors.push(`PT ${name}: post EN equivalente (${number}) ausente`);
  }
  for (const [number, name] of en) {
    if (!pt.has(number)) errors.push(`EN ${name}: post PT equivalente (${number}) ausente`);
  }
  return { errors, warnings };
}

function checkState(state, options) {
  const { lang, baseDir, linkedinDir, label } = options;
  const errors = [];
  const warnings = [];
  if (state === undefined) {
    warnings.push(`${label}: estado ${lang.toUpperCase()} não encontrado`);
    return { errors, warnings };
  }
  if (state?.invalid) {
    errors.push(`${label}: estado JSON inválido`);
    return { errors, warnings };
  }
  if (!state || typeof state !== 'object' || !state.posts || typeof state.posts !== 'object') {
    errors.push(`${label}: estado sem objeto "posts"`);
    return { errors, warnings };
  }
  if (state.posts && state.version !== undefined && state.version !== 1) {
    warnings.push(`${label}: versão de estado ${state.version} (esperado 1)`);
  }

  for (const [id, entry] of Object.entries(state.posts)) {
    const source = path.join(baseDir, `${id}.md`);
    if (!fs.existsSync(source)) {
      errors.push(`${label}: ${id} no estado mas arquivo ausente (${source})`);
    }
    if (entry && entry.status === 'published') {
      if (typeof entry.postUrn !== 'string' || !entry.postUrn.startsWith('urn:li:')) {
        errors.push(`${label}: ${id} publicado sem postUrn válido`);
      }
      if (typeof entry.url !== 'string' || !entry.url.startsWith('https://www.linkedin.com/')) {
        errors.push(`${label}: ${id} publicado sem URL do LinkedIn`);
      }
      if (typeof entry.publishedAt !== 'string' || Number.isNaN(Date.parse(entry.publishedAt))) {
        errors.push(`${label}: ${id} publicado sem publishedAt válido`);
      }
      if (typeof entry.image === 'string' && !fs.existsSync(path.join(linkedinDir, entry.image))) {
        errors.push(`${label}: ${id} aponta para imagem ausente (${entry.image})`);
      }
    } else if (entry && entry.status !== 'published') {
      warnings.push(`${label}: ${id} com status "${entry.status}" (pendente/falha)`);
    }
  }
  return { errors, warnings };
}

function checkArticles(linkedinDir) {
  const errors = [];
  const warnings = [];
  const articlesDir = path.join(linkedinDir, 'articles');
  const articles = fs.existsSync(articlesDir)
    ? fs
        .readdirSync(articlesDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort()
    : [];

  for (const id of articles) {
    const dir = path.join(articlesDir, id);
    const pubFile = path.join(dir, 'publicacao.md');
    const text = readText(pubFile);
    if (text === undefined) {
      warnings.push(`artigo ${id}: publicacao.md ausente`);
      continue;
    }
    const published =
      /^\s*Status:\s*\*\*publicado/is.test(text) ||
      /^\s*Publicado:\s*https:\/\/www\.linkedin\.com\/pulse\//im.test(text);

    if (published) {
      if (!/^\s*Publicado:\s*https:\/\/www\.linkedin\.com\/pulse\/\S+/im.test(text)) {
        errors.push(`artigo ${id}: publicado sem URL "Publicado:"`);
      }
      if (!text.includes('Crédito:') || !text.includes('Legenda:')) {
        errors.push(`artigo ${id}: capa publicada sem crédito/legenda`);
      }
    } else if (!text.includes('Crédito:') || !text.includes('Legenda:')) {
      warnings.push(`artigo ${id}: rascunho sem crédito/legenda da capa`);
    }

    for (const match of text.matchAll(/assets\/[A-Za-z0-9._-]+\.png/g)) {
      if (!fs.existsSync(path.join(dir, match[0]))) {
        errors.push(`artigo ${id}: imagem ausente (${match[0]})`);
      }
    }

    const cover = path.join(dir, 'assets', 'capa.png');
    if (!fs.existsSync(cover)) {
      if (published) errors.push(`artigo ${id}: capa ausente (assets/capa.png)`);
      else warnings.push(`artigo ${id}: capa ausente (assets/capa.png)`);
    } else {
      const size = parsePngSize(fs.readFileSync(cover));
      if (size === undefined || size.width !== COVER.width || size.height !== COVER.height) {
        const actual = size ? `${size.width}x${size.height}` : 'ilegível';
        errors.push(`artigo ${id}: capa ${actual} (esperado ${COVER.width}x${COVER.height})`);
      }
    }

    const markdown = listFiles(dir, '.md')
      .filter((name) => name.startsWith('artigo-'))
      .map((name) => readText(path.join(dir, name)) ?? '')
      .join('\n');
    for (const link of FIXED_LINKS) {
      if (!markdown.includes(link)) {
        warnings.push(`artigo ${id}: link fixo ausente no markdown: ${link}`);
      }
    }
  }
  return { errors, warnings };
}

function countPublished(state, prefix = '') {
  if (!state?.posts || typeof state.posts !== 'object') return 0;
  return Object.entries(state.posts).filter(
    ([id, entry]) => id.startsWith(prefix) && entry?.status === 'published',
  ).length;
}

function audit(options = {}) {
  const linkedinDir = options.linkedinDir ?? LINKEDIN;
  const ptDir = path.join(linkedinDir, 'features');
  const enDir = path.join(linkedinDir, 'en', 'features');
  const ptFiles = listFiles(ptDir, '.md');
  const enFiles = listFiles(enDir, '.md');
  const errors = [];
  const warnings = [];

  if (ptFiles.length === 0) warnings.push('PT: nenhum post em docs/linkedin/features');
  if (enFiles.length === 0) warnings.push('EN: nenhum post em docs/linkedin/en/features');

  const parity = checkParity(ptFiles, enFiles);
  errors.push(...parity.errors);
  warnings.push(...parity.warnings);

  for (const [lang, dir, files] of [
    ['pt', ptDir, ptFiles],
    ['en', enDir, enFiles],
  ]) {
    for (const name of files) {
      const file = path.join(dir, name);
      const text = readText(file);
      if (text === undefined) {
        errors.push(`${lang}: não foi possível ler ${name}`);
        continue;
      }
      const image = parsePostMeta(text).image;
      const imagePath = image ? path.resolve(dir, image) : undefined;
      const imageSize =
        imagePath && fs.existsSync(imagePath)
          ? parsePngSize(fs.readFileSync(imagePath))
          : undefined;
      const result = checkPost(text, { file: `features/${name}`, lang, imageSize });
      errors.push(...result.errors);
      warnings.push(...result.warnings);
    }
  }

  const enState = readState(path.join(linkedinDir, 'published.json'));
  const ptState = readState(path.join(linkedinDir, 'published.pt.json'));
  const enStateResult = checkState(enState, {
    lang: 'en',
    baseDir: path.join(linkedinDir, 'en'),
    linkedinDir,
    label: 'EN',
  });
  const ptStateResult = checkState(ptState, {
    lang: 'pt',
    baseDir: linkedinDir,
    linkedinDir,
    label: 'PT',
  });
  errors.push(...enStateResult.errors, ...ptStateResult.errors);
  warnings.push(...enStateResult.warnings, ...ptStateResult.warnings);

  const articlesResult = checkArticles(linkedinDir);
  errors.push(...articlesResult.errors);
  warnings.push(...articlesResult.warnings);

  return {
    errors,
    warnings,
    stats: {
      ptPosts: ptFiles.length,
      enPosts: enFiles.length,
      publishedPt: countPublished(ptState, 'features/'),
      publishedEn: countPublished(enState, 'features/'),
      articles: countArticles(linkedinDir),
      publishedArticles: countPublishedArticles(linkedinDir),
    },
  };
}

function countArticles(linkedinDir) {
  const dir = path.join(linkedinDir, 'articles');
  if (!fs.existsSync(dir)) return 0;
  return fs.readdirSync(dir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).length;
}

function readState(file) {
  const text = readText(file);
  if (text === undefined) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return { invalid: true };
  }
}

function countPublishedArticles(linkedinDir) {
  const articlesDir = path.join(linkedinDir, 'articles');
  if (!fs.existsSync(articlesDir)) return 0;
  return fs
    .readdirSync(articlesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter((entry) => {
      const text = readText(path.join(articlesDir, entry.name, 'publicacao.md')) ?? '';
      return (
        /^\s*Status:\s*\*\*publicado/is.test(text) ||
        /^\s*Publicado:\s*https:\/\/www\.linkedin\.com\/pulse\//im.test(text)
      );
    }).length;
}

function parseArgs(argv) {
  const args = { warn: false };
  for (const arg of argv) {
    if (arg === '--check') args.warn = false;
    else if (arg === '--warn') args.warn = true;
    else throw new Error(`opção desconhecida: ${arg}`);
  }
  return args;
}

async function main(argv = [], deps = {}) {
  const dir = deps.linkedinDir || LINKEDIN;
  const exists = deps.exists || ((target) => fs.existsSync(target));
  if (!exists(dir)) {
    console.log('SKIP: docs/linkedin não existe neste ambiente (documento local).');
    return 0;
  }

  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    console.error(`ERRO: ${error.message}`);
    return 2;
  }

  try {
    const result = audit({ linkedinDir: dir });
    console.log(
      `LinkedIn audit: PT ${result.stats.ptPosts} posts (${result.stats.publishedPt} publicados) · ` +
        `EN ${result.stats.enPosts} posts (${result.stats.publishedEn} publicados) · ` +
        `artigos ${result.stats.articles} (${result.stats.publishedArticles} publicados)`,
    );
    for (const warning of result.warnings) console.log(`AVISO: ${warning}`);
    if (result.errors.length > 0) {
      console.error('AUDIT do LinkedIn falhou:');
      for (const error of result.errors) console.error(`  ✗ ${error}`);
      return args.warn ? 0 : 1;
    }
    console.log('OK: posts, cards, fila e artigos do LinkedIn consistentes.');
    return 0;
  } catch (error) {
    /* c8 ignore next 3 */
    console.error(`ERRO: ${error.message}`);
    return 2;
  }
}

module.exports = {
  CARD,
  COVER,
  FIXED_LINKS,
  audit,
  checkArticles,
  checkParity,
  checkPost,
  checkState,
  countPublished,
  main,
  numericPrefix,
  parseArgs,
  parsePngSize,
  parsePostMeta,
};

/* c8 ignore start */
if (require.main === module) {
  main(process.argv.slice(2)).then((code) => process.exit(code));
}
/* c8 ignore stop */

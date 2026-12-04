#!/usr/bin/env node
/**
 * Valida a consistência da documentação VERSIONADA (roda no CI).
 *
 *   npm run docs:check
 *
 * Verifica:
 *   - README.md ↔ variantes de idioma (README.<locale>.md) em ambas as direções
 *   - docs/prd/ ↔ docs/prd/index.md (tabela + Estrutura) e status ↔ pasta (saída gerada)
 *   - frontmatter das notas PRD do vault (docs/brain/20-PRDs): id/status/titulo
 *   - existência de páginas em docs/wiki/
 *
 * Exit 1 se houver qualquer inconsistência.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const REPO = path.resolve(__dirname, '..');
const PRD_DIR = path.join(REPO, 'docs', 'prd');
const VAULT_PRD_DIR = path.join(REPO, 'docs', 'brain', '20-PRDs');
const WIKI_DIR = path.join(REPO, 'docs', 'wiki');

// pasta → valor esperado no cabeçalho
const PRD_FOLDERS = {
  proposed: 'Proposto',
  approved: 'Aprovado',
  'in-progress': 'Em desenvolvimento',
  completed: 'Concluído',
};

const PRD_STATUS = new Set(Object.keys(PRD_FOLDERS));

let errors = 0;
const ok = (msg) => console.log(`  ✓ ${msg}`);
const fail = (msg) => {
  console.log(`  ✗ ${msg}`);
  errors++;
};

function readdirSafe(dir) {
  return fs.existsSync(dir) ? fs.readdirSync(dir) : [];
}

function mdFiles(dir) {
  return readdirSafe(dir).filter((f) => f.endsWith('.md'));
}

/** Locales com manifesto `package.nls.<locale>.json` (o `en` é o base). */
function localeManifests() {
  return readdirSafe(REPO)
    .filter((f) => /^package\.nls\..+\.json$/.test(f))
    .map((f) => f.slice('package.nls.'.length, -'.json'.length));
}

// ── README + variantes ─────────────────────────────────────────────────

function checkReadme() {
  console.log('README / variantes de idioma');
  const readme = path.join(REPO, 'README.md');
  if (!fs.existsSync(readme)) return fail('README.md ausente');
  const text = fs.readFileSync(readme, 'utf8');
  const linked = new Set([...text.matchAll(/\]\((README\.[^)]+\.md)\)/g)].map((m) => m[1]));
  const exists = new Set(readdirSafe(REPO).filter((n) => /^README\..+\.md$/.test(n)));

  for (const l of linked) {
    if (!exists.has(l)) fail(`README.md aponta para ${l}, que não existe`);
  }
  const manifests = new Set(localeManifests());
  for (const e of exists) {
    if (!linked.has(e)) fail(`${e} existe mas não está linkado no README.md`);
    const code = e.slice('README.'.length, -'.md'.length).toLowerCase();
    if (!manifests.has(code)) fail(`${e} não tem package.nls.${code}.json correspondente`);
  }
  if ([...linked].every((l) => exists.has(l)) && [...exists].every((e) => linked.has(e))) {
    ok(`${exists.size} variantes consistentes com README.md`);
  }
}

// ── Marketplace (superfície separada, PRD-147) ─────────────────────────

function checkMarketplace() {
  console.log('Marketplace (MARKETPLACE.md)');
  const file = path.join(REPO, 'MARKETPLACE.md');
  if (!fs.existsSync(file)) return fail('MARKETPLACE.md ausente');
  const text = fs.readFileSync(file, 'utf8');
  if (!/<!--\s*GENERATED/i.test(text)) fail('MARKETPLACE.md sem banner GENERATED');
  if (!text.includes('<!-- prd:PRD-147 -->')) fail('MARKETPLACE.md sem marcador prd:PRD-147');
  const variants = readdirSafe(REPO).filter((n) => /^README\..+\.md$/.test(n));
  const expected = localeManifests().length;
  if (variants.length !== expected) {
    fail(`esperadas ${expected} variantes de README (achei ${variants.length})`);
  }
  if (!fs.existsSync(path.join(REPO, 'README.md'))) fail('README.md ausente');
  ok('MARKETPLACE.md gerado e separado das variantes');
}

// ── PRDs ───────────────────────────────────────────────────────────────

function extractStatus(content) {
  let m = content.match(/^\|\s*Status\s*\|\s*(.+?)\s*\|/m);
  if (m) return m[1].trim();
  m = content.match(/^##\s+Status\s*\n+([^\n#]+)/m);
  return m ? m[1].trim() : null;
}

function checkPrd() {
  console.log('PRDs (pasta ↔ index.md ↔ status)');
  const indexFile = path.join(PRD_DIR, 'index.md');
  if (!fs.existsSync(indexFile)) return fail('docs/prd/index.md ausente');
  const index = fs.readFileSync(indexFile, 'utf8');

  const linkedInIndex = new Set(
    [...index.matchAll(/\]\(((?:proposed|approved|in-progress|completed)\/[^)]+\.md)\)/g)].map(
      (m) => m[1],
    ),
  );

  const actual = new Set();
  for (const folder of Object.keys(PRD_FOLDERS)) {
    for (const f of mdFiles(path.join(PRD_DIR, folder))) {
      if (f === 'template.md') continue;
      actual.add(`${folder}/${f}`);
    }
  }

  for (const a of actual) {
    if (!linkedInIndex.has(a)) fail(`${a} não está linkado no index.md`);
    const occurrences = [
      ...index.matchAll(new RegExp(`\\]\\(${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\)`, 'g')),
    ].length;
    if (occurrences > 1)
      console.log(`  ⚠ ${a} aparece ${occurrences}× no index.md (deveria ser 1)`);
  }
  for (const l of linkedInIndex) {
    if (!actual.has(l)) fail(`index.md linka ${l}, que não existe`);
  }

  for (const [folder, expected] of Object.entries(PRD_FOLDERS)) {
    for (const f of mdFiles(path.join(PRD_DIR, folder))) {
      if (f === 'template.md') continue;
      const status = extractStatus(fs.readFileSync(path.join(PRD_DIR, folder, f), 'utf8'));
      if (status !== expected) {
        fail(`${folder}/${f}: status "${status ?? '?'}" ≠ pasta "${expected}"`);
      }
    }
  }

  if (
    [...actual].every((a) => linkedInIndex.has(a)) &&
    [...linkedInIndex].every((l) => actual.has(l))
  ) {
    ok(`${actual.size} PRDs consistentes (pasta ↔ index ↔ status)`);
  }
}

// ── PRDs (vault — frontmatter é a fonte do status) ─────────────────────

function parseFm(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const fm = {};
  if (!m) return fm;
  for (const line of m[1].split(/\r?\n/)) {
    const mm = line.match(/^([A-Za-z_][\w-]*):\s?(.*)$/);
    if (mm) fm[mm[1]] = mm[2].replace(/^["']|["']$/g, '');
  }
  return fm;
}

function checkPrdVault() {
  console.log('PRDs (vault — frontmatter)');
  if (!fs.existsSync(VAULT_PRD_DIR)) return fail('docs/brain/20-PRDs ausente');
  const notes = readdirSafe(VAULT_PRD_DIR).filter((f) => /^prd-\d+.*\.md$/.test(f));
  if (!notes.length) return fail('docs/brain/20-PRDs sem notas prd-*.md');
  const ids = new Map();
  for (const f of notes) {
    const fm = parseFm(fs.readFileSync(path.join(VAULT_PRD_DIR, f), 'utf8'));
    if (!fm.id) fail(`${f}: frontmatter sem id`);
    if (!PRD_STATUS.has(fm.status)) fail(`${f}: status inválido "${fm.status ?? '?'}"`);
    if (!fm.titulo) fail(`${f}: frontmatter sem titulo`);
    if (fm.id) {
      if (ids.has(fm.id)) fail(`id duplicado ${fm.id} (${ids.get(fm.id)} e ${f})`);
      else ids.set(fm.id, f);
    }
  }
  ok(`${notes.length} PRDs com frontmatter válido`);
}

// ── Wiki (en) ──────────────────────────────────────────────────────────

function checkWiki() {
  console.log('Wiki (en)');
  const en = mdFiles(WIKI_DIR).filter((f) => f !== '_Sidebar.md');
  if (en.length === 0) {
    fail('docs/wiki/ não tem páginas');
    return;
  }
  ok(`${en.length} páginas`);
}

// ── Site (GitHub Pages) ────────────────────────────────────────────────

const SITE_DIR = path.join(REPO, 'site');

/** Links locais (`href`/`src` relativos) de um HTML. */
function localLinks(html) {
  const out = [];
  for (const m of html.matchAll(/(?:href|src)\s*=\s*"([^"]+)"/g)) {
    const url = m[1].trim();
    if (/^(https?:|mailto:|tel:|#|data:|\/\/|\/)/.test(url)) continue;
    out.push(url.split('#')[0].split('?')[0]);
  }
  return out;
}

/**
 * Valida a landing page publicada no GitHub Pages: SEO técnico mínimo, links
 * locais, `robots.txt` permissivo e `sitemap.xml` coerentes com a URL canônica
 * (`SITE_URL`, fonte única em `brain-build.cjs`) e a versão do `package.json`.
 */
function checkSite() {
  console.log('Site (GitHub Pages)');
  const { SITE_URL } = require('./brain-build.cjs');
  const index = path.join(SITE_DIR, 'index.html');
  if (!fs.existsSync(index)) return fail('site/index.html ausente');
  const html = fs.readFileSync(index, 'utf8');
  const problems = [];

  const required = [
    [/<title>[^<]{15,}<\/title>/i, 'title'],
    [/<meta\s+name="description"\s+content="[^"]{40,}"/i, 'meta description'],
    [/property="og:title"/i, 'og:title'],
    [/property="og:description"/i, 'og:description'],
    [/property="og:url"/i, 'og:url'],
    [/property="og:image"/i, 'og:image'],
    [/name="twitter:card"/i, 'twitter:card'],
    [/application\/ld\+json/i, 'JSON-LD'],
    [/<html lang="[a-z-]+"/i, 'html lang'],
  ];
  for (const [re, label] of required) if (!re.test(html)) problems.push(`index.html sem ${label}`);
  if (!html.includes(`<link rel="canonical" href="${SITE_URL}"`)) {
    problems.push('index.html sem canonical para a URL do site');
  }
  if (/\{\{\s*[A-Z0-9_]+\s*\}\}/.test(html)) {
    problems.push('index.html com token {{...}} não resolvido');
  }

  const version = JSON.parse(fs.readFileSync(path.join(REPO, 'package.json'), 'utf8')).version;
  if (!html.includes(`"softwareVersion": "${version}"`)) {
    problems.push(`softwareVersion de index.html ≠ package.json (${version})`);
  }

  const htmls = [index];
  const fourOhFour = path.join(SITE_DIR, '404.html');
  if (fs.existsSync(fourOhFour)) htmls.push(fourOhFour);
  for (const file of htmls) {
    for (const rel of localLinks(fs.readFileSync(file, 'utf8'))) {
      if (!fs.existsSync(path.join(SITE_DIR, rel))) {
        problems.push(`${path.basename(file)}: link local quebrado "${rel}"`);
      }
    }
  }

  const robots = path.join(SITE_DIR, 'robots.txt');
  if (!fs.existsSync(robots)) problems.push('site/robots.txt ausente');
  else {
    const text = fs.readFileSync(robots, 'utf8');
    if (/^\s*Disallow:\s*\/\s*$/im.test(text)) problems.push('robots.txt bloqueia o site');
    if (!text.includes(`${SITE_URL}sitemap.xml`)) {
      problems.push('robots.txt não aponta para o sitemap canônico');
    }
  }

  const sitemap = path.join(SITE_DIR, 'sitemap.xml');
  if (!fs.existsSync(sitemap)) problems.push('site/sitemap.xml ausente');
  else if (!fs.readFileSync(sitemap, 'utf8').includes(`<loc>${SITE_URL}</loc>`)) {
    problems.push('sitemap.xml não lista a URL canônica');
  }

  // Documentação pública (PRD-97): site/docs/** com SEO mínimo, links locais e
  // presença no sitemap.
  const docsDir = path.join(SITE_DIR, 'docs');
  const docsIndex = path.join(docsDir, 'index.html');
  if (!fs.existsSync(docsIndex)) {
    problems.push('site/docs/index.html ausente');
  } else {
    const sitemapText = fs.existsSync(sitemap) ? fs.readFileSync(sitemap, 'utf8') : '';
    const docsPages = readdirSafe(docsDir).filter((name) => name.endsWith('.html'));
    for (const file of docsPages) {
      const page = path.join(docsDir, file);
      const text = fs.readFileSync(page, 'utf8');
      const expected = file === 'index.html' ? `${SITE_URL}docs/` : `${SITE_URL}docs/${file}`;
      if (!new RegExp(`<title>[^<]{3,}</title>`, 'i').test(text)) {
        problems.push(`docs/${file} sem title`);
      }
      if (!/<meta\s+name="description"\s+content="[^"]{20,}"/i.test(text)) {
        problems.push(`docs/${file} sem meta description`);
      }
      if (!/<h1[\s>]/i.test(text)) problems.push(`docs/${file} sem h1`);
      if (!text.includes(`<link rel="canonical" href="${expected}"`)) {
        problems.push(`docs/${file} sem canonical ${expected}`);
      }
      if (!sitemapText.includes(`<loc>${expected}</loc>`)) {
        problems.push(`docs/${file} ausente no sitemap.xml`);
      }
      const siteRoot = path.resolve(SITE_DIR);
      for (const rel of localLinks(text)) {
        const target = path.resolve(path.dirname(page), rel);
        const inside = target === siteRoot || target.startsWith(`${siteRoot}${path.sep}`);
        if (!inside || !fs.existsSync(target)) {
          problems.push(`docs/${file}: link local quebrado "${rel}"`);
        }
      }
    }
  }

  // Arquivos de verificação do Google Search Console (`google<token>.html`).
  for (const f of readdirSafe(SITE_DIR).filter((n) => /^google[0-9a-f]+\.html$/i.test(n))) {
    const text = fs.readFileSync(path.join(SITE_DIR, f), 'utf8').trim();
    if (text !== `google-site-verification: ${f}`) {
      problems.push(`${f}: conteúdo de verificação do Google inválido`);
    }
  }

  if (problems.length) for (const p of problems) fail(p);
  else ok('landing page indexável, robots.txt, sitemap.xml e site/docs coerentes');
}

// ── Strings de UI hardcoded (aviso, PRD-89) ────────────────────────────

function checkHardcodedStrings() {
  console.log('Strings de UI hardcoded (aviso)');
  try {
    const { scan, loadAllowlist, isAllowed } = require('./scrape-strings.cjs');
    const pending = scan(REPO).filter((f) => !isAllowed(f, loadAllowlist(REPO)));
    if (!pending.length) return ok('nenhuma string nova fora de t()');
    for (const f of pending.slice(0, 10)) {
      console.log(`  ⚠ ${f.file}:${f.line} ${JSON.stringify(f.text)}`);
    }
    if (pending.length > 10) console.log(`  … +${pending.length - 10} achado(s)`);
  } catch (e) {
    console.log(`  ⚠ scanner indisponível: ${e instanceof Error ? e.message : String(e)}`);
  }
}

// ── main ───────────────────────────────────────────────────────────────

checkReadme();
checkHardcodedStrings();
checkMarketplace();
checkPrd();
checkPrdVault();
checkWiki();
checkSite();

// Fidelidade código↔docs (settings, comandos, módulos, versão, PRDs, obsoletos).
console.log('Fidelidade código ↔ documentação');
try {
  const { checkFidelity } = require('./docs-fidelity.cjs');
  const problems = checkFidelity();
  if (problems.length) {
    for (const p of problems) fail(p);
  } else {
    ok('documentação fiel ao código (settings/comandos/módulos/versão/PRDs)');
  }
} catch (e) {
  fail(`docs-fidelity.cjs falhou: ${e.message}`);
}

if (errors) {
  console.log(`\n${errors} inconsistência(s) de documentação.`);
  process.exit(1);
}
console.log('\nOK: documentação consistente.');

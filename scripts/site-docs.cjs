#!/usr/bin/env node
// Gera a documentação pública em site/docs/ a partir do wiki gerado
// (docs/wiki/**, canônico no vault 70-Wiki). PURO em relação ao vscode.
//
// Uso: node scripts/site-docs.cjs [check]
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const MarkdownIt = require('markdown-it');

const REPO = path.resolve(__dirname, '..');
const WIKI = path.join(REPO, 'docs', 'wiki');
const OUT = path.join(REPO, 'site', 'docs');
const VAULT_WIKI = path.join(REPO, 'docs', 'brain', '70-Wiki');
const LANDING = path.join(REPO, 'docs', 'brain', '80-Site', 'Landing page (site).md');
const SITE_URL = 'https://thepaneb.github.io/vscode-utplsql/';
const GITHUB = 'https://github.com/thepaneb/vscode-utplsql/blob/main/';

const md = new MarkdownIt({ html: true, linkify: true, typographer: false });
const navMd = new MarkdownIt({ html: false, linkify: false, typographer: false });

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripFrontmatter(text) {
  const match = String(text).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  return match ? String(text).slice(match[0].length) : String(text);
}

function frontmatterValue(text, key) {
  const match = String(text).match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return undefined;
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(new RegExp(`^${key}:\\s*(.*)$`));
    if (kv) return kv[1].trim().replace(/^["']|["']$/g, '');
  }
  return undefined;
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^\w]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function pageFor(base) {
  return base === 'Home' ? 'index.html' : `${base}.html`;
}

/** Links wiki/markdown → páginas do site; links de repo → GitHub. */
function rewriteHref(href) {
  if (!href) return href;
  if (/^(https?:|mailto:|tel:|#|data:|\/\/|\/)/.test(href)) return href;
  const hashIdx = href.indexOf('#');
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : '';
  let target = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
  if (!target) return href;
  if (target.startsWith('../../prd/')) {
    return `${GITHUB}docs/${target.slice('../../'.length)}${hash}`;
  }
  if (target.startsWith('../../')) return GITHUB + target.replace(/^\.\.\/\.\.\//, '');
  if (target.startsWith('../')) return href;
  target = target.replace(/\.md$/, '');
  target = target.replace(/^\.\//, '');
  if (target === 'README' || target === 'README.md') return '../' + hash;
  if (target === 'Home') return `index.html${hash}`;
  if (target.endsWith('.html')) return `${target}${hash}`;
  if (!target.includes('/')) return `${target}.html${hash}`;
  return `${target}${hash}`;
}

md.renderer.rules.link_open = (tokens, idx, options, _env, self) => {
  const href = tokens[idx].attrGet('href');
  if (href) tokens[idx].attrSet('href', rewriteHref(href));
  return self.renderToken(tokens, idx, options);
};
md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const src = tokens[idx].attrGet('src');
  if (src && src.startsWith('images/')) {
    const wikiDir = env?.wikiDir ?? WIKI;
    if (!fs.existsSync(path.join(wikiDir, src))) {
      const alt = tokens[idx].content || tokens[idx].attrGet('alt') || 'imagem indisponível';
      return `<span class="missing-image">[${escapeHtml(alt)}]</span>`;
    }
  }
  return self.renderToken(tokens, idx, options);
};
md.renderer.rules.heading_open = (tokens, idx, options, _env, self) => {
  const inline = tokens[idx + 1];
  const id = inline ? slugify(inline.content) : '';
  if (id) tokens[idx].attrSet('id', id);
  return self.renderToken(tokens, idx, options);
};

function inlineText(tokens) {
  let out = '';
  for (const token of tokens) {
    if (token.type === 'text' || token.type === 'code_inline' || token.type === 'image') {
      out += token.content;
    } else if (token.type === 'softbreak' || token.type === 'hardbreak') {
      out += ' ';
    }
  }
  return out;
}

function blockText(tokens) {
  const parts = [];
  for (const token of tokens) {
    if (token.type === 'inline') parts.push(inlineText(token.children ?? []));
  }
  return parts.join(' ');
}

function firstParagraph(markdown) {
  for (const block of markdown.split(/\r?\n\r?\n/)) {
    const source = block.replace(/^#{1,6}\s+.*$/gm, '');
    const text = blockText(md.parse(source, {})).replace(/\s+/g, ' ').trim();
    if (text.length > 20) return text.slice(0, 160);
  }
  return 'utPLSQL Test Runner documentation';
}

function layout({ title, description, body, nav, canonical }) {
  return `<!doctype html>
<!-- GENERATED FROM docs/wiki — DO NOT EDIT -->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} — utPLSQL Test Runner</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" href="../favicon.png" sizes="128x128" type="image/png" />
  <link rel="stylesheet" href="docs.css" />
</head>
<body>
  <header class="top">
    <a class="brand" href="../">utPLSQL Test Runner</a>
    <a class="muted" href="https://github.com/thepaneb/vscode-utplsql">GitHub</a>
  </header>
  <div class="shell">
    <aside class="nav"><p><a href="index.html">Documentation home</a></p>${nav}</aside>
    <main class="doc">${body}</main>
  </div>
  <footer class="foot">Generated from the project vault · <a href="../">home</a></footer>
</body>
</html>
`;
}

const CSS = `:root{color-scheme:light dark;--fg:#1f2328;--muted:#59636e;--bg:#fff;--panel:#f6f8fa;--line:#d1d9e0;--accent:#0969da}@media(prefers-color-scheme:dark){:root{--fg:#e6edf3;--muted:#9198a1;--bg:#0d1117;--panel:#161b22;--line:#30363d;--accent:#4493f8}}*{box-sizing:border-box}body{margin:0;color:var(--fg);background:var(--bg);font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.top{display:flex;justify-content:space-between;align-items:center;padding:.9rem 1.25rem;border-bottom:1px solid var(--line);background:var(--panel)}.brand{font-weight:700;color:var(--fg);text-decoration:none}.muted{color:var(--muted);text-decoration:none}.shell{display:grid;grid-template-columns:260px minmax(0,1fr);gap:2rem;max-width:1180px;margin:0 auto;padding:1.5rem 1.25rem}.nav{position:sticky;top:1rem;align-self:start;font-size:.9rem}.nav ul{list-style:none;padding-left:1rem;margin:.25rem 0}.nav>ul{padding-left:0}.nav a{color:var(--accent);text-decoration:none}.nav a:hover{text-decoration:underline}.doc{min-width:0}.doc h1,.doc h2,.doc h3{line-height:1.25}.doc h1{margin-top:0}.doc img{max-width:100%;height:auto}.doc table{border-collapse:collapse;width:100%;display:block;overflow:auto}.doc th,.doc td{border:1px solid var(--line);padding:.35rem .6rem;text-align:left}.doc code{background:var(--panel);padding:.15rem .3rem;border-radius:4px}.doc pre{background:var(--panel);padding:1rem;overflow:auto;border-radius:6px}.doc pre code{padding:0;background:none}.doc blockquote{border-left:4px solid var(--line);margin:0;padding-left:1rem;color:var(--muted)}.doc a{color:var(--accent)}.missing-image{color:var(--muted);font-style:italic}.foot{border-top:1px solid var(--line);color:var(--muted);text-align:center;padding:1.5rem;font-size:.9rem}@media(max-width:800px){.shell{display:block}.nav{position:static;margin-bottom:1.5rem}.top{padding:.75rem 1rem}}`;

function sitemap(pages, landingDate) {
  const rows = [
    `  <url><loc>${SITE_URL}</loc><lastmod>${landingDate}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>`,
  ];
  for (const page of pages) {
    const loc = page.file === 'index.html' ? `${SITE_URL}docs/` : `${SITE_URL}docs/${page.file}`;
    rows.push(
      `  <url><loc>${loc}</loc><lastmod>${page.date}</lastmod><changefreq>monthly</changefreq><priority>${page.file === 'index.html' ? '0.9' : '0.7'}</priority></url>`,
    );
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join('\n')}\n</urlset>\n`;
}

function wikiPages(wikiDir = WIKI, vaultDir = VAULT_WIKI) {
  if (!fs.existsSync(wikiDir)) return [];
  return fs
    .readdirSync(wikiDir)
    .filter((name) => name.endsWith('.md') && name !== '_Sidebar.md')
    .sort()
    .map((name) => {
      const base = path.basename(name, '.md');
      const source = path.join(wikiDir, name);
      const vault = path.join(vaultDir, name);
      const body = stripFrontmatter(fs.readFileSync(source, 'utf8'));
      const title =
        (fs.existsSync(vault) ? frontmatterValue(fs.readFileSync(vault, 'utf8'), 'titulo') : '') ||
        base;
      const date =
        (fs.existsSync(vault)
          ? frontmatterValue(fs.readFileSync(vault, 'utf8'), 'verificado')
          : '') || '2026-01-01';
      return { base, file: pageFor(base), title, date, body, source };
    });
}

function copyImages(check, wikiDir = WIKI, outDir = OUT) {
  const src = path.join(wikiDir, 'images');
  const dst = path.join(outDir, 'images');
  if (!fs.existsSync(src)) return { changed: 0, drifted: 0, total: 0 };
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) files.push(full);
    }
  };
  walk(src);
  let changed = 0;
  let drifted = 0;
  for (const file of files) {
    const rel = path.relative(src, file);
    const target = path.join(dst, rel);
    const current = fs.existsSync(target) ? fs.readFileSync(target) : null;
    const desired = fs.readFileSync(file);
    if (current && current.equals(desired)) continue;
    if (check) {
      console.log(`[drift] site/docs/images/${rel}`);
      drifted++;
      continue;
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(file, target);
    changed++;
  }
  return { changed, drifted, total: files.length };
}

function run(check = false, options = {}) {
  const repo = options.repo ?? REPO;
  const out = path.join(repo, 'site', 'docs');
  const wiki = path.join(repo, 'docs', 'wiki');
  if (!fs.existsSync(wiki) || !fs.existsSync(path.join(repo, 'site', 'index.html'))) {
    console.log('docs/wiki ou site/index.html ausente — nada a gerar no site.');
    return { changed: 0, drifted: 0 };
  }
  const pages = wikiPages(wiki, path.join(repo, 'docs', 'brain', '70-Wiki'));
  const sidebarPath = path.join(wiki, '_Sidebar.md');
  const navBody = fs.existsSync(sidebarPath)
    ? stripFrontmatter(fs.readFileSync(sidebarPath, 'utf8'))
    : '- [Home](Home)';
  const nav = navMd
    .render(navBody.replace(/^<!--[\s\S]*?-->\s*/, ''))
    .replace(/<a href="([^"]+)"/g, (_m, href) => {
      return `<a href="${rewriteHref(href)}"`;
    });
  const landing = path.join(repo, 'docs', 'brain', '80-Site', 'Landing page (site).md');
  const landingSource = fs.existsSync(landing) ? fs.readFileSync(landing, 'utf8') : '';
  const landingDate = frontmatterValue(landingSource, 'verificado') || '2026-01-01';
  let changed = 0;
  let drifted = 0;

  const outputs = pages.map((page) => {
    const canonical =
      page.file === 'index.html' ? `${SITE_URL}docs/` : `${SITE_URL}docs/${page.file}`;
    const html = layout({
      title: page.title,
      description: firstParagraph(page.body),
      body: md.render(page.body, { wikiDir: wiki }),
      nav,
      canonical,
    });
    return { file: page.file, content: html, date: page.date };
  });
  outputs.push({ file: 'docs.css', content: CSS, date: landingDate });

  for (const item of outputs) {
    const target = path.join(out, item.file);
    const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
    if (current === item.content) continue;
    if (check) {
      console.log(`[drift] site/docs/${item.file}`);
      drifted++;
      continue;
    }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, item.content, 'utf8');
    changed++;
  }

  const sm = sitemap(
    outputs.filter((o) => o.file.endsWith('.html')),
    landingDate,
  );
  const smTarget = path.join(repo, 'site', 'sitemap.xml');
  const smCurrent = fs.existsSync(smTarget) ? fs.readFileSync(smTarget, 'utf8') : '';
  if (smCurrent !== sm) {
    if (check) {
      console.log('[drift] site/sitemap.xml');
      drifted++;
    } else {
      fs.writeFileSync(smTarget, sm, 'utf8');
      changed++;
    }
  }

  const images = copyImages(check, wiki, out);
  changed += images.changed;
  drifted += images.drifted;
  if (check) return { changed, drifted };
  return { changed, drifted };
}

/* c8 ignore start — entrada CLI; os testes cobrem run/rewriteHref/pageFor */
if (require.main === module) {
  const check = process.argv[2] === 'check';
  const result = run(check);
  if (check && result.drifted) {
    console.log(`\n${result.drifted} arquivo(s) do site com drift. Rode: npm run brain:build`);
    process.exit(1);
  }
  console.log(
    check
      ? `OK: site docs em sincronia (${result.changed} alteração(ões) não aplicada(s)).`
      : `OK: site docs (${result.changed} arquivo(s) atualizado(s)).`,
  );
}
/* c8 ignore stop */

module.exports = { run, rewriteHref, pageFor, firstParagraph, sitemap, SITE_URL };

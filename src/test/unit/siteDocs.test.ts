import './setup.js';
import assert from 'node:assert';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { test } from 'node:test';

const { firstParagraph, pageFor, rewriteHref, run, sitemap } =
  require('../../../scripts/site-docs.cjs') as {
    firstParagraph: (markdown: string) => string;
    pageFor: (base: string) => string;
    rewriteHref: (href: string) => string;
    run: (check?: boolean, options?: { repo?: string }) => { changed: number; drifted: number };
    sitemap: (pages: { file: string; date: string }[], landingDate: string) => string;
  };

test('site-docs: reescreve links wiki/markdown para páginas do site', () => {
  assert.strictEqual(rewriteHref('Quick-start'), 'Quick-start.html');
  assert.strictEqual(rewriteHref('Quick-start#setup'), 'Quick-start.html#setup');
  assert.strictEqual(rewriteHref('Quick-start.md'), 'Quick-start.html');
  assert.strictEqual(rewriteHref('Home'), 'index.html');
  assert.strictEqual(rewriteHref('README'), '../');
  assert.strictEqual(rewriteHref('images/x.png'), 'images/x.png');
  assert.strictEqual(rewriteHref('https://example.test/x'), 'https://example.test/x');
  assert.strictEqual(rewriteHref('#anchor'), '#anchor');
  assert.strictEqual(
    rewriteHref('../../prd/index.md'),
    'https://github.com/thepaneb/vscode-utplsql/blob/main/docs/prd/index.md',
  );
});

test('site-docs: helpers de página e descrição', () => {
  assert.strictEqual(pageFor('Home'), 'index.html');
  assert.strictEqual(pageFor('Quick-start'), 'Quick-start.html');
  assert.strictEqual(
    firstParagraph('# Título\n\nTexto **com** markup e [link](Page).'),
    'Texto com markup e link.',
  );
  assert.strictEqual(
    firstParagraph('Texto <script>alert(1)</script> e <!-- comentário --> fim.'),
    'Texto alert(1) e fim.',
  );
  assert.strictEqual(
    firstParagraph('Check the following:\n1. First item\n2. Second item'),
    'Check the following: First item Second item',
  );
  assert.strictEqual(
    firstParagraph('Use `code` e ![alt](x.png)\nna mesma linha com texto.'),
    'Use code e alt na mesma linha com texto.',
  );
  assert.strictEqual(
    firstParagraph('Primeira linha  \nSegunda linha com texto suficiente.'),
    'Primeira linha Segunda linha com texto suficiente.',
  );
});

test('site-docs: sitemap inclui home, docs e lastmod', () => {
  const xml = sitemap([{ file: 'index.html', date: '2026-01-01' }], '2026-02-02');
  assert.match(xml, /<loc>https:\/\/thepaneb.github.io\/vscode-utplsql\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/thepaneb.github.io\/vscode-utplsql\/docs\/<\/loc>/);
  assert.match(xml, /<lastmod>2026-02-02<\/lastmod>/);
});

test('site-docs: gera páginas, nav, imagens e sitemap; check é estável', () => {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'site-docs-'));
  try {
    const wiki = path.join(repo, 'docs', 'wiki');
    fs.mkdirSync(path.join(wiki, 'images'), { recursive: true });
    fs.mkdirSync(path.join(repo, 'docs', 'brain', '70-Wiki'), { recursive: true });
    fs.mkdirSync(path.join(repo, 'docs', 'brain', '80-Site'), { recursive: true });
    fs.mkdirSync(path.join(repo, 'site'), { recursive: true });
    fs.writeFileSync(path.join(repo, 'site', 'index.html'), '<!doctype html>');
    fs.writeFileSync(path.join(wiki, 'Home.md'), '# Home\n\nBem-vindo à documentação.');
    fs.writeFileSync(
      path.join(wiki, 'Page.md'),
      '# Página\n\nVeja [Home](Home).\n\n![a](images/a.png)',
    );
    fs.writeFileSync(path.join(wiki, 'Other.md'), '# Other\n\nOutra página com texto.');
    fs.writeFileSync(path.join(wiki, '_Sidebar.md'), '- [Home](Home)\n- [Página](Page)\n');
    fs.writeFileSync(path.join(wiki, 'images', 'a.png'), Buffer.from([1, 2, 3]));
    fs.writeFileSync(
      path.join(repo, 'docs', 'brain', '70-Wiki', 'Page.md'),
      '---\ntitulo: "Página de teste"\nverificado: 2026-03-04\n---\n',
    );
    fs.writeFileSync(
      path.join(repo, 'docs', 'brain', '70-Wiki', 'Other.md'),
      '---\nverificado: 2026-03-05\n---\n',
    );
    const landing = path.join(repo, 'docs', 'brain', '80-Site', 'Landing page (site).md');
    fs.writeFileSync(landing, '---\nverificado: 2026-03-01\n---\n');

    const first = run(false, { repo });
    assert.ok(first.changed > 0);
    const page = fs.readFileSync(path.join(repo, 'site', 'docs', 'Page.html'), 'utf8');
    assert.match(page, /<title>Página de teste — utPLSQL Test Runner<\/title>/);
    assert.match(page, /href="index.html"/);
    assert.match(page, /<img src="images\/a.png"/);
    assert.match(
      fs.readFileSync(path.join(repo, 'site', 'docs', 'Other.html'), 'utf8'),
      /<title>Other — utPLSQL Test Runner<\/title>/,
    );
    assert.match(
      fs.readFileSync(path.join(repo, 'site', 'sitemap.xml'), 'utf8'),
      /docs\/Page.html/,
    );

    const check = run(true, { repo });
    assert.strictEqual(check.drifted, 0);
    fs.writeFileSync(path.join(wiki, 'images', 'a.png'), Buffer.from([4, 5, 6]));
    assert.ok(run(true, { repo }).drifted > 0);
    fs.writeFileSync(landing, '---\nverificado: 2026-04-01\n---\n');
    assert.ok(run(true, { repo }).drifted > 0);
    fs.appendFileSync(path.join(wiki, 'Page.md'), '\n\nMudou.');
    assert.ok(run(true, { repo }).drifted > 0);
  } finally {
    fs.rmSync(repo, { recursive: true, force: true });
  }
});

test('site-docs: sem docs/wiki não gera nada', () => {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), 'site-docs-empty-'));
  try {
    assert.deepStrictEqual(run(false, { repo }), { changed: 0, drifted: 0 });
  } finally {
    fs.rmSync(repo, { recursive: true, force: true });
  }
});

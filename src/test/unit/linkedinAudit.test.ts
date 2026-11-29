import './setup.js';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const {
  audit,
  checkArticles,
  checkParity,
  checkPost,
  checkState,
  main,
  parseArgs,
  parsePngSize,
  parsePostMeta,
} = require('../../../scripts/linkedin-audit.cjs') as {
  audit: (o?: { linkedinDir?: string }) => {
    errors: string[];
    warnings: string[];
    stats: {
      ptPosts: number;
      enPosts: number;
      publishedPt: number;
      publishedEn: number;
      articles: number;
      publishedArticles: number;
    };
  };
  checkArticles: (linkedinDir: string) => { errors: string[]; warnings: string[] };
  checkParity: (pt: string[], en: string[]) => { errors: string[]; warnings: string[] };
  checkPost: (
    text: string,
    o: { file: string; lang: string; imageSize?: { width: number; height: number } },
  ) => { errors: string[]; warnings: string[] };
  checkState: (
    state: unknown,
    o: { lang: string; baseDir: string; linkedinDir: string; label: string },
  ) => { errors: string[]; warnings: string[] };
  main: (
    argv?: string[],
    deps?: { linkedinDir?: string; exists?: (p: string) => boolean },
  ) => Promise<number>;
  parseArgs: (argv: string[]) => { warn: boolean };
  parsePngSize: (buffer: Buffer) => { width: number; height: number } | undefined;
  parsePostMeta: (text: string) => {
    image?: string;
    firstLine: string;
    hasHashtags: boolean;
    links: string[];
    length: number;
  };
};

const LINKS = [
  'https://thepaneb.github.io/vscode-utplsql/',
  'https://github.com/thepaneb/vscode-utplsql',
  'https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql',
];

function write(file: string, content: string | Buffer): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function png(width: number, height: number): Buffer {
  const buffer = Buffer.alloc(24);
  buffer.writeUInt32BE(0x89504e47, 0);
  buffer.writeUInt32BE(0x0d0a1a0a, 4);
  buffer.writeUInt32BE(width, 16);
  buffer.writeUInt32BE(height, 20);
  return buffer;
}

function post(
  overrides: { image?: string; links?: string[]; hashtags?: string; hook?: string } = {},
): string {
  const image = overrides.image ?? '../assets/01-demo.png';
  const hashtags = overrides.hashtags ?? '#Oracle #PLSQL';
  return `${overrides.hook ?? '🔍 Rodar teste sem sair do código.'}

![Demo](${image})

Um post de exemplo.

${(overrides.links ?? LINKS).join('\n')}

${hashtags}
`;
}

function fixture(): { linkedinDir: string; cleanup: () => void } {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-linkedin-audit-'));
  const linkedinDir = path.join(root, 'docs', 'linkedin');
  write(path.join(linkedinDir, 'features', '01-demo.md'), post());
  write(
    path.join(linkedinDir, 'en', 'features', '01-demo.md'),
    post({ image: '../../assets/01-demo-en.png' }),
  );
  write(path.join(linkedinDir, 'assets', '01-demo.png'), png(1200, 627));
  write(path.join(linkedinDir, 'assets', '01-demo-en.png'), png(1200, 627));
  write(
    path.join(linkedinDir, 'published.json'),
    JSON.stringify({
      version: 1,
      posts: {
        'features/01-demo': {
          lang: 'en',
          status: 'published',
          publishedAt: '2026-11-28T10:00:00.000Z',
          image: 'assets/01-demo-en.png',
          postUrn: 'urn:li:share:1',
          url: 'https://www.linkedin.com/feed/update/urn:li:share:1/',
        },
      },
    }),
  );
  write(
    path.join(linkedinDir, 'published.pt.json'),
    JSON.stringify({
      version: 1,
      posts: {
        'features/01-demo': {
          lang: 'pt',
          status: 'published',
          publishedAt: '2026-11-28T11:00:00.000Z',
          image: 'assets/01-demo.png',
          postUrn: 'urn:li:share:2',
          url: 'https://www.linkedin.com/feed/update/urn:li:share:2/',
        },
      },
    }),
  );
  write(
    path.join(linkedinDir, 'articles', '01-demo', 'publicacao.md'),
    `# Publicação — artigo de teste

Status: **publicado no LinkedIn em 28/11/2026**.

Publicado: https://www.linkedin.com/pulse/demo/

Crédito: Gil · Legenda: capa de teste.

| Capa | \`assets/capa.png\` |
`,
  );
  write(path.join(linkedinDir, 'articles', '01-demo', 'assets', 'capa.png'), png(1200, 644));
  write(path.join(linkedinDir, 'articles', '01-demo', 'artigo-pt.md'), LINKS.join('\n'));
  return {
    linkedinDir,
    cleanup: () => fs.rmSync(root, { recursive: true, force: true }),
  };
}

test('parsePngSize: lê dimensões de um PNG válido', () => {
  assert.deepEqual(parsePngSize(png(1200, 627)), { width: 1200, height: 627 });
  assert.equal(parsePngSize(Buffer.alloc(4)), undefined);
  const invalid = png(1200, 627);
  invalid.writeUInt32BE(0, 0);
  assert.equal(parsePngSize(invalid), undefined);
});

test('parsePostMeta: extrai imagem, links, hashtags e primeira linha', () => {
  const meta = parsePostMeta(post());
  assert.equal(meta.image, '../assets/01-demo.png');
  assert.equal(meta.firstLine, '🔍 Rodar teste sem sair do código.');
  assert.equal(meta.hasHashtags, true);
  assert.deepEqual(meta.links, LINKS);
  assert.ok(meta.length > 0);
});

test('checkPost: post PT válido não gera problemas', () => {
  const result = checkPost(post(), {
    file: 'features/01-demo.md',
    lang: 'pt',
    imageSize: { width: 1200, height: 627 },
  });
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.warnings, []);
});

test('checkPost: links, hashtags, imagem, card e limite são erros', () => {
  const result = checkPost(post({ links: [LINKS[0]], hashtags: '', image: '' }), {
    file: 'features/01-demo.md',
    lang: 'en',
    imageSize: undefined,
  });
  assert.ok(result.errors.some((e) => e.includes('link fixo ausente')));
  assert.ok(result.errors.some((e) => e.includes('hashtags ausentes')));
  assert.ok(result.errors.some((e) => e.includes('imagem/card ausente')));
  assert.ok(result.errors.some((e) => e.includes('card ausente ou ilegível')));

  const big = `${post()}${'x'.repeat(3100)}`;
  const tooBig = checkPost(big, {
    file: 'features/01-demo.md',
    lang: 'en',
    imageSize: { width: 1200, height: 627 },
  });
  assert.ok(tooBig.errors.some((e) => e.includes('limite 3000')));

  const wrongSize = checkPost(post(), {
    file: 'features/01-demo.md',
    lang: 'en',
    imageSize: { width: 800, height: 400 },
  });
  assert.ok(wrongSize.errors.some((e) => e.includes('800x400')));
});

test('checkPost: avisos de emoji, rótulo PT e termo obsoleto', () => {
  const noEmoji = checkPost(post({ hook: 'Rodar teste.' }), {
    file: 'features/01-demo.md',
    lang: 'en',
    imageSize: { width: 1200, height: 627 },
  });
  assert.ok(noEmoji.warnings.some((w) => w.includes('gancho sem emoji')));

  const stale = checkPost(`${post()}\nRun with Coverage\n`, {
    file: 'features/01-demo.md',
    lang: 'pt',
    imageSize: { width: 1200, height: 627 },
  });
  assert.ok(stale.warnings.some((w) => w.includes('Run with Coverage')));

  const obsolete = checkPost(`${post()}\ntype_mapping\n`, {
    file: 'features/01-demo.md',
    lang: 'en',
    imageSize: { width: 1200, height: 627 },
  });
  assert.ok(obsolete.errors.some((e) => e.includes('termo obsoleto')));
});

test('checkParity: exige o mesmo número nos dois idiomas', () => {
  assert.deepEqual(checkParity(['01-a.md', '02-b.md'], ['01-a.md', '02-b.md']).errors, []);
  assert.ok(checkParity(['01-a.md', '02-b.md'], ['01-a.md']).errors.some((e) => e.includes('02')));
  assert.ok(
    checkParity(['01-a.md', '01-b.md'], ['01-a.md']).errors.some((e) => e.includes('duplicado')),
  );
  assert.ok(checkParity(['README.md'], []).warnings.some((w) => w.includes('prefixo')));
});

test('checkState: valida arquivo, URN, URL, data e imagem', () => {
  const { linkedinDir, cleanup } = fixture();
  try {
    const state = JSON.parse(fs.readFileSync(path.join(linkedinDir, 'published.json'), 'utf8'));
    const ok = checkState(state, {
      lang: 'en',
      baseDir: path.join(linkedinDir, 'en'),
      linkedinDir,
      label: 'EN',
    });
    assert.deepEqual(ok.errors, []);

    const missing = checkState(
      { posts: { 'features/99-x': { status: 'published' } } },
      { lang: 'en', baseDir: path.join(linkedinDir, 'en'), linkedinDir, label: 'EN' },
    );
    assert.ok(missing.errors.some((e) => e.includes('arquivo ausente')));
    assert.ok(missing.errors.some((e) => e.includes('postUrn')));
    assert.ok(missing.errors.some((e) => e.includes('URL')));
    assert.ok(missing.errors.some((e) => e.includes('publishedAt')));

    const badImage = checkState(
      {
        posts: {
          'features/01-demo': {
            status: 'published',
            postUrn: 'urn:li:share:1',
            url: 'https://www.linkedin.com/x',
            publishedAt: '2026-11-28T10:00:00.000Z',
            image: 'assets/nope.png',
          },
        },
      },
      { lang: 'en', baseDir: path.join(linkedinDir, 'en'), linkedinDir, label: 'EN' },
    );
    assert.ok(badImage.errors.some((e) => e.includes('imagem ausente')));

    const pending = checkState(
      { posts: { 'features/01-demo': { status: 'failed' } } },
      { lang: 'en', baseDir: path.join(linkedinDir, 'en'), linkedinDir, label: 'EN' },
    );
    assert.ok(pending.warnings.some((w) => w.includes('falha')));

    assert.ok(
      checkState(undefined, {
        lang: 'pt',
        baseDir: linkedinDir,
        linkedinDir,
        label: 'PT',
      }).warnings.some((w) => w.includes('não encontrado')),
    );
    assert.ok(
      checkState(
        { invalid: true },
        {
          lang: 'pt',
          baseDir: linkedinDir,
          linkedinDir,
          label: 'PT',
        },
      ).errors.some((e) => e.includes('JSON inválido')),
    );
  } finally {
    cleanup();
  }
});

test('checkArticles: valida status, URL, crédito/legenda, capa e imagens', () => {
  const { linkedinDir, cleanup } = fixture();
  try {
    assert.deepEqual(checkArticles(linkedinDir).errors, []);

    const pub = path.join(linkedinDir, 'articles', '01-demo', 'publicacao.md');
    fs.writeFileSync(pub, 'Status: **publicado**\n\nSem crédito.\n');
    const broken = checkArticles(linkedinDir);
    assert.ok(broken.errors.some((e) => e.includes('URL "Publicado:"')));
    assert.ok(broken.errors.some((e) => e.includes('crédito/legenda')));

    fs.writeFileSync(pub, '# Draft\n\n**Crédito:** x · **Legenda:** y\n\n`assets/nope.png`\n');
    const draft = checkArticles(linkedinDir);
    assert.ok(draft.errors.some((e) => e.includes('imagem ausente')));
    assert.ok(draft.warnings.some((w) => w.includes('rascunho sem crédito/legenda')) === false);

    fs.writeFileSync(
      pub,
      'Status: **publicado**\n\nPublicado: https://www.linkedin.com/pulse/demo/\n\nCrédito: x · Legenda: y\n',
    );
    fs.rmSync(path.join(linkedinDir, 'articles', '01-demo', 'assets', 'capa.png'));
    const noCover = checkArticles(linkedinDir);
    assert.ok(noCover.errors.some((e) => e.includes('capa ausente')));
  } finally {
    cleanup();
  }
});

test('checkArticles: capa com dimensão errada e markdown sem links', () => {
  const { linkedinDir, cleanup } = fixture();
  try {
    write(path.join(linkedinDir, 'articles', '01-demo', 'assets', 'capa.png'), png(1200, 627));
    fs.writeFileSync(path.join(linkedinDir, 'articles', '01-demo', 'artigo-pt.md'), 'sem links');
    const result = checkArticles(linkedinDir);
    assert.ok(result.errors.some((e) => e.includes('1200x627')));
    assert.equal(result.warnings.filter((w) => w.includes('link fixo')).length, 3);
  } finally {
    cleanup();
  }
});

test('audit: fixture válida passa e conta publicados', () => {
  const { linkedinDir, cleanup } = fixture();
  try {
    const result = audit({ linkedinDir });
    assert.deepEqual(result.errors, []);
    assert.deepEqual(result.warnings, []);
    assert.deepEqual(result.stats, {
      ptPosts: 1,
      enPosts: 1,
      publishedPt: 1,
      publishedEn: 1,
      articles: 1,
      publishedArticles: 1,
    });
  } finally {
    cleanup();
  }
});

test('audit: estado JSON inválido é reportado', () => {
  const { linkedinDir, cleanup } = fixture();
  try {
    fs.writeFileSync(path.join(linkedinDir, 'published.json'), '{invalido');
    const result = audit({ linkedinDir });
    assert.ok(result.errors.some((e) => e.includes('JSON inválido')));
  } finally {
    cleanup();
  }
});

test('audit: sem features avisa', () => {
  const { linkedinDir, cleanup } = fixture();
  try {
    fs.rmSync(path.join(linkedinDir, 'features'), { recursive: true, force: true });
    fs.rmSync(path.join(linkedinDir, 'en', 'features'), { recursive: true, force: true });
    const result = audit({ linkedinDir });
    assert.ok(result.warnings.some((w) => w.includes('nenhum post')));
  } finally {
    cleanup();
  }
});

test('audit: sem artigos não quebra', () => {
  const { linkedinDir, cleanup } = fixture();
  try {
    fs.rmSync(path.join(linkedinDir, 'articles'), { recursive: true, force: true });
    const result = audit({ linkedinDir });
    assert.equal(result.stats.articles, 0);
    assert.equal(result.stats.publishedArticles, 0);
  } finally {
    cleanup();
  }
});

test('main: SKIP sem docs/linkedin, 1 com erro e 0 com --warn', async () => {
  const skip = await main([], { linkedinDir: path.join(os.tmpdir(), 'nao-existe-linkedin') });
  assert.equal(skip, 0);

  const { linkedinDir, cleanup } = fixture();
  try {
    assert.equal(await main([], { linkedinDir }), 0);
    fs.writeFileSync(path.join(linkedinDir, 'features', '01-demo.md'), post({ links: [] }));
    assert.equal(await main([], { linkedinDir }), 1);
    assert.equal(await main(['--warn'], { linkedinDir }), 0);
    assert.equal(await main(['--nope'], { linkedinDir }), 2);
  } finally {
    cleanup();
  }
});

test('parseArgs: --warn e --check', () => {
  assert.equal(parseArgs([]).warn, false);
  assert.equal(parseArgs(['--check']).warn, false);
  assert.equal(parseArgs(['--warn']).warn, true);
  assert.throws(() => parseArgs(['--nope']), /desconhecida/);
});

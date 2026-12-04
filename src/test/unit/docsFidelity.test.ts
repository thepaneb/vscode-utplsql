import './setup.js';
import assert from 'node:assert';
import { spawnSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { test } from 'node:test';

// Testa o script scripts/docs-fidelity.cjs (checagens de fidelidade código↔docs).
// Requer o módulo via require (CJS) para injetar conteúdo nos cenários.
const {
  checkFidelity,
  checkSemanticDrift,
  checkStaleReferences,
  realSettings,
  realCommands,
  commandTitleFragments,
  srcModules,
  pkgVersion,
  listCompletedPrds,
} = require('../../../scripts/docs-fidelity.cjs') as {
  checkFidelity: (o?: Record<string, unknown>) => string[];
  checkSemanticDrift: (o?: Record<string, unknown>) => string[];
  checkStaleReferences: (o?: Record<string, unknown>) => string[];
  realSettings: () => string[];
  realCommands: () => string[];
  commandTitleFragments: () => { id: string; title: string }[];
  srcModules: () => string[];
  pkgVersion: () => string;
  listCompletedPrds: () => string[];
};

function writeFixture(file: string, content: string): void {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, 'utf8');
}

test('docs-fidelity: o repositório atual é fiel (nenhum problema)', () => {
  assert.deepStrictEqual(checkFidelity(), []);
});

test('docs-fidelity semântica: repositório atual sem claims obsoletas', () => {
  assert.deepStrictEqual(checkSemanticDrift(), []);
});

test('docs-fidelity semântica: detecta badge Node 22 e Oracle 12.2', () => {
  const problems = checkSemanticDrift({
    files: {
      'README.md':
        'VS Code 1.125+ (Node 24). badge/node-22- badge/VS%20Code-1.125%2B TypeScript-7- Oracle-12.2%2B node-oracledb 26',
    },
    pkg: {
      version: '0.19.0',
      engines: { vscode: '^1.125.0', node: '>=24.0.0' },
      devDependencies: { typescript: '^7.0.2' },
      dependencies: { oracledb: '^26.0.0' },
    },
  });
  assert.ok(problems.some((problem) => problem.includes('badge de Node')));
  assert.ok(problems.some((problem) => problem.includes('badge de Oracle')));
});

test('docs-fidelity semântica: detecta node-oracledb 7 no README', () => {
  const problems = checkSemanticDrift({
    files: {
      'README.md':
        'VS Code 1.125+ (Node 24). badge/node-24- VS%20Code-1.125%2B TypeScript-7- Oracle-12.1%2B node-oracledb 7',
    },
    pkg: {
      version: '0.19.0',
      engines: { vscode: '^1.125.0', node: '>=24.0.0' },
      devDependencies: { typescript: '^7.0.2' },
      dependencies: { oracledb: '^26.0.0' },
    },
  });
  assert.ok(problems.some((problem) => problem.includes('driver Oracle antigo')));
  assert.ok(problems.some((problem) => problem.includes('major do node-oracledb')));
});

test('docs-fidelity semântica: detecta piso Oracle 12.2 no site', () => {
  const problems = checkSemanticDrift({
    files: {
      'site/index.html':
        'VS Code 1.125+ · Oracle Database 12.2 or newer in thin mode · "softwareVersion": "0.19.0"',
    },
    pkg: {
      version: '0.19.0',
      engines: { vscode: '^1.125.0', node: '>=24.0.0' },
      devDependencies: { typescript: '^7.0.2' },
      dependencies: { oracledb: '^26.0.0' },
    },
  });
  assert.ok(problems.some((problem) => problem.includes('piso Oracle thin')));
});

test('docs-fidelity: detecta setting ausente no README', () => {
  const problems = checkFidelity({ settings: ['utplsql.inexistente'], readme: 'nada aqui' });
  assert.ok(problems.some((p) => p.includes('utplsql.inexistente')));
});

test('docs-fidelity: detecta setting ausente na wiki Configuration', () => {
  const problems = checkFidelity({
    settings: ['utplsql.paraWiki'],
    readme: 'utplsql.paraWiki',
    wikiConfiguration: 'nada aqui',
    readmeVariants: [],
  });
  assert.ok(problems.some((p) => p.includes('utplsql.paraWiki') && p.includes('Configuration')));
});

test('docs-fidelity: setting fantasma na tabela é reportada (bidirecional)', () => {
  const problems = checkFidelity({
    settings: ['utplsql.real'],
    readme: '| `utplsql.ghost` | `x` | y |',
    wikiConfiguration: '| `utplsql.ghost` | `x` | y |',
    readmeVariants: [],
  });
  assert.ok(problems.some((p) => p.includes('utplsql.ghost') && p.includes('não existe')));
});

test('docs-fidelity: valor de enum ausente na wiki é reportado', () => {
  const problems = checkFidelity({
    settings: [],
    commandTitles: [],
    commands: [],
    settingEnums: [{ id: 'demo.mode', values: ['thin'] }],
    readme: 'nada',
    wikiConfiguration: 'nada',
    readmeVariants: [],
  });
  assert.ok(problems.some((p) => p.includes('demo.mode') && p.includes('thin')));
});

test('docs-fidelity: comando ausente no README é reportado por ID', () => {
  const problems = checkFidelity({
    settings: [],
    commandTitles: [],
    commands: ['utplsql.comandoX'],
    wikiCommands: 'utplsql.comandoX',
    readme: 'nada',
    readmeVariants: [],
  });
  assert.ok(problems.some((p) => p.includes('utplsql.comandoX') && p.includes('README')));
});

test('docs-fidelity: detecta setting ausente numa variante de README', () => {
  const problems = checkFidelity({
    settings: ['utplsql.paraTestar'],
    readme: 'utplsql.paraTestar',
    readmeVariants: [{ name: 'zz-ZZ', text: 'sem a setting aqui' }],
  });
  assert.ok(
    problems.some((p) => p.includes('zz-ZZ') && p.includes('utplsql.paraTestar')),
    `esperava problema na variante: ${problems.join(' | ')}`,
  );
});

test('docs-fidelity: detecta termo obsoleto numa variante de README', () => {
  const problems = checkFidelity({
    settings: [],
    readme: 'ok',
    readmeVariants: [{ name: 'zz-ZZ', text: 'usa utplsql-source e coverageSourceArgs aqui' }],
  });
  assert.ok(
    problems.some((p) => p.includes('zz-ZZ') && p.includes('coverageSourceArgs')),
    `esperava termo obsoleto: ${problems.join(' | ')}`,
  );
});

test('docs-fidelity: detecta bullet de feature ausente na variante (PRD-91)', () => {
  const problems = checkFidelity({
    settings: [],
    readme: '### Features\n- 🧪 One\n- 🔍 Two\n\n## Installation',
    readmeVariants: [{ name: 'zz-ZZ', text: '### Features\n- 🧪 One\n\n## Instalação' }],
  });
  assert.ok(
    problems.some((p) => p.includes('zz-ZZ') && p.includes('bullets de feature')),
    `esperava bullet divergente: ${problems.join(' | ')}`,
  );
});

test('docs-fidelity: detecta tabela de Comandos ausente na variante (PRD-91)', () => {
  const problems = checkFidelity({
    settings: [],
    readme: '### Features\n- 🧪 One\n\n## Installation',
    readmeVariants: [{ name: 'zz-ZZ', text: '### Features\n- 🧪 One\n\n## Instalação' }],
  });
  assert.ok(
    problems.some((p) => p.includes('zz-ZZ') && p.includes('tabela de Comandos')),
    `esperava tabela de Comandos: ${problems.join(' | ')}`,
  );
});

test('docs-fidelity: detecta links de idioma ausentes na variante (PRD-91)', () => {
  const problems = checkFidelity({
    settings: [],
    readme: '### Features\n- 🧪 One\n\n## Installation',
    readmeVariants: [{ name: 'zz-ZZ', text: '### Features\n- 🧪 One\n\n## Instalação' }],
  });
  assert.ok(
    problems.some((p) => p.includes('zz-ZZ') && p.includes('links de idioma')),
    `esperava links ausentes: ${problems.join(' | ')}`,
  );
});

test('docs-fidelity: registro de locales incompleto é reportado (PRD-91)', () => {
  const problems = checkFidelity({
    settings: [],
    readme: '### Features\n- 🧪 One\n\n## Installation',
    readmeVariants: [],
    localeRegistry: '```json\n[{"code":"en","status":"ativo","revisor":"x","cobertura":"y"}]\n```',
  });
  assert.ok(
    problems.some((p) => p.includes('registro de locales sem entrada')),
    `esperava registro incompleto: ${problems.join(' | ')}`,
  );
});

test('docs-fidelity: bullet de feature extra na variante é reportado (PRD-91)', () => {
  const problems = checkFidelity({
    settings: [],
    readme: '### Features\n- 🧪 One\n\n## Installation',
    readmeVariants: [
      { name: 'zz-ZZ', text: '### Features\n- 🧪 One\n- 🔍 Extra\n\n## Instalação' },
    ],
  });
  assert.ok(problems.some((p) => p.includes('zz-ZZ') && p.includes('sobram')));
});

test('docs-fidelity: link de idioma desconhecido na variante é reportado (PRD-91)', () => {
  const problems = checkFidelity({
    settings: [],
    readme: '### Features\n- 🧪 One\n\n## Installation',
    readmeVariants: [
      { name: 'zz-ZZ', text: '### Features\n- 🧪 One\n\n## Instalação\n[xx](README.xx-XX.md)' },
    ],
  });
  assert.ok(
    problems.some((p) => p.includes('zz-ZZ') && p.includes('links de idioma desconhecidos')),
  );
});

test('docs-fidelity: registro de locales ausente/sem bloco/JSON inválido (PRD-91)', () => {
  const base = { settings: [], readme: '', readmeVariants: [], localeCodes: ['en'] };
  assert.ok(
    checkFidelity({ ...base, localeRegistry: '' }).some((p) =>
      p.includes('registro de locales ausente'),
    ),
  );
  assert.ok(
    checkFidelity({ ...base, localeRegistry: '# sem json' }).some((p) => p.includes('sem bloco')),
  );
  assert.ok(
    checkFidelity({ ...base, localeRegistry: '```json\n{\n```' }).some((p) =>
      p.includes('JSON inválido'),
    ),
  );
  assert.ok(
    checkFidelity({ ...base, localeRegistry: '```json\n{}\n```' }).some((p) =>
      p.includes('deve ser um array'),
    ),
  );
});

test('docs-fidelity: registro com entrada incompleta é reportado (PRD-91)', () => {
  const problems = checkFidelity({
    settings: [],
    readme: '',
    readmeVariants: [],
    localeCodes: ['en', 'zz'],
    localeRegistry:
      '```json\n[{"code":"en","status":"ativo","revisor":"x","cobertura":"y"},{"code":"zz","status":"ativo"}]\n```',
  });
  assert.ok(problems.some((p) => p.includes('entradas incompletas: zz')));
});

test('docs-fidelity: detecta comando de paleta ausente na wiki', () => {
  const problems = checkFidelity({
    settings: [],
    commands: ['utplsql.comandoX'],
    commandTitles: [{ id: 'utplsql.comandoX', title: 'Fazer algo muito especifico' }],
    wikiCommands: 'sem o comando aqui',
    readme: 'utplsql.comandoX',
    readmeVariants: [],
  });
  assert.ok(problems.some((p) => p.includes('utplsql.comandoX')));
});

test('docs-fidelity: detecta módulo src não citado na Architecture', () => {
  const problems = checkFidelity({
    modules: ['moduloNovo.ts'],
    wikiArchitecture: 'sem referência',
  });
  assert.ok(problems.some((p) => p.includes('moduloNovo.ts')));
});

test('docs-fidelity: detecta .vsix em versão divergente', () => {
  const problems = checkFidelity({
    version: '9.9.9',
    faq: 'code --install-extension vscode-utplsql-0.1.0.vsix',
  });
  assert.ok(problems.some((p) => p.includes('0.1.0') && p.includes('9.9.9')));
});

test('docs-fidelity: @types/vscode pinado no piso de engines.vscode passa', () => {
  const problems = checkFidelity({
    pkg: { engines: { vscode: '^1.88.0' }, devDependencies: { '@types/vscode': '1.88.0' } },
    settings: [],
    readme: 'ok',
    commandTitles: [],
    modules: [],
    readmeVariants: [],
    completedPrds: [],
  });
  assert.deepStrictEqual(
    problems.filter((p) => p.includes('@types/vscode')),
    [],
  );
});

test('docs-fidelity: @types/vscode acima do piso é reportado', () => {
  const problems = checkFidelity({
    pkg: { engines: { vscode: '^1.88.0' }, devDependencies: { '@types/vscode': '^1.88.0' } },
    settings: [],
    readme: 'ok',
    commandTitles: [],
    modules: [],
    readmeVariants: [],
    completedPrds: [],
  });
  assert.ok(problems.some((p) => p.includes('@types/vscode')));
});

test('docs-fidelity: piso 1.125 com Node 24 e target node24 passa', () => {
  const problems = checkFidelity({
    pkg: {
      engines: { vscode: '^1.125.0', node: '>=24.0.0' },
      devDependencies: { '@types/vscode': '1.125.0', '@types/node': '^24.19.0' },
    },
    esbuild: "target: 'node24',",
    settings: [],
    readme: 'ok',
    commandTitles: [],
    modules: [],
    readmeVariants: [],
    completedPrds: [],
  });
  assert.deepStrictEqual(
    problems.filter((p) => /engines\.node|@types\/node|esbuild target/.test(p)),
    [],
  );
});

test('docs-fidelity: runtime Node coerente com o piso de VS Code passa', () => {
  const problems = checkFidelity({
    pkg: {
      engines: { vscode: '^1.101.0', node: '>=22.0.0' },
      devDependencies: { '@types/vscode': '1.101.0', '@types/node': '^22.20.1' },
    },
    esbuild: "target: 'node22',",
    settings: [],
    readme: 'ok',
    commandTitles: [],
    modules: [],
    readmeVariants: [],
    completedPrds: [],
  });
  assert.deepStrictEqual(
    problems.filter((p) => /engines\.node|@types\/node|esbuild target/.test(p)),
    [],
  );
});

test('docs-fidelity: engines.node abaixo do Node do host é reportado', () => {
  const problems = checkFidelity({
    pkg: {
      engines: { vscode: '^1.101.0', node: '>=20.0.0' },
      devDependencies: { '@types/vscode': '1.101.0', '@types/node': '^22.20.1' },
    },
    esbuild: "target: 'node22',",
    settings: [],
    readme: 'ok',
    commandTitles: [],
    modules: [],
    readmeVariants: [],
    completedPrds: [],
  });
  assert.ok(problems.some((p) => p.includes('engines.node')));
});

test('docs-fidelity: esbuild target divergente do host é reportado', () => {
  const problems = checkFidelity({
    pkg: {
      engines: { vscode: '^1.101.0', node: '>=22.0.0' },
      devDependencies: { '@types/vscode': '1.101.0', '@types/node': '^22.20.1' },
    },
    esbuild: "target: 'node18',",
    settings: [],
    readme: 'ok',
    commandTitles: [],
    modules: [],
    readmeVariants: [],
    completedPrds: [],
  });
  assert.ok(problems.some((p) => p.includes('esbuild target')));
});

test('docs-fidelity: detecta PRD concluído ausente na wiki', () => {
  const problems = checkFidelity({ completedPrds: ['999'], wikiPrds: '| 1 | x | 0.0.1 |' });
  assert.ok(problems.some((p) => p.includes('PRD 999')));
});

test('docs-fidelity: detecta PRD concluído fora da seção Completed', () => {
  const problems = checkFidelity({
    completedPrds: ['999'],
    wikiPrds: '### 🟢 Completed\n\n| 1 | x | 0.0.1 |\n\n### 🔵 Approved\n\n| 999 | y | 0.9.9 |\n',
  });
  assert.ok(problems.some((p) => p.includes('999') && p.includes('Completed')));
});

test('docs-fidelity: detecta termo obsoleto', () => {
  const problems = checkFidelity({ faq: 'usa type_mapping internamente' });
  assert.ok(problems.some((p) => p.includes('type_mapping')));
});

test('docs-fidelity: detecta título de comando ausente no README', () => {
  const problems = checkFidelity({
    commandTitles: [{ id: 'utplsql.comandoY', title: 'Fazer coisa muito especifica' }],
    readme: 'README sem o comando',
  });
  assert.ok(problems.some((p) => p.includes('utplsql.comandoY')));
});

test('docs-fidelity: detecta claim obsoleto (is never called)', () => {
  const problems = checkFidelity({
    'Reporters.md': 'the selection is never called aqui',
  });
  assert.ok(problems.some((p) => p.includes('is never called') && p.includes('Reporters.md')));
});

test('docs-fidelity: detecta os demais claims de não implementação', () => {
  const cases = [
    ['Configuration.md', 'has no effect'],
    ['FAQ.md', 'not wired'],
    ['Diagnostics-and-quick-fix.md', 'is never emitted'],
  ] as const;
  for (const [file, phrase] of cases) {
    const problems = checkFidelity({ [file]: `the feature ${phrase} aqui` });
    assert.ok(
      problems.some((problem) => problem.includes(phrase) && problem.includes(file)),
      `${file}/${phrase}`,
    );
  }
});

test('docs-fidelity: detecta termo de empacotamento obsoleto', () => {
  const problems = checkFidelity({
    'Installation-and-requirements': 'use java -jar para instalar',
  });
  assert.ok(problems.some((problem) => problem.includes('java -jar')));
});

test('docs-fidelity.cjs: CLI valida fixture isolada', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-docs-fidelity-'));
  const script = path.join(root, 'scripts', 'docs-fidelity.cjs');
  try {
    fs.mkdirSync(path.dirname(script), { recursive: true });
    fs.copyFileSync(require.resolve('../../../scripts/docs-fidelity.cjs'), script);
    fs.cpSync(
      path.join(path.dirname(require.resolve('../../../scripts/docs-fidelity.cjs')), 'lib'),
      path.join(root, 'scripts', 'lib'),
      { recursive: true },
    );
    writeFixture(
      path.join(root, 'package.json'),
      JSON.stringify({
        version: '1.2.3',
        contributes: {
          configuration: { properties: { 'demo.setting': { type: 'boolean' } } },
          commands: [{ command: 'utplsql.demo', title: '%nls.demo' }],
        },
      }),
    );
    writeFixture(path.join(root, 'package.nls.json'), '{"demo":"Demo"}\n');
    writeFixture(path.join(root, 'README.md'), '# Fixture\n\ndemo.setting\nutplsql.demo\nDemo\n');
    writeFixture(path.join(root, 'src', 'demo.ts'), 'export const demo = true;\n');
    writeFixture(path.join(root, 'docs', 'wiki', 'Commands.md'), 'utplsql.demo Demo\n');
    writeFixture(path.join(root, 'docs', 'wiki', 'Configuration.md'), 'demo.setting\n');
    writeFixture(path.join(root, 'docs', 'wiki', 'Architecture.md'), 'demo.ts\n');
    writeFixture(path.join(root, 'docs', 'wiki', 'PRDs.md'), '| 7 | Demo | 1.2.3 |\n');
    writeFixture(path.join(root, 'docs', 'wiki', 'FAQ.md'), '# FAQ\n');
    writeFixture(
      path.join(root, 'docs', 'wiki', 'Installation-and-requirements.md'),
      '# Install\n',
    );
    writeFixture(path.join(root, 'docs', 'prd', 'completed', 'prd-7-demo.md'), '# PRD 7\n');
    writeFixture(
      path.join(root, 'docs', 'brain', '12-I18n', 'Registro de locales.md'),
      '```json\n[{"code":"en","status":"ativo","revisor":"x","cobertura":"y"}]\n```\n',
    );

    const result = spawnSync(process.execPath, [script], { encoding: 'utf8' });
    assert.strictEqual(result.status, 0, `${result.stdout}\n${result.stderr}`);
    assert.strictEqual(result.stderr, '');
    assert.match(result.stdout, /documentação fiel ao código/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('docs-fidelity: metadados do repo são coerentes', () => {
  assert.ok(realSettings().length > 20, 'deveria ler as settings do package.json');
  assert.strictEqual(realCommands().length, realCommands().length);
  assert.ok(commandTitleFragments().every((c) => c.title));
  assert.ok(srcModules().includes('extension.ts'));
  assert.match(pkgVersion(), /^\d+\.\d+\.\d+$/);
  assert.ok(listCompletedPrds().length > 50);
});

// ── Símbolos/módulos descontinuados citados nas docs (checagens 11/12) ──
//
// Motivação: o diagrama de arquitetura anunciava "CLI mode — removido na v0.12"
// e continuava desenhando o modo CLI inteiro (PRD-207).

const scan = (rel: string, text: string) => [{ path: rel, text }];

test('docs-fidelity: módulo removido do src/ citado nas docs é detectado', () => {
  const problems = checkStaleReferences({
    removedModules: new Set(['cli.ts']),
    staleSymbols: new Set(),
    docsScanTargets: scan('docs/wiki/images/diagram-arquitetura.svg', '<text>cli.ts</text>'),
  });
  assert.ok(
    problems.some((p) => p.includes('cli.ts')),
    `esperava problema com cli.ts: ${problems.join(' | ')}`,
  );
});

test('docs-fidelity: módulo vivo não é problema', () => {
  assert.deepStrictEqual(
    checkStaleReferences({
      removedModules: new Set(['cli.ts']),
      staleSymbols: new Set(),
      docsScanTargets: scan('docs/wiki/Architecture.md', 'veja `runner.ts` e `.vscode-test.mjs`'),
    }),
    [],
  );
});

test('docs-fidelity: nome de exemplo (nunca existiu) não é cobrado', () => {
  assert.deepStrictEqual(
    checkStaleReferences({
      removedModules: new Set(['cli.ts']),
      staleSymbols: new Set(),
      docsScanTargets: scan('docs/wiki/Tests.md', 'crie `my_module.test.ts` com os casos'),
    }),
    [],
  );
});

test('docs-fidelity: símbolo descontinuado em crase é detectado', () => {
  const problems = checkStaleReferences({
    removedModules: null,
    staleSymbols: new Set(['parseFromOutput', 'applyResults']),
    docsScanTargets: scan(
      'docs/functional/06-tree-organization.md',
      'compatível com `applyResults`',
    ),
  });
  assert.ok(problems.some((p) => p.includes('applyResults')));
});

test('docs-fidelity: símbolo descontinuado em prosa pura não conta', () => {
  assert.deepStrictEqual(
    checkStaleReferences({
      removedModules: null,
      staleSymbols: new Set(['parseFromOutput']),
      docsScanTargets: scan('docs/wiki/FAQ.md', 'o parseFromOutput roda antes de tudo'),
    }),
    [],
  );
});

test('docs-fidelity: SVG é lido sem crases (texto do diagrama conta)', () => {
  const problems = checkStaleReferences({
    removedModules: null,
    staleSymbols: new Set(['parseFromOutput']),
    docsScanTargets: scan(
      'docs/wiki/images/diagram-diagnosticos.svg',
      '<text x="1" y="2">parseFromOutput</text>',
    ),
  });
  assert.ok(problems.some((p) => p.includes('parseFromOutput')));
});

test('docs-fidelity: exceção documentada (ALLOW_STALE) não vira problema', () => {
  assert.deepStrictEqual(
    checkStaleReferences({
      removedModules: null,
      staleSymbols: new Set(['applyCoverage', 'resolveStackLocation']),
      docsScanTargets: scan(
        'docs/functional/07-diagnostics-and-validation.md',
        'chamado por `applyCoverage`',
      ),
    }),
    [],
  );
});

test('docs-fidelity: sem git/tags a checagem é pulada (clone raso)', () => {
  assert.deepStrictEqual(
    checkStaleReferences({
      removedModules: null,
      staleSymbols: null,
      docsScanTargets: scan('docs/wiki/Architecture.md', 'com `applyResults`'),
    }),
    [],
  );
});

test('docs-fidelity: o repositório atual não cita símbolo/módulo descontinuado', () => {
  assert.deepStrictEqual(checkStaleReferences(), []);
});

function minimalFidelity(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    settings: [],
    commandTitles: [],
    modules: [],
    commands: [],
    settingEnums: [],
    readme: '',
    wikiCommands: '',
    wikiConfiguration: '',
    wikiArchitecture: '',
    wikiPrds: '',
    faq: '',
    install: '',
    marketplace: '',
    completedPrds: [],
    readmeVariants: [],
    localeRegistry: '```json\n[{"code":"en","status":"ok","revisor":"x","cobertura":"ok"}]\n```',
    localeCodes: ['en'],
    ...overrides,
  };
}

const MARKETPLACE_OK =
  'VS Code 1.125 Oracle 12.1 11.2 node-oracledb 26 26 UI languages\n' +
  '## Quick start\n## Requirements and compatibility\n## Troubleshooting\n## Documentation and support\n';

test('docs-fidelity: MARKETPLACE curto e imagem ausente com marcador são reportados', () => {
  const problems = checkFidelity(
    minimalFidelity({
      marketplace: `${MARKETPLACE_OK}![x](images/nope.png)\n<!-- marketplace:images-ready -->\n`,
    }),
  );
  assert.ok(problems.some((p) => p.includes('palavras (alvo 1200-2000)')));
  assert.ok(problems.some((p) => p.includes('imagem ausente images/nope.png')));
});

test('docs-fidelity: MARKETPLACE com setting fantasma/termo obsoleto/claim e seção ausentes', () => {
  const problems = checkFidelity(
    minimalFidelity({
      marketplace: '`utplsql.ghost` Node 22',
    }),
  );
  assert.ok(problems.some((p) => p.includes('utplsql.ghost') && p.includes('não existe')));
  assert.ok(problems.some((p) => p.includes('termo obsoleto/proibido "Node 22"')));
  assert.ok(problems.some((p) => p.includes('claim ausente "VS Code"')));
  assert.ok(problems.some((p) => p.includes('seção ausente "## Quick start"')));
});

test('docs-fidelity: piso de VS Code/Node e target do esbuild divergentes são reportados', () => {
  const problems = checkFidelity(
    minimalFidelity({
      pkg: {
        version: '0.19.0',
        engines: { vscode: '^1.125.0', node: '>=22.0.0' },
        devDependencies: { '@types/vscode': '1.100.0', '@types/node': '22.0.0' },
        dependencies: {},
      },
      esbuild: "target: 'node22'",
    }),
  );
  assert.ok(problems.some((p) => p.includes('@types/vscode deve ser exatamente')));
  assert.ok(problems.some((p) => p.includes('engines.node')));
  assert.ok(problems.some((p) => p.includes('@types/node')));
  assert.ok(problems.some((p) => p.includes('esbuild target node22')));
});

test('docs-fidelity: registro de locales inválido, não-array, incompleto e sem entrada', () => {
  const invalid = checkFidelity(minimalFidelity({ localeRegistry: '```json\n{bad}\n```' }));
  assert.ok(invalid.some((p) => p.includes('JSON inválido')));

  const notArray = checkFidelity(minimalFidelity({ localeRegistry: '```json\n{}\n```' }));
  assert.ok(notArray.some((p) => p.includes('deve ser um array')));

  const incomplete = checkFidelity(
    minimalFidelity({ localeRegistry: '```json\n[{"code":"en"}]\n```' }),
  );
  assert.ok(incomplete.some((p) => p.includes('entradas incompletas')));

  const missing = checkFidelity(
    minimalFidelity({
      localeRegistry: '```json\n[{"code":"en","status":"ok","revisor":"x","cobertura":"ok"}]\n```',
      localeCodes: ['en', 'pt'],
    }),
  );
  assert.ok(missing.some((p) => p.includes('sem entrada para: pt')));
});

test('docs-fidelity: módulos de suporte e README com termo obsoleto', () => {
  assert.deepStrictEqual(
    checkFidelity(minimalFidelity({ modules: ['setup.ts', 'vscode-stub.ts'] })),
    [],
  );
  const problems = checkFidelity(minimalFidelity({ readme: 'coverageSourceArgs' }));
  assert.ok(problems.some((p) => p.includes('README.md: termo obsoleto "coverageSourceArgs"')));
});

test('docs-fidelity: entrada de locale sem code usa ? no relatório', () => {
  const problems = checkFidelity(
    minimalFidelity({
      localeRegistry: '```json\n[{}]\n```',
      localeCodes: [],
    }),
  );
  assert.ok(problems.some((p) => p.includes('entradas incompletas: ?')));
});

test('docs-fidelity: variante sem utplsql-source/termo obsoleto e módulo fantasma', () => {
  const problems = checkFidelity(
    minimalFidelity({
      settings: ['utplsql.a'],
      readmeVariants: [{ name: 'pt', text: 'utplsql.a coverageSourceArgs' }],
      modules: ['ghost.ts'],
      wikiArchitecture: 'nada',
    }),
  );
  assert.ok(problems.some((p) => p.includes('sem menção a utplsql-source')));
  assert.ok(problems.some((p) => p.includes('termo obsoleto "coverageSourceArgs"')));
  assert.ok(problems.some((p) => p.includes('módulo src/ghost.ts')));
});

---
tipo: funcional
status: ativo
numero: 10
titulo: "10 — Development Tooling"
publicar: docs/functional/10-development-tooling.md
verificado: 2026-12-04
regras: ["BR-SITE-001", "BR-QUAL-001", "BR-QUAL-002", "BR-DEP-001", "BR-PKG-001", "BR-PLAT-005", "BR-QUAL-004", "BR-CONN-021", "BR-CONN-024", "BR-TEST-004", "BR-TEST-005", "BR-TEST-006", "BR-TEST-007", "BR-DOC-003", "BR-PKG-002"]
implementacao: ["scripts/brain.cjs", "scripts/brain-build.cjs", "scripts/brain-rules.cjs", "scripts/brain-gaps.cjs", "scripts/docs-check.cjs", "scripts/docs-fidelity.cjs", "scripts/version-check.cjs", "scripts/run-tests.cjs", "scripts/test-setup.cjs", "scripts/sync-prds.cjs", "scripts/create-pr.cjs", "scripts/create-release.cjs", "scripts/publish.cjs", "scripts/vsce.cjs", "scripts/package-target.cjs", "scripts/gen-icon.cjs", "scripts/gen-diagrams.cjs", "scripts/gen-social-preview.cjs", "scripts/obsidian-mcp.py", "scripts/db-matrix/bootstrap.sh", "scripts/db-matrix/wait-ready.sh", "scripts/db-matrix/parse-version.cjs", "scripts/marketplace-images.cjs"]
testes: ["src/test/unit/brainBuild.test.ts", "src/test/unit/brainRules.test.ts", "src/test/unit/brainScripts.test.ts", "src/test/unit/docsFidelity.test.ts", "src/test/unit/docsFidelityNls.test.ts", "src/test/unit/packageTarget.test.ts", "src/test/unit/vsixIgnore.test.ts"]
relacionado: ["[[NFR-007 - Cobertura de testes TypeScript]]", "[[PAT-001 - Módulos puros vs dependentes de vscode]]", "[[PAT-007 - Stub de vscode em duas camadas]]", "[[ADR-006 - Modulos puros vs dependentes de vscode]]"]
tags: [funcional]
---
# 10 — Development Tooling

<!-- prd:PRD-106 --> <!-- prd:PRD-107 --> <!-- prd:PRD-125 --> <!-- prd:PRD-127 --> <!-- prd:PRD-47 --> <!-- prd:PRD-95 --> <!-- prd:PRD-124 --> <!-- prd:PRD-150 -->

Ferramentas e infraestrutura de desenvolvimento do projeto.

<!-- prd:PRD-116 --> <!-- prd:PRD-117 -->

Módulos puros com lógica têm teste unitário direto (bordas de annotation,
charset e forma dos catálogos); módulos type-only, como `src/types.ts`, são
isentos com a justificativa registrada no próprio arquivo. O parser de scripts
(`splitScript`) tem uma camada de propriedades com seed fixa, cobrindo
totalidade, round-trip, fronteiras de literal/comentário e CRLF.


O gate `npm run marketplace:check` (`scripts/marketplace-images.cjs`) valida o manifesto/dimensões/tamanhos das imagens do Marketplace (PRD-147).

## Scripts npm

| Script | Descrição |
|---|---|
| `npm install` | Instala dependências (inclui `oracledb` em `dependencies`) |
| `npm run compile` | `tsc -p ./ && tsc -p tsconfig.test.json` → compila para `out/` |
| `npm run typecheck` | `tsc -p ./ --noEmit && tsc -p tsconfig.test.json --noEmit` (usado no CI) |
| `npm run watch` | `tsc -watch -p tsconfig.test.json` (incremental) |
| `npm run lint` | `biome check .` |
| `npm run lint:fix` | `biome check --write .` |
| `npm run format` | `biome format --write .` |
| `npm test` | = `test:unit` |
| `npm run test:unit` | `pretest:unit` (compile + lint) → `node scripts/run-tests.cjs` |
| `npm run test:coverage` | `compile` → `c8 node --experimental-test-module-mocks --require ./scripts/test-setup.cjs --test out/test/unit/**/*.test.js` |
| `npm run test:integration` | `pretest:integration` (compile + bundle) → `vscode-test` |
| `npm run test:integration:smoke` | idem, com `.vscode-test.smoke.mjs` (subconjunto rápido) |
| `npm run test:integration:thick` | idem, com `.vscode-test.thick.mjs` (Instant Client/thick; host sem `UTPLSQL_CONN` → conexão via `UTPLSQL_THICK_CONN`) |
| `npm run test:integration:thick-full` | idem, com `.vscode-test.thick-full.mjs` (thick; fora do CI comum; exclui thin-only/UI/standalone/debugger; guarda anti-thin e reciclagem do pool; 11g usa `UTPLSQL_LEGACY=1` para skips documentados — PRD-125/150) |
| `npm run test:integration:multiroot` | idem, com `.vscode-test.multiroot.mjs` (workspace multi-root via `.code-workspace`) |
| `npm run db:matrix` | `bash scripts/db-matrix/run.sh` — testa contra Oracle 11.2 (11g, **thick-only**), 12.2/18c/19c/21c/23ai local (compose); 11.2 e 12.2 usam utPLSQL `v3.1.14` (piso alternativo, PRD-84/123) |
| `npm run db:matrix:list` | Lista as versões da matriz |
| `npm run bundle` | `node esbuild.config.mjs` → `dist/extension.mjs` (**entry point real da extensão**, ESM) |
| `npm run package` | `compile && bundle && vsce package` → `.vsix` universal |
| `npm run package:win32-x64` / `:linux-x64` / `:linux-arm64` / `:darwin-arm64` | VSIX por plataforma (glue thick do alvo) |
| `npm run package:target -- <target>` | VSIX genérico por target (usado pelo `publish.yml`) |
| `npm run gen-icon` | `scripts/gen-icon.cjs` — gera o ícone |
| `npm run gen-diagram` | `scripts/gen-diagrams.cjs` — renderiza todos os SVGs de `docs/wiki/images/` para PNG de 1200px via `@resvg/resvg-js` (cross-platform) |
| `npm run gen-social-preview` | `scripts/gen-social-preview.cjs` — renderiza `images/social-preview.svg` → `images/social-preview.png` (1280×640) para o **Social preview** do repositório (upload manual em Settings) |
| `npm run brain:sync` / `brain:check` | Sincroniza/valida o vault Obsidian (`docs/brain`) |
| `npm run brain:rules` | Valida as `BR-*`, o schema das camadas (SEC/ERR/PAT/…), o vínculo bidirecional PRD ↔ regra/SEC, a rastreabilidade **RNF → regra**, o vínculo concreto de NFR/TPL/PAT/ENT/ERR/GLOSS/ADR, a **documentação das regras** (funcional/wiki) e a presença das regras de usuário na **wiki** (`interno: true` isenta) |
| `npm run brain:ci` | `brain:sync` + `brain:build` + `brain:check` + `brain:rules` + `brain:gaps` (roda no CI) |
| `npm run brain:gaps` | Reporta arquivos do repo sem referência no cérebro (`scripts/brain-gaps.cjs`; estrito, `--warn` não falha) |
| `npm run docs:check` | Consistência da documentação versionada (roda no CI) |
| `npm run version:check` | Garante `package.json` = `package-lock.json` = topo do `CHANGELOG` = `softwareVersion` do site e impede `.vsix` com versão fixa nos docs atuais (roda no CI) |
| `npm run sync-prds` | Atualiza labels/issues no GitHub |
| `npm run pr:create` | Cria pull request (`scripts/create-pr.cjs`) |
| `npm run release:create` | Cria a **GitHub release** (dispara o `publish.yml`); notas do CHANGELOG (`scripts/create-release.cjs`) |
| `npm run publish` | Publicação é **exclusiva via GitHub release**; o script é o helper do workflow |

## Depurar a extensão (F5)

**F5** abre o **Extension Development Host** (`.vscode/launch.json`,
`preLaunchTask: extension: build`). No host, abra um projeto PL/SQL e use a
extensão normalmente.

> Se o canal **Extension Host** mostrar
> `TypeError: Missing dataLength in event` (`node:inspector`), é o inspetor do
> Node disparado pela *Network View* experimental do debugger JavaScript — **não
> é da extensão**. O `.vscode/launch.json` já usa
> `"experimentalNetworking": "off"`; se persistir, defina
> `"debug.javascript.enableNetworkView": false` nas User settings.
>
> Se aparecer **`Extension host did not start in 10 seconds … stopped on the
> first line`** (com `debugBrk: true`) e/ou `ECONNREFUSED ::1` /
> `The onCancel handler was attached after the promise settled` no
> `ms-vscode.js-debug`, era um **bug do js-debug** (discava `::1` enquanto o host
> escutava `127.0.0.1`), **corrigido no VS Code 1.140** (js-debug 1.140, #2417).
> Em versões antigas, as alternativas eram **`Ctrl+F5`** (sem depuração) ou o
> config **“Anexar ao Extension Host”** (com `address: 127.0.0.1`).
>
> O `main` é o **bundle** (`dist/extension.mjs`); por isso o `outFiles` do launch
> inclui `dist/**/*.mjs` **e** `out/**` (source maps) — sem isso os breakpoints podem
> “prender” na primeira linha.

## Bundling com esbuild (PRD-45, ajustes na PRD-46)

- `"main": "./dist/extension.mjs"` — bundle único ESM gerado por `esbuild.config.mjs`
- `vscode` e `oracledb` são **externos** (`await import('oracledb')` preservado)
- `fast-xml-parser` (e deps puras) é embutido no bundle — incluindo as transitivas
  do fast-xml-parser v5 (`@nodable/entities`, `anynum`, `fast-xml-builder`,
  `is-unsafe`, `path-expression-matcher`, `xml-naming`). Não há `iconv-lite`: o
  charset é tratado com `TextDecoder`/`Buffer` nativos (`src/charset.ts`)
- `.vscodeignore` exclui `out/**`, `oracledb/plugins/**` (auth IAM/OCI — fora do
  escopo), docs não-licença do oracledb e as deps puras já embutidas. A regra
  `node_modules/oracledb/build/**/*.txt` **mantém as glues thick `.node`** no VSIX
  (`+~2,5 MB`, PRD-70)
- Os VSIXs por plataforma (`package:target`) embarcam apenas a glue do alvo;
  alvos thin-only vão sem nenhum `.node`

## TypeScript Coverage (c8)

### Configuração (`.c8rc`)

```json
{
  "exclude": ["out/test/**", "src/test/**", "scripts/brain-gaps.cjs", "scripts/docs-check.cjs", "scripts/version-check.cjs"],
  "reporter": ["text", "lcov", "html"],
  "check-coverage": true,
  "lines": 97,
  "branches": 94,
  "functions": 98,
  "statements": 97
}
```

- `out/test/**` excluído (testes compilados), `src/test/**` excluído (fonte dos testes)
- Source maps habilitados (`"sourceMap": true` no `tsconfig.json`)
- `npm run test:coverage` roda `c8` diretamente no `node --test` (não via wrapper `spawnSync`)

### Output

- Terminal: tabela de cobertura (`text`)
- `coverage/lcov.info`: compatível com ferramentas CI
- **Codecov**: o CI envia o `lcov.info` (`codecov/codecov-action`) → badge de
  cobertura no README; status/gate em `codecov.yml`
  - **`disable_search: true` é obrigatório**: sem ele o uploader varre o
    workspace e inclui o raw do c8 (`coverage/tmp/*.json`, 42 MB em disco) e o
    fixture `sample-output/coverage-mapping.txt` — o upload salta de **~160 KB**
    (só o lcov) para **~8,4 MB / 95 arquivos**. Nesse tamanho o Codecov **aceita**
    o upload mas o deixa preso em `state=started` (nunca chega a `merged`), o
    relatório do commit fica nulo e o **badge vira `unknown`** (aconteceu na
    0.16.0: `cb15c9d` com 7,86 MB processou, `8e156e7`/`3f14c6d` com 8,44 MB não).
- `coverage/index.html`: relatório navegável
- `coverage/` no `.gitignore` e `.vscodeignore`

### Coverage atual (aprox. — pode variar por PRD)

| Metrics | Threshold | Current |
|---|---|---|
| Lines | 97% | 98.2% |
| Branches | 94% | 94.0% |
| Functions | 98% | 98.1% |
| Statements | 97% | 98.2% |

## Testes unitários

### Estrutura

```
src/test/
├── unit/                       (125 arquivos .test.ts + setup.ts)
│   ├── cobertura / codelens / config / connectionProfiles / coverage
│   ├── dbSourceProvider / dbmsDebug / debounce / debugger / decorations
│   ├── discovery / i18n / junit / logger / matching / oracleClient / oracleRunner
│   ├── oracledb-default-absent / oracledb-missing-catch / packageTarget
│   ├── plsqlDeclarations / quickfix / quickfixActivation / rerun / results / runner
│   ├── scriptRunner / selectReporterCommand / state / statusBar / suiteParser
│   ├── testTree / viewCoverage
│   └── setup.ts
├── integration/                (31 arquivos .test.ts; banco via describeDB)
│   ├── extension.test.ts
│   ├── dbPaths / schemaRun / debuggerE2E / debuggerStandaloneFn
│   ├── thickMode / oracleCapabilities / prd70-sqlplus / v012-features / helpers.ts
│   ├── ... (demais features/e2e)
│   └── fixtures/
└── vscode-stub.ts              (mock da API vscode)
```

### Runner

`scripts/run-tests.cjs`:
1. Encontra recursivamente `out/test/unit/**/*.test.js`
2. Executa `node --experimental-test-module-mocks --require scripts/test-setup.cjs --test <files>`

`scripts/test-setup.cjs`: carrega `out/test/vscode-stub.js` como mock global.

> ⚠️ `node --test <diretório>` **falha**. Sempre use glob `out/test/unit/**/*.test.js`.

### Rodar um teste específico

```bash
node --test out/test/unit/junit.test.js
node --test --test-name-pattern "duração" out/test/unit/**/*.test.js
```

Para pular lint: `node scripts/run-tests.cjs`

## vscode-stub (`src/test/vscode-stub.ts`)

Mock completo da API `vscode` para testes unitários. Duas camadas:
1. **Por teste**: `import './setup.js'` na primeira linha do `.test.ts`
2. **Runner global**: `scripts/test-setup.cjs` carrega o stub

### Componentes mockados

| Namespace | Funções mockadas |
|---|---|
| `Uri` | `file()`, `parse()` (com detecção de scheme), `joinPath()` |
| `workspace` | `getConfiguration()`, `findFiles()`, `fs.readFile()`, `fs.readDirectory()`, `workspaceFolders` |
| `window` | `showInputBox()`, `showErrorMessage()`, `createTextEditorDecorationType()`, `createStatusBarItem()`, `visibleTextEditors` |
| `commands` | `executeCommand()` |
| Classes | `TestMessage`, `TestRun`, `TestItem`, `Range`, `Position`, `Diagnostic`, `DiagnosticCollection`, `FileCoverage`, `StatementCoverage`, `MarkdownString`, `DecorationOptions`, `RelativePattern`, `Location` |
| Enums | `StatusBarAlignment`, `OverviewRulerLane`, `DiagnosticSeverity`, `FileType` |

### Helpers

| Função | Uso |
|---|---|
| `__setConfigValue(key, value)` | Simula settings |
| `__resetConfigValues()` | Limpa settings |
| `__setInputBoxResult(value)` | Simula input do usuário |
| `__setMockFile(pattern, path, content)` | Simula arquivo no workspace |
| `__setMockFileError(path, hasError)` | Simula erro de leitura |
| `__resetMockFiles()` | Limpa arquivos mockados |
| `__setMockDirectoryEntries(path, entries)` | Simula entradas de `fs.readDirectory` |
| `__resetMockDirectoryEntries()` | Limpa diretórios mockados |
| `__setWorkspaceFolders(folders)` | Simula workspace folders |
| `__setVisibleEditors(editors)` | Simula editores visíveis |

> Ao adicionar novos imports de `vscode` em módulos de produção, **adicione o stub
> correspondente** em `vscode-stub.ts`. Se esquecer, testes que importam o módulo
> quebram com `TypeError: X is not a constructor`.

## Testes de integração

Setup em `.vscode-test.mjs`. Sobe instância VSCode via `@vscode/test-cli`.

Testes com banco (`describeDB`) exigem `.env` na raiz com:
- `UTPLSQL_CONN` — string de conexão Oracle

Sem `.env`, `describeDB` é pulado (`describe.skip`).

## CI

Workflow `.github/workflows/ci.yml` (push/PR para `main` e `release/**`):
- Node 24/26 matrix (docs/brain/audit só no 24; PRD-47)
- `npm ci` → `npm run brain:ci` → `git diff --exit-code` → `npm run docs:check` →
  `npm run lint` → `npm run typecheck` → `npm run test:coverage` (enforça os
  thresholds do c8) → **upload ao Codecov**
  (`codecov/codecov-action`, só no Node 24; `disable_search: true` + config em
  `codecov.yml` — ver a armadilha do payload em *Coverage (c8) → Output*)

Integração com **Oracle real** (`.github/workflows/integration.yml`):
- **PR** (quando o diff toca `src/**`, `scripts/db-matrix/**`,
  `docker/db-matrix/**`, `.vscode-test*.mjs`, `package.json`,
  `package-lock.json` ou o próprio workflow): *smoke* (capacidades + debugger)
  por padrão; **full** (inclui o cenário **multi-root**, via
  `npm run test:integration:multiroot`) quando a base é `release/**`, o diff toca
  o caminho crítico de execução/resultados (`src/oracleRunner.ts`,
  `oracleRunCall`, `oraclePoll`, `results`, `discovery`, `runner`,
  `scriptRunner`), as dependências (`package.json`/`package-lock.json`) ou o PR
  tem o label **`run-integration`**
- **nightly** (`0 3 * * *`): suíte completa em Oracle **23ai Free**
- **semanal** (`0 4 * * 0`): matriz **18c/21c full** (o 23ai full é o nightly);
  **19ee smoke** quando `ORACLE_AUTH_USER`/`ORACLE_AUTH_TOKEN` estão nos secrets
- **dispatch**: `smoke` (23free smoke), `full` (23free full), `matrix`
  (18c/21c/23free full), `matrix-smoke` (18c/21c smoke, validação rápida do
  eixo da matriz), `matrix-thick` (18c/21c/23free thick smoke), `19ee` (smoke
  LTS sob demanda, requer credenciais EE) e `thick-full`/`thick-full-11g`
  (experimentais: 23free/11g com `--thick-full`; usam `continue-on-error` e
  expõem o log)
- **thick** (nightly/dispatch): `--thick` no 23free e no **11g** com
  **Instant Client** (basiclite) baixado no runner e `libaio`; valida
  `thickMode`/`thickLegacyE2E`. O **thick-full** do 23free roda no nightly;
  `matrix-thick` roda semanalmente às 05:00 de domingo
- O extension host roda sob `xvfb-run`; o Oracle sobe via `docker compose`
  (`docker/db-matrix/compose.yaml`) e é preparado pelo `bootstrap.sh` (UT3 + grants + fixtures)
- Nightly e semanal usam grupos de **concorrência** separados (o cron entra no
  grupo), para o `cancel-in-progress` não derrubar um schedule por causa do
  atraso do outro

`.github/workflows/publish.yml` (release publicada no GitHub):
- Job **verify** (1×): `compile`, `lint`, `test:unit`
- Job **publish** em **matriz** sobre 9 targets (4 com glue thick:
  `win32-x64`/`linux-x64`/`linux-arm64`/`darwin-arm64`; 5 thin-only:
  `win32-arm64`/`darwin-x64`/`linux-armhf`/`alpine-x64`/`alpine-arm64`)
  - `npm run package:target -- <target>` gera o VSIX do alvo
  - `npm run publish -- --packagePath …` publica no Marketplace (`VSCE_PAT`)
  - `gh release upload <tag> *.vsix` anexa o artefato à release

## PRDs

Documentação de requisitos em `docs/prd/`. Catálogo em `index.md`.

```bash
GITHUB_TOKEN="$(echo "$GITHUB_TOKEN" | tr -d '\r')" npm run sync-prds
```

> ⚠️ O token costuma vir com `\r` (CR) no final. Use `tr -d '\r'`.

## Estilo (Biome)

`biome.json`:
- Indent: space 2, lineWidth 100
- `quoteStyle: single`, `semicolons: always`, `trailingCommas: all`
- Linter: preset `recommended` + `organizeImports: on`

## Publicação

**Exclusivamente via GitHub workflow** (`publish.yml`, disparado na release).
Não rode `npm run publish`/`vsce publish` localmente — `npm run publish:patch`
inclusive falha de propósito. Comando local válido: `npm run package` (gera `.vsix`).

## Site público (GitHub Pages)

A landing page pública vive em `site/` e é **gerada** por `npm run brain:build`
da nota `80-Site/Landing page (site)` (tokens `{{VERSION}}`/`{{SITE_URL}}`).
O `.github/workflows/pages.yml` publica `site/` no **GitHub Pages** (Source =
GitHub Actions) via environment `github-pages`.

- `https://thepaneb.github.io/vscode-utplsql/` — indexável (sem `x-robots-tag: none`)
- `site/robots.txt`, `site/sitemap.xml`, `site/404.html`, `site/google*.html` (verificação do Search Console)
- `pages.yml` avisa o **IndexNow** (Bing) após o deploy; a chave do IndexNow fica na **raiz do host** (`thepaneb.github.io/<chave>.txt`)
- `site-health.yml` verifica a saúde do site **diariamente** (200, sem `x-robots-tag`, sitemap, robots de host, verificação do Google, chave do IndexNow) e **falha** se algo quebrar
- `bing-index.yml` consulta a **API do Bing Webmaster** (secret `BWT_API_KEY`) diariamente e reporta a indexação da home — falha se a chave expirar ou se a home não indexar no prazo (14 dias)
- `google-index.yml` consulta a **URL Inspection API** do Search Console (secret `GSC_SERVICE_ACCOUNT_JSON`) diariamente e reporta a indexação da home no Google — falha se as credenciais falharem ou se a home não indexar no prazo (14 dias)
- `pagespeed.yml` consulta o **PageSpeed Insights** (secret `PAGESPEED_API_KEY`) diariamente, tenta até **3 vezes por estratégia** e **falha** apenas se todas as tentativas ficarem abaixo dos limites (Performance < 90; SEO/Acessibilidade/Best Practices < 100). Cada resposta do Lighthouse é salva como artifact para diagnosticar audits com score < 1.
- `robots.txt` na raiz do host (`thepaneb.github.io`) declara o sitemap
- `docs:check` valida o site (seção “Site (GitHub Pages)”); `brain:gaps` cobre `site/**`
- `site/**` fica fora do VSIX (`.vscodeignore`)
- Deploy só da branch **`main`** (regra de *deployment branch* do environment)

> Regra: **BR-SITE-001**. A documentação completa dentro do site (portar
> `docs/wiki/`) é a fase 2 (PRD-97).

## Social preview

Card exibido quando o link do repositório é compartilhado (Slack, LinkedIn, X,
Discord). Fonte em `images/social-preview.svg` (1280×640, paleta do ícone e da
landing page); o PNG é gerado por `npm run gen-social-preview`
(`scripts/gen-social-preview.cjs`, `@resvg/resvg-js`).

- Upload **manual e por repositório**: GitHub → **Settings** → **General** →
  **Social preview** → **Edit** → **Upload an image** (PNG/JPG/GIF até 1 MB)
- **Não há endpoint REST/GraphQL público** para definir o social preview; o token
  do repositório não acessa a página de settings (404). Sem upload, o GitHub serve
  o card genérico de `opengraph.githubassets.com`
- Reenvie o PNG quando o card mudar — o cache das plataformas demora a atualizar
- `images/social-preview.*` fica fora do VSIX (`.vscodeignore`, BR-PKG-001)

## Node

`.nvmrc` → `24`. CI testa 24/26; os passos de docs/brain/audit rodam só no 24.
Requer Node 24+ local (`engines.node >=24`, PRD-127/47).

## Conexões

<!-- brain:auto:start:conexoes -->
- 📐 Regras: [[BR-SITE-001 - Landing page gerada de site e publicada no GitHub Pages, sem noindex|BR-SITE-001]] · [[BR-QUAL-001 - Thresholds de cobertura (c8) sao globais e bloqueiam o CI|BR-QUAL-001]] · [[BR-QUAL-002 - Formatacao e lint do codigo sao do Biome|BR-QUAL-002]] · [[BR-DEP-001 - Runtime deps em dependencies e nota DEP- para cada dep direta|BR-DEP-001]] · [[BR-PKG-001 - VSIX nao inclui fontes, scripts nem segredos|BR-PKG-001]] · [[BR-PLAT-005 - Bundle de producao e ESM e os testes continuam CJS|BR-PLAT-005]] · [[BR-QUAL-004 - executeRunOracle e orquestrador e as etapas sao funcoes testaveis|BR-QUAL-004]] · [[BR-CONN-021 - Major do driver Oracle so entra com matriz e packaging validados|BR-CONN-021]] · [[BR-CONN-024 - Abort em thick descarta conexoes e pool quebrados|BR-CONN-024]] · [[BR-TEST-004 - Fixture de privilegio e sessao usa usuario restrito e skip quando ausente|BR-TEST-004]] · [[BR-TEST-005 - Harness de perf usa fixture por seed e fica fora do caminho critico|BR-TEST-005]] · [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]] · [[BR-TEST-007 - O parser de scripts e validado por testes de propriedade|BR-TEST-007]] · [[BR-DOC-003 - Marketplace usa MARKETPLACE.md gerado e README do GitHub segue como referencia|BR-DOC-003]] · [[BR-PKG-002 - VSIX publica apenas o README do Marketplace|BR-PKG-002]]
- 🧩 Código: [[COD - brain.cjs]] · [[COD - brain-build.cjs]] · [[COD - brain-rules.cjs]] · [[COD - brain-gaps.cjs]] · [[COD - docs-check.cjs]] · [[COD - docs-fidelity.cjs]] · [[COD - version-check.cjs]] · [[COD - run-tests.cjs]] · [[COD - test-setup.cjs]] · [[COD - sync-prds.cjs]] · [[COD - create-pr.cjs]] · [[COD - create-release.cjs]] · [[COD - publish.cjs]] · [[COD - vsce.cjs]] · [[COD - package-target.cjs]] · [[COD - gen-icon.cjs]] · [[COD - gen-diagrams.cjs]] · [[COD - gen-social-preview.cjs]] · [[COD - obsidian-mcp.py]] · [[COD - bootstrap.sh]] · [[COD - wait-ready.sh]] · [[COD - parse-version.cjs]] · [[COD - marketplace-images.cjs]]
- 🧪 Testes: [[TST - brainBuild.test.ts]] · [[TST - brainRules.test.ts]] · [[TST - brainScripts.test.ts]] · [[TST - docsFidelity.test.ts]] · [[TST - docsFidelityNls.test.ts]] · [[TST - packageTarget.test.ts]] · [[TST - vsixIgnore.test.ts]]
- 🔗 [[NFR-007 - Cobertura de testes TypeScript]] · [[PAT-001 - Módulos puros vs dependentes de vscode]] · [[PAT-007 - Stub de vscode em duas camadas]] · [[ADR-006 - Modulos puros vs dependentes de vscode]]
- ↩️ Referenciada por: [[PAT-001 - Módulos puros vs dependentes de vscode|PAT-001]] · [[PAT-007 - Stub de vscode em duas camadas|PAT-007]]
<!-- brain:auto:end -->

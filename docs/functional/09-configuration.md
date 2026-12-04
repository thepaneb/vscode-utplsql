<!-- GENERATED FROM docs/brain/10-Projeto/Funcional/09-configuration.md — DO NOT EDIT -->
# 09 — Configuration

Sistema de configuração da extensão: settings, conexão, ambiente.

## `UtConfig` (src/config.ts)

Resumo dos campos principais; a lista completa e os defaults são a fonte em
`src/config.ts`.

```typescript
interface UtConfig {
  // Pool do Oracle runner (PRD-38)
  oraclePoolMin: number;              // default: 2
  oraclePoolMax: number;              // default: 10
  oraclePoolIncrement: number;        // default: 1
  oraclePoolPingInterval: number;     // default: 60 (health check de conexões ociosas)

  // Descoberta (PRD-109/PRD-131)
  discoverySource: 'auto' | 'file' | 'database'; // default: "auto"
  discoveryRetryAttempts: number;     // default: 2 (tentativas extras; 0 desliga)
  discoveryCacheTtlSeconds: number;   // default: 30 (TTL do cache; 0 desliga)
  discoveryLanguageIds: string[];     // default: ["plsql", "sql", "oracle-sql"]

  // Cliente Oracle (PRD-70)
  oracleClientMode: 'thin' | 'thick'; // default: "thin"
  oracleClientLibDir: string;         // default: "" (Instant Client; obrigatório no thick)
  oracleClientConfigDir: string;      // default: "" (TNS_ADMIN; só tem efeito no thick)

  // TNS no thin + wallet (PRD-82)
  tnsAdminPath: string;               // default: "" (dir do tnsnames.ora: setting > SQL Dev user > TNS_ADMIN)
  walletLocation: string;             // default: "" (perfil ativo)
  walletPassword: string;             // default: "" (perfil ativo; senha no SecretStorage)

  // Cobertura
  sourcePath: string;                 // default: "install"
  coverageOwner: string;              // default: ""
  sqlCoverageEnabled: boolean;        // default: false (PRD-12)
  coverageHtmlReport: boolean;        // default: false (PRD-108: test-results/coverage.html)

  // Descoberta/editor (PRD-109)
  discoveryLanguageIds: string[];     // default: ["plsql", "sql", "oracle-sql"]

  // Execução
  timeoutMinutes: number;             // default: 60
  dbmsOutput: boolean;                // default: false

  // Debugger (PRD-33)
  debuggerEnabled: boolean;           // default: true
  debuggerStopOnException: boolean;   // default: true
  debuggerTimeoutSeconds: number;     // default: 300
  debuggerCompileOnDebug: boolean;    // default: false (PRD-73: recompila com debug)

  // Script runner (PRD-62)
  scriptRunnerStopOnError: boolean;   // default: true
  scriptRunnerAutoCommit: boolean;    // default: true
  scriptRunnerFilePattern: string;    // default: "**/*.{sql,pks,pkb,fnc,prc,trg}"
  scriptRunnerDbmsOutput: boolean;    // default: false
  scriptRunnerTimeoutSeconds: number; // default: 300

  // i18n (PRD-49)
  language:
    | 'auto'
    | 'pt-br'
    | 'en'
    | 'en-gb'
    | 'es'
    | 'zh-cn'
    | 'zh-tw'
    | 'ja'
    | 'de'
    | 'fr'
    | 'it'
    | 'ko'
    | 'ru'
    | 'tr'
    | 'pl'
    | 'cs'
    | 'hu'
    | 'bg'
    | 'el'
    | 'id'
    | 'ro'
    | 'sr'
    | 'th'
    | 'uk'
    | 'vi'
    | 'ar'
    | 'he';                          // default: "auto"

  // Descoberta
  includePatterns: string[];          // default: ["**/*.pks"]
  discoverySource: 'auto' | 'file' | 'database';  // default: "auto"

  // Reporters
  additionalReporters: string[];      // default: []

  // Export com reporter arbitrário (PRD-76)
  reporterClientCharacterSet: string; // default: "" (a_client_character_set)
  reporterColorConsole: boolean;      // default: false (a_color_console)

  // Execução
  tags: string;                       // default: "" (expressão de tags do utPLSQL)
  randomOrder: boolean;               // default: false (ordem aleatória)
  randomOrderSeed: number;            // default: 0 (0 = sorteada pelo banco)

  // Escopo de cobertura (PRD-79)
  coverageSchemes: string[];          // default: [] (sobrepõe o owner)
  coverageIncludeObjects: string[];   // default: [] (OWNER.NAME)
  coverageExcludeObjects: string[];   // default: [] (OWNER.NAME)
  coverageIncludeSchemaExpr: string;  // default: "" (regex)
  coverageIncludeObjectExpr: string;  // default: "" (regex)
  coverageExcludeSchemaExpr: string;  // default: "" (regex)
  coverageExcludeObjectExpr: string;  // default: "" (regex)

  // UX
  codeLensEnabled: boolean;           // default: true
  statusBarEnabled: boolean;          // default: true
  decorationsEnabled: boolean;        // default: true
  showTestDuration: boolean;          // default: false (sufixa a duração no label; PRD-56)
  showTagsInTree: boolean;            // default: false (sufixa [tag1, tag2] no label; PRD-51)

  // Auto-run on save (PRD-50)
  autoRun: 'off' | 'onSave';          // default: "off"
  autoRunDelayMs: number;             // default: 500 (100–5000; debounce por arquivo)
  autoRunQueue: 'skip' | 'replace';   // default: "skip" (o que fazer se já houver run)

  // Geração de suíte de teste (PRD-100)
  generateTestPackagePrefix: string;  // default: "ut_" (nome do pacote gerado)
  generateTestPackageSuffix: string;  // default: ""
  generateTestsPerUnit: number;       // default: 1 (%test por rotina; teto 50)
  generateComments: boolean;          // default: true (emite "-- TODO")

  // Diagnósticos
  compilationDiagnosticsEnabled: boolean;  // default: true
  setupDiagnosticsEnabled: boolean;        // default: true

  // Organização
  organization: 'file' | 'schema' | 'tag';  // default: "file"
  organizationSchemaPattern: string;  // default: "db/{schema}/**"
  refreshDebounceMs: number;          // default: 300
}
```

## `readConfig()`

```typescript
function readConfig(): UtConfig
```

Lê `vscode.workspace.getConfiguration('utplsql')`. Todos os valores têm defaults
— a extensão funciona sem nenhuma configuração. O snapshot é validado
(números/enums/regex; inválido vira default + `logger.warn`) e cacheado dentro do
tick síncrono, com invalidação em mudança de setting/perfil/wallet.

## `resolveConnection()`

```typescript
async function resolveConnection(): Promise<string | undefined>
```

Ordem de resolução:
1. Perfil ativo (`utplsql.activeProfile` → `profile.connection`)
2. Setting `utplsql.connection` (settings.json do usuário/workspace)
3. Variável de ambiente `UTPLSQL_CONN`
4. Cache da sessão (`sessionConnection` — se já digitou antes)
5. Prompt `vscode.window.showInputBox` (password: true, ignoreFocusOut: true)

Ao resolver com sucesso, seta `utplsql:connected` context key.
`clearSessionConnection()` limpa o cache.
`resolveConnectionNoPrompt()` percorre os passos 1–4 sem exibir prompt
(retorna `undefined` se nada estiver configurado).

> `readConfig()` aplica `mergeProfileConfig(global, getActiveProfile())` — o
> perfil ativo sobrescreve campos como `sourcePath` e `coverageOwner`.

### Segurança

- A string de conexão **nunca é logada** — `maskConnection` (`connectionProfiles.ts`) substitui por `***`
- Recomendação: usar env var `UTPLSQL_CONN`, não settings.json
- Prompt da sessão usa `password: true` (mascarado)

### Formatos aceitos

`parseConnString` (`src/oracleRunner.ts`) separa as credenciais no **último** `@`
e o usuário no **primeiro** `/`, e entrega o restante (`connectionString`) ao
`node-oracledb` sem alterar. Por isso valem os formatos do próprio driver:

- **EZ Connect**: `user/pass@//host:port/service`
- **TNS alias**: `user/pass@tns_alias` (resolvido por `utplsql.connections.tnsAdminPath`
  → valor user/machine de `sqldeveloper.connections.tnsConfiguration.path` →
  `TNS_ADMIN`; no thick, também `utplsql.oracleClientConfigDir`)
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`
- Senhas com `/` ou `@` são aceitas (split no último `@` e no primeiro `/`)

Só é inválido quando falta o usuário ou o `connectionString` — nesse caso
`parseConnString` lança `oracleRunner.badConnFormat`.

## Connection Profiles (PRD-34)

`src/connectionProfiles.ts` (vscode-dependente). Perfis reutilizáveis de
conexão que encapsulam a string de conexão **e** a configuração associada
(sourcePath, coverageOwner, etc.).

```typescript
interface ConnectionProfile {
  id: string;
  name: string;
  connection: string;            // user@//host:port/service — SEM senha
  description?: string;          // PRD-62: exibido no picker
  charset?: ProfileCharset;      // PRD-62: 'utf8' | 'latin1' | 'win1252'
  sourcePath?: string;
  coverageOwner?: string;
  includePatterns?: string[];
  walletLocation?: string;       // PRD-82: wallet Oracle Cloud (thin)
  isDefault?: boolean;
  lastUsed?: string;
}

type ProfileCharset = 'utf8' | 'latin1' | 'win1252';
```

### Settings

| Setting | Descrição |
|---|---|
| `utplsql.profiles` | Array de `ConnectionProfile` (global) |
| `utplsql.activeProfile` | `id` do perfil ativo (vazio = nenhum) |

### API

```typescript
maskConnection(conn: string): string;                     // "scott/tiger@host" → "scott@host"
selectProfile(profiles): Promise<ConnectionProfile | undefined>;  // QuickPick
pickProfileOrGuide(): Promise<ConnectionProfile | undefined>;     // PRD-62: picker obrigatório pós-invocação
importFromSqlDeveloper(): Promise<ConnectionProfile[]>;   // parse de connections.xml
getActiveProfile(): ConnectionProfile | undefined;
saveProfiles(profiles): Promise<void>;
setActiveProfile(id: string | undefined): Promise<void>;
mergeProfileConfig(global: UtConfig, profile?): UtConfig;
```

- `importFromSqlDeveloper` localiza `connections.xml` do SQL Developer sob
  `~/.sqldeveloper` e `%APPDATA%/SQL Developer` (subpastas `system*`)
- A senha **não** é gravada em `utplsql.profiles`: `connection` guarda só
  `user@//host:port/service` e a senha fica no **SecretStorage** (keychain do
  SO), indexada pelo `id` do perfil. Perfis antigos com senha inline são
  migrados automaticamente no primeiro uso.
- `mergeProfileConfig` aplica os campos do perfil sobre a config global; sem
  perfil → global intacto
- `resolveConnection()` checa o perfil ativo **antes** do setting `utplsql.connection`
- `selectProfile` exibe `description` no `detail` e o `charset` ao lado da
  conexão mascarada quando diferente de `utf8` (PRD-62)
- `pickProfileOrGuide` (PRD-62): se há perfis, delega ao `selectProfile`; se
  não há, oferece criar (`utplsql.newProfile`) ou importar
  (`utplsql.importSqlDevConnections`), e só então repete o picker

## Script Runner (PRD-62)

`src/scriptRunner.ts`. Execução de scripts SQL/PL/SQL arbitrários contra um
perfil de conexão, via Oracle direto (`connectOracle` + `ensurePool` de
`oracleRunner.ts`). Comandos: `utplsql.runScript` (editor),
`utplsql.runScriptFile` (arquivo), `utplsql.runScriptFolder` (pasta).

```typescript
type ProfileCharset = 'utf8' | 'latin1' | 'win1252';
interface SqlStatement { text: string; index: number; line: number }

splitScript(text: string): SqlStatement[];              // puro
decodeScript(bytes: Uint8Array, charset?): string;      // puro
filterScriptFiles(paths: string[], filePattern: string): string[];  // puro
executeScript(connect: ScriptConnect, opts: ScriptRunOptions): Promise<ScriptRunResult>;
connectOracle(connection: string, opts?): Promise<ScriptDb>;
```

- `splitScript`: blocos PL/SQL (`BEGIN`/`DECLARE`/`CREATE ... FUNCTION,
  PROCEDURE, PACKAGE, TRIGGER, TYPE) terminam em `/` em linha própria;
  demais statements terminam em `;`. Comentários e literais nunca quebram o
  split. Classificação preguiçosa no primeiro `;`/`/` (cabeçalho pode
  abranger várias linhas).
- `decodeScript`: `utf8`/`win1252` via `TextDecoder`; `latin1` via
  `Buffer.toString('latin1')` (ISO-8859-1 real — `TextDecoder('iso-8859-1')`
  decodificaria como windows-1252 pelo WHATWG). Ausente/inválido → `utf8`.
- `stripSqlTerminator`: remove o `;` final (terminador do cliente) dos
  statements **SQL** antes de enviar — 19c/21c rejeitavam com
  `ORA-00933`/`ORA-00922` (o 23ai tolerava). Blocos PL/SQL mantêm o `;` do `END;`.
- `executeScript`: sequencial, saída `[N] (ok|erro) <ms> — <resumo>` no
  `OutputChannel`, `stopOnError` (default `true`), `autoCommit`,
  `DBMS_OUTPUT` opcional, cancelamento via `token` + `conn.break()`, senha
  mascarada via `maskConnection`.

| Setting | Default |
|---|---|
| `utplsql.scriptRunner.stopOnError` | `true` |
| `utplsql.scriptRunner.autoCommit` | `true` |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` |
| `utplsql.scriptRunner.dbmsOutput` | `false` |
| `utplsql.scriptRunner.timeoutSeconds` | `300` |

## i18n (PRD-49)

Motor de tradução das mensagens de runtime. `src/i18n.ts` (puro) + catálogos
em `src/i18n/locales/*` para 26 locales + `auto` (27 valores da setting).

```typescript
function resolveLocale(setting: string, vscodeLanguage: string): ExtensionLocale
function t(locale: ExtensionLocale, key: string, params?): string
```

- `resolveLocale`: se a setting é um idioma válido, usa; senão infere do
  idioma do editor (ex.: `pt` → `pt-br`, `zh-tw`/`zh-hk` → `zh-tw`); fallback `en`
- `t`: traduz a chave; chave ausente → pt-BR → a própria chave. Nunca lança.
- `{param}` interpolados por `t(locale, key, { param: valor })`

| Setting | Valores | Default |
|---|---|---|
| `utplsql.language` | `auto` \| `pt-br` \| `en` \| `en-gb` \| `es` \| `zh-cn` \| `zh-tw` \| `ja` \| `de` \| `fr` \| `it` \| `ko` \| `ru` \| `tr` \| `pl` \| `cs` \| `hu` \| `bg` \| `el` \| `id` \| `ro` \| `sr` \| `th` \| `uk` \| `vi` \| `ar` \| `he` | `auto` |

`package.nls*.json` traduzem os títulos de comandos; o motor i18n cobre as
mensagens de runtime (prompts, outputs, diagnósticos).

![Arquitetura de internacionalização (i18n)](../wiki/images/diagram-i18n.png)

## `TestStateManager` (src/state.ts)

Estado em memória durante a sessão:

```typescript
class TestStateManager {
  // Metadados dos TestItems
  setMeta(item, meta): void;
  getMeta(item): ItemMeta | undefined;

  // Cobertura
  setCoverage(uriStr, details): void;
  getCoverage(uriStr): FileCoverageDetail[];   // chave = uri.toString()
  clearCoverage(): void;

  // Resultados da última execução
  setLastResults(results): void;
  getLastResults(): Map<string, TestLineResult>;
  clearLastResults(): void;
  setLastFailedItems(items): void;
  getLastFailedItems(): TestItem[];

  // Última execução (para Rerun Last)
  setLastRun(state): void;
  getLastRun(): LastRunState | undefined;

  // Reporter volátil
  setExtraReporter(name): void;
  consumeExtraReporter(): string | undefined;

  // Suite lookup (para schema mode)
  setSuiteItem(id, item): void;
  getSuiteItem(id): TestItem | undefined;
  clearSuiteMap(): void;

  // Cache
  cachedItems: TestItem[];
  runProfile?: TestRunProfile;
  coverageProfile?: TestRunProfile;
}
```

## `ItemMeta` (src/types.ts)

```typescript
type ItemMeta =
  | { kind: 'suite'; packageName: string; uri: Uri; folder: WorkspaceFolder }
  | { kind: 'test'; packageName: string; procName: string; description: string; uri: Uri; folder: WorkspaceFolder };
```

Armazenado via `WeakMap<TestItem, ItemMeta>` no `TestStateManager`.

## Variáveis de ambiente

| Variável | Uso |
|---|---|
| `UTPLSQL_CONN` | String de conexão Oracle |

## Hierarquia de settings

O VSCode aplica settings nesta ordem (última sobrescreve):
1. Default da extensão
2. User settings (`%APPDATA%/Code/User/settings.json`)
3. Workspace settings (`.vscode/settings.json`)
4. Workspace Folder settings (multi-root)

Recomendação: `sourcePath` no workspace. `connection` via env var (nunca em
settings versionadas).

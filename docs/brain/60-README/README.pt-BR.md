---
tipo: readme
status: ativo
locale: pt-br
titulo: "README (pt-br)"
publicar: README.pt-BR.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · **Português** · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

</div>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql"><img alt="Marketplace" src="https://vsmarketplacebadges.dev/version-short/paneb.vscode-utplsql.svg"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql"><img alt="Installs" src="https://vsmarketplacebadges.dev/installs-short/paneb.vscode-utplsql.svg"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql"><img alt="Downloads" src="https://vsmarketplacebadges.dev/downloads-short/paneb.vscode-utplsql.svg"></a>
  <a href="https://github.com/thepaneb/vscode-utplsql/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/thepaneb/vscode-utplsql/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://codecov.io/gh/thepaneb/vscode-utplsql"><img alt="Coverage" src="https://codecov.io/gh/thepaneb/vscode-utplsql/branch/main/graph/badge.svg"></a>
  <img alt="VS Code" src="https://img.shields.io/badge/VS%20Code-1.125%2B-007ACC">
  <img alt="Node" src="https://img.shields.io/badge/node-24-339933?logo=nodedotjs&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Oracle" src="https://img.shields.io/badge/Oracle-12.1%2B-F80000?logo=oracle&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
  <a href="https://thepaneb.github.io/vscode-utplsql/"><img alt="Website" src="https://img.shields.io/badge/Website-vscode--utplsql-007ACC"></a>
</p>

# utPLSQL Test Runner

Execute e depure testes **utPLSQL** (Oracle PL/SQL) direto no VS Code — **Test Explorer** nativo, cobertura visual, depurador PL/SQL e execução **Oracle direto** via `node-oracledb`. Disponível em **26 idiomas**; requer **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer e execução

- 🧪 **Test Explorer nativo** — suites e testes aparecem na view de testes; rode por teste, suite, arquivo ou pasta.
- 🔍 **CodeLens** — botões Run/Run with Coverage sobre `%suite` e `%test` no editor, sem sair do código.
- 🧬 **Identidade PL/SQL** — descoberta, CodeLens e decorações respeitam `utplsql.discovery.languageIds` (default `plsql`, `sql`, `oracle-sql`) e `files.associations`; `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` e extensões próprias também funcionam.
- ✂️ **Snippets** — snippets `ut-` para as annotations utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) e os principais matchers de `ut.expect`, disponíveis em `sql` e `plsql`.
- ⌨️ **Atalhos de teclado** — prefixo `Ctrl+Shift+U` + tecla para os comandos principais (R = Run All, T = Run File, L = Rerun Last, etc.).
- 🖱️ **Menu de contexto** — clique direito em uma **pasta** ou em um arquivo **`.pks`/`.pkb`** (no Explorer ou no editor) para rodar os testes.
- 🔁 **Smart Re-run** — Rerun Last, Run at Cursor, Run Failed Only com um atalho.
- 🧩 **Schema-aware tree** — organize testes por Schema > Package > Suite > Test no Test Explorer.
- 🏷️ **Tags e ordem aleatória** — filtre testes com `utplsql.tags` (ex.: `fast & !integration`) ou o comando `utPLSQL: Run Tests by Tag...` (QuickPick de seleção múltipla; `!tag` exclui), e execute em ordem aleatória com seed reproduzível (`utplsql.run.randomOrder`).
- 🧭 **Árvore por tag** — organize o Test Explorer como **Tag > Suite > Test** com `utplsql.organization = tag` (uma suite com várias tags aparece sob cada tag) e exiba `[tag1, tag2]` nos rótulos com `utplsql.showTagsInTree`.
- 🏗️ **Geração de suíte** — gera `ut_<pacote>.pks` com um `%test` por rotina a partir de um `.pks`/`.pkb` ou de um objeto do banco, com as opções `utplsql.generate.*`.
- ⏱️ **Duração e persistência** — o resultado do último run (status, mensagem e duração por teste) sobrevive ao reload do workspace; opcionalmente mostra `(1.2s)` no label dos testes (`utplsql.showTestDuration`).
- 🔗 **Testes relacionados** — num `.pks`/`.pkb`/`.sql` de produção, roda as suítes pela convenção `ut_<objeto>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Auto-run ao salvar** — reexecute as suites do `.pks` salvo com `utplsql.autoRun = onSave`, com debounce por arquivo (`utplsql.autoRunDelayMs`) e política de fila quando já há execução em andamento (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **Descoberta DB-first** — monte a árvore a partir de `ut_runner.get_suites_info` e reconstrua o cache de anotações pela paleta.
- 🌳 **Árvore de testes lazy** — no modo `schema`, packages/suites/testes são resolvidos sob demanda ao expandir, então schemas grandes abrem na hora.
- 📁 **Multi-root workspace** — cada pasta do workspace tem suas próprias suítes, com descoberta, execução e cobertura independentes.
- 🚀 **Oracle direto (via node-oracledb)** — streaming em tempo real, sem esperar o batch terminar.
- 📜 **Scripts SQL** — execute o script atual, um arquivo do Explorer ou uma pasta inteira no perfil de conexão ativo (respeita o charset, com `DBMS_OUTPUT` e `stopOnError`).

### Cobertura

- 📊 **Cobertura visual** — gutters coloridos por linha (coberta/não coberta) e percentual por arquivo na aba **Coverage**.
- 📈 **Cobertura por declaração e de views** — a aba Coverage mostra `% de declarações` (PROCEDURE/FUNCTION) por arquivo e rastreia views executadas via `V$SQL`.
- 🎯 **Escopo de cobertura** — inclua/exclua objetos e regex de schema/objeto (`utplsql.coverage.*`) para remover ruído do framework e incluir objetos alcançados dinamicamente.
- 🗂️ **Fonte virtual do banco** — sem arquivo local, o *jump to failure* e a cobertura abrem um documento somente leitura resolvido de `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **Relatório HTML de cobertura** — com `utplsql.coverage.htmlReport`, o run grava `test-results/coverage.html` e oferece **Abrir no navegador** / **Salvar em arquivo…** sem segurar o Test Explorer.

### Depurador

- 🐛 **Debug PL/SQL** — breakpoints e step debugging de testes utPLSQL via `DBMS_DEBUG` (Debug Adapter nativo); depure **no cursor**, os testes **com falha** ou a **última execução** pela paleta (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Conexões e segurança

- 🔌 **Perfis de conexão** — salve e alterne entre múltiplos ambientes (DEV/TEST/PROD) com configurações por perfil, via status bar ou command palette.
- 🔐 **TNS no thin + wallet** — `utplsql.connections.tnsAdminPath` resolve aliases de `tnsnames.ora` no driver thin (fallback para SQL Developer/`TNS_ADMIN`); o `walletLocation` do perfil e `utPLSQL: Set wallet password` guardam a senha da wallet no SecretStorage; O segredo da wallet é vinculado à `connection` do perfil; mudá-la descarta a senha guardada (segredos legados são migrados na primeira leitura).
- ⚡ **Reindexação incremental** — no modo file o watcher faz debounce por URI e reindexa só a suite alterada; tag/schema e rajadas caem no full refresh (PRD-103).
- 🧹 **Limpeza do pool ocioso** — `utplsql.oraclePoolCloseAfterRun` fecha as conexões ociosas do pool Oracle após o último run/coverage/export/discovery; desligue para manter o pool aquecido.
- 🪶 **Ativação enxuta** — a extensão ativa só em workspaces PL/SQL; a validação de setup é preguiçosa, memoizada e nunca abre Oracle na ativação.
- 🔎 **Trace e desempenho** — `utplsql.trace` e `utplsql.perf.enabled`/`perf.reportFile` (opt-in) medem discovery, tree build, run, polling e XML parsing; desligados por padrão e nunca registram credenciais.
- 🔒 **Hardening de segurança das conexões** — as settings de conexão são `machine`-scoped, a extensão fica desabilitada em workspaces não confiáveis e a senha do perfil é vinculada à conexão.
- 🔧 **Diagnósticos de setup** — validação proativa de conexão, grants e versão com quick-fix.

### Relatórios

- 🧾 **Run with Reporter (Export)** — roda a seleção com qualquer reporter do banco e grava a saída no Output ou em arquivo (`utplsql.reporter.*`), sem alterar os resultados do Test Explorer.

### UX e diagnósticos

- ✅ **Decorações inline** — ícones ✓/✗/⚠ no editor após execução, com tooltip da falha e overview ruler.
- 🔬 **Diff inline esperado × obtido** — em falhas de asserção, o Test Explorer mostra o **diff nativo** do VS Code com os valores *Expected*/*Actual* extraídos da mensagem do reporter.
- 📌 **Status Bar** — indicador com contagem pass/fail, duração e progresso em tempo real; clique no **toggle de cobertura** para alternar o modo de cobertura da sessão (`utPLSQL: Toggle Coverage`).
- 🎯 **Jump to failure** — navegação direta para a linha da asserção que falhou (via "Go to Error" nativo).
- 🧱 **Diagnósticos de compilação** — após cada execução, erros de compilação PL/SQL (`ALL_ERRORS`) aparecem no Problems Panel sob o source `utPLSQL Compilation` (setting `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Progresso e cancelamento** — execuções longas mostram notificação de progresso com contagem e botão *Cancel* (além do `utplsql.timeoutMinutes` opcional).
- 🌍 **i18n — 26 idiomas** — `utplsql.language` segue o VSCode (26 locales: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Instalação

A extensão pode ser instalada de duas formas:

1. **Pelo Marketplace:** Procure por **utPLSQL Test Runner** no painel de extensões do VSCode (`Ctrl+Shift+X`) e clique em **Instalar**.
2. **Manualmente (.vsix):** Baixe o arquivo `.vsix` da versão desejada e instale no VSCode:
   * **Via Linha de Comando:** `code --install-extension vscode-utplsql-<versao>.vsix`
   * **Via Interface:** Abra o painel de Extensões (`Ctrl+Shift+X`), clique nos três pontos `...` (canto superior direito) e selecione **Install from VSIX...**.

## Requisitos

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** instalado no banco Oracle.
- **VSCode 1.125+** (Node 24).

A extensão conecta-se diretamente ao banco Oracle via `node-oracledb` (driver thin, sem Instant Client). O VSIX já inclui o pacote `oracledb`.

**Compatibilidade Oracle / utPLSQL:**

| Oracle | utPLSQL | Observações |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Recomendado; charset `AL32UTF8`. |
| 12.2 | apenas v3.1.x | O v3.2.x não compila (`PLS-00222`). O charset `WE8DEC` da imagem perde caracteres não representáveis (ex.: `€`); o driver thin ignora `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |

## Conexão

A extensão precisa de uma string de conexão Oracle para rodar os testes. A
resolução segue esta ordem:

1. **Perfil de conexão ativo** — `utplsql.activeProfile` apontando para um perfil em `utplsql.profiles` (sobrescreve tudo abaixo).
2. **Setting `utplsql.connection`** — lido do `settings.json` do projeto/usuário.
3. **Variável de ambiente `UTPLSQL_CONN`** — definida antes de abrir o VSCode.
4. **Cache da sessão** — se o usuário já digitou a conexão via prompt.
5. **Prompt ao usuário** — pergunta e mantém só na sessão atual.

Perfis de conexão (`utplsql.profiles`) também podem sobrescrever `sourcePath`, `coverageOwner`, etc. por ambiente — veja `utplsql.activeProfile` na tabela de configuração.

⚠️ **Recomendação de segurança:** a string de conexão contém senha. **NÃO** use o
setting `utplsql.connection` em ambientes compartilhados (o settings.json pode
ser versionado ou visível a outros). Em vez disso, **use a variável de ambiente
`UTPLSQL_CONN`**:

```powershell
# PowerShell
$env:UTPLSQL_CONN = "usuario/senha@//host:1521/servico"
code .
```

```bash
# Bash
export UTPLSQL_CONN="usuario/senha@//host:1521/servico"
code .
```

Se nem o setting nem a env var estiverem definidos, a extensão pergunta a
conexão e a mantém apenas em memória durante a sessão — use o comando
**utPLSQL: Limpar conexão da sessão** (palette de comandos) para limpá-la.

**Formatos aceitos:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS alias**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/caminho/wallet`

> 🔒 **Settings reforçadas:** as settings de conexão (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`) são **`machine`-scoped**; a extensão fica **desabilitada em workspaces não confiáveis**; e a senha do perfil é **vinculada à conexão**.

## Como funciona

A extensão conecta-se diretamente ao banco Oracle via `node-oracledb`, faz streaming dos resultados em tempo real e os traduz para as APIs nativas do VSCode.

Sem arquivos temporários, sem esperar o batch. Resultados aparecem no
Test Explorer **conforme cada teste termina**.

## Configuração

| Setting | Default | Descrição |
|---|---|---|
| `utplsql.connection` | `""` | Conexão Oracle. **Deixe vazio** e use a variável de ambiente `UTPLSQL_CONN` para não gravar a senha. Se ambos vazios, a extensão pergunta (guarda só na sessão). |
| `utplsql.sourcePath` | `install` | Pasta do código de produção (para mapear a cobertura aos arquivos). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Globs para descobrir os specs com `%suite`/`%test`. Se seus testes estão em `.sql`, use `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Language IDs tratados como PL/SQL na descoberta, CodeLens e decorações. As extensões vêm das extensões instaladas e de `files.associations`; use `["plsql"]` para não varrer `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Tentativas extras para falhas transitórias de descoberta no banco (rede/timeout). 0 desliga; erros de autenticação/permissão nunca são repetidos. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL em segundos do cache em memória de metadados Oracle (`get_suites_info`, reporters e prefixo do schema utPLSQL). 0 desliga o cache. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Prefixo do nome do pacote de teste gerado. |
| `utplsql.generate.testPackageSuffix` | `""` | Sufixo do nome do pacote de teste gerado. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` gerados por rotina do package de produção. |
| `utplsql.generate.generateComments` | `true` | Adiciona `-- TODO` em cada `%test` gerado. |
| `utplsql.showTestDuration` | `false` | Sufixa a duração do último run no label dos testes (ex.: `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Schema dono dos objetos cobertos. Vazio = usa o usuário da conexão (em maiúsculas). |
| `utplsql.coverage.schemes` | `[]` | Schemas cobertos (`a_coverage_schemes`). Vazio = usuário da conexão (ou `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Objetos a incluir na cobertura, como `OWNER.NAME` (ex.: `["APP.MEU_PKG"]`). Útil para objetos alcançados só dinamicamente. |
| `utplsql.coverage.excludeObjects` | `[]` | Objetos a excluir da cobertura, como `OWNER.NAME` (ex.: `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex de schemas a incluir na cobertura (ex.: `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex de objetos a incluir na cobertura. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex de schemas a excluir da cobertura. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex de objetos a excluir da cobertura (ex.: `^UT_` para o framework utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Grava o relatório HTML de cobertura em `test-results/coverage.html` e oferece **Abrir no navegador** / **Salvar em arquivo…** após o run (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Timeout em minutos para a execução dos testes. |
| `utplsql.dbmsOutput` | `false` | Habilita `DBMS_OUTPUT` na sessão de teste. Útil para depuração. |
| `utplsql.additionalReporters` | `[]` | Reporters adicionais para incluir em toda execução (ex.: `["ut_coverage_html_reporter"]`). Os padrões (documentation, junit) são sempre incluídos e não precisam ser listados. |
| `utplsql.reporter.clientCharacterSet` | `""` | Charset do cliente (`a_client_character_set`) para o comando **Run with Reporter (Export)**. Vazio usa o default do reporter. |
| `utplsql.reporter.colorConsole` | `false` | Habilita cor ANSI (`a_color_console`) em reporters textuais de console no export. |
| `utplsql.tags` | `""` | Expressão de tags do utPLSQL para filtrar quais testes executam (ex.: `fast & !integration`). Vazio executa todos. |
| `utplsql.run.randomOrder` | `false` | Executa os testes em ordem aleatória, para revelar dependências de ordem entre eles. |
| `utplsql.run.randomOrderSeed` | `0` | Seed da ordem aleatória. `0` = sorteada pelo banco (não reproduzível); > 0 reproduz a mesma ordem. |
| `utplsql.codeLens.enabled` | `true` | Exibe botões CodeLens Run/Run with Coverage sobre `%suite` e `%test`. |
| `utplsql.statusBar.enabled` | `true` | Exibe indicador de status dos testes na barra de status. |
| `utplsql.decorations.enabled` | `true` | Exibe decorações de pass/fail nas linhas `%suite` e `%test` após execução. |
| `utplsql.oraclePoolMin` | `2` | Conexões mínimas mantidas no pool do Oracle runner (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Conexões máximas no pool do Oracle runner (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Incremento ao expandir o pool do Oracle runner (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Segundos entre health checks das conexões ociosas do pool (node-oracledb). `0` = ping a cada checkout. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Modo do driver: `thin` (JavaScript puro, sem cliente nativo) ou `thick` (usa o Oracle Instant Client). Use `thick` apenas em bancos que exigem NNE (Native Network Encryption); requer `utplsql.oracleClientLibDir` e recarregar a janela. |
| `utplsql.oracleClientLibDir` | `""` | Diretório do Oracle Instant Client. Obrigatório quando `utplsql.oracleClientMode` é `thick` (ex.: `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| O debug não para no breakpoint | Package sem debug info ou grants de debug ausentes | Compile com `PLSQL_OPTIMIZE_LEVEL <= 1` (ou `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) e conceda `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. Breakpoints em `test_*.pkb` podem não parar (o utPLSQL executa os testes via SQL dinâmico); coloque-os no código sob teste. |
| `utplsql.oracleClientConfigDir` | `""` | Diretório de configuração Oracle (TNS_ADMIN) com `sqlnet.ora`/`tnsnames.ora`. Opcional; usado apenas pelo driver thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Diretório com `tnsnames.ora` para resolver **aliases TNS no driver thin**. Precedência: esta setting → valor user/machine de `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Organização da árvore: `file` (por caminho), `schema` (Schema > Package > Suite > Test) ou `tag` (Tag > Suite > Test). No modo `schema`, suites também são descobertas do banco (`ut_runner.get_suites_info`, com fallback para `ALL_OBJECTS`/`ALL_SOURCE`) quando os arquivos `.pks` não estão no workspace — URI virtual `utplsql-db:/` (execução e jump to failure funcionam; sem CodeLens/decorations). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Padrão glob para extrair schema do caminho. Use `{schema}` como placeholder. No modo `schema`, os diretórios abaixo da base do padrão (ex.: `db/*`) definem os schemas consultados no banco. |
| `utplsql.discovery.source` | `auto` | Fonte da árvore no modo `schema`: `auto` usa a API do banco (`ut_runner.get_suites_info`) e cai para `ALL_SOURCE`/arquivos quando indisponível; `database` exige a API; `file` desliga a descoberta via banco. |
| `utplsql.refreshDebounceMs` | `300` | Debounce (ms) para agrupar eventos do watcher de arquivos `.pks`/`.pkb` antes de atualizar o Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Mostra erros de compilação PL/SQL do banco de dados (`ALL_ERRORS`) como sublinhados no editor e no Problems Panel (origem "utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Exibe diagnósticos de configuração (conexão, grants, versão) e de **integridade da instalação utPLSQL** (objetos inválidos no schema UT3, com quick-fix "Recompilar UT3") com quick-fix actions. |
| `utplsql.showTagsInTree` | `false` | Anexa as `%tags` de cada suite/teste como sufixo `[tag1, tag2]` no label do Test Explorer. |
| `utplsql.autoRun` | `off` | Auto-run ao salvar (modo watch): `off` ou `onSave` (re-executa as suites do `.pks` salvo). |
| `utplsql.autoRunDelayMs` | `500` | Debounce (ms) por arquivo no auto-run; saves rápidos do mesmo arquivo disparam uma única execução. |
| `utplsql.autoRunQueue` | `skip` | O que fazer quando o auto-run dispara durante uma execução: `skip` ignora, `replace` reagenda. |
| `utplsql.profiles` | `[]` | Perfis de conexão Oracle salvos (nome, connection, e overrides de `sourcePath`/`coverageOwner`/etc.) para alternar entre ambientes. **As senhas ficam no keychain do SO (VS Code SecretStorage), não nas configurações** — o campo `connection` armazena apenas `user@//host:port/service`. Perfis legados com senha embutida são migrados automaticamente no primeiro uso. (Referência completa dos campos: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID do perfil ativo (`utplsql.profiles`). Quando definido, sobrescreve `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Rastreia views executadas via `V$SQL` (cobertura booleana). Requer `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Habilita o debug PL/SQL de testes (`DBMS_DEBUG`). Requer `node-oracledb` + grants. Compile o package alvo com debug info (`PLSQL_OPTIMIZE_LEVEL <= 1`) e conceda `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Pausa em exceções PL/SQL durante o debug. |
| `utplsql.debugger.timeoutSeconds` | `300` | Timeout (s) da sessão de debug. |
| `utplsql.debugger.compileOnDebug` | `false` | Compila o objeto com informação de debug (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) antes de iniciar a sessão de debug. |
| `utplsql.scriptRunner.stopOnError` | `true` | Para a execução do script na primeira falha (`false` = continua registrando as demais). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` em cada statement do script. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs para listar arquivos na execução de pasta de scripts. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captura e exibe `DBMS_OUTPUT` durante a execução do script. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Timeout (s) por statement do script (`callTimeout`). |
| `utplsql.language` | `auto` | Idioma das mensagens de runtime. `auto` segue o VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; senão en). Cobre os **26 locales**. |

Exemplo (`.vscode/settings.json` do projeto):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection fica vazio -> use a variável de ambiente UTPLSQL_CONN
}
```

E, antes de abrir o VSCode (ou no perfil do PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/senha@//localhost:1521/XEPDB1"
```

### Para contribuidores

Crie um arquivo `.env` na raiz do projeto (gitignorado) com as variáveis de
ambiente usadas pelos testes de integração:

```bash
UTPLSQL_CONN=seu_user/senha@//host:1521/service
```

## Uso

1. Abra o projeto PL/SQL (com o código e os packages de teste).
2. Compile o código e os testes no banco (extensão Oracle / SQLcl).
3. Abra a view **Testing** → as suites aparecem.
4. Rode:
   - Pelo **CodeLens** — botões ▶ Run/Run with Coverage sobre cada `%suite` e `%test` no editor.
   - Pelo **gutter** ao lado de cada teste/suite, ou
   - Pelos **atalhos de teclado** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File, etc.), ou
   - Botão **Run Tests** da view Test Explorer, ou
   - **Clique direito** numa pasta/arquivo → *utPLSQL: Rodar testes…* (com ou sem cobertura).
5. Após a execução, veja:
   - **Decorações inline** (✓/✗/⚠) no editor ao lado das anotações de teste.
   - **Status Bar** com contagem pass/fail e duração total.
   - **Test Explorer** com resultados detalhados.
6. Para cobertura, use o perfil **Run with Coverage** (ou o item de menu "com cobertura").
7. Para repetir execuções rapidamente:
   - `Ctrl+Shift+U L` — **Rerun Last** (repete a última execução, com ou sem coverage).
   - `Ctrl+Shift+U U` — **Run at Cursor** (executa o `%test`/`%suite` sob o cursor).
   - `Ctrl+Shift+U X` — **Run Failed Only** (executa apenas os testes que falharam).
8. Para diagnóstico, use `utPLSQL: Mostrar informações` na palette — exibe versões API/DB com opção de copiar.
9. **utPLSQL: Selecionar reporter adicional...** — QuickPick com reporters disponíveis no banco.
10. **utPLSQL: Cancelar execução** — interrompe a execução em andamento (`Escape` durante execução).
11. **utPLSQL: Atualizar testes** — força rediscovery dos `.pks`.

> 💡 **Ao escrever testes:** o parser é dirigido por tokens — basta ter `%suite`
> e a declaração `create package` no arquivo, e cada `%test` seguido do seu
> `PROCEDURE`. Não há requisito de linhas em branco.

### Annotations suportadas (v0.10.0+)

Além de `%suite` e `%test`, o discovery entende:

| Annotation | Efeito no Test Explorer |
|---|---|
| `-- %disabled` | Suíte ou teste **não aparece** na árvore (pulado no discovery) |
| `-- %throws(-20001)` | Marca que o teste espera a exceção 20001 (metadado `expectedError`) |
| `-- %tags(fast, critical)` | Tags do teste; filtre a execução com a setting `utplsql.tags` (ex.: `fast & !integration`) |
| `-- %displayname(Nome)` | Nome customizado exibido no lugar da descrição do `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Marca a suíte com lifecycle hooks (metadado) |

Annotations são case-insensitive. No header da suíte (entre `%suite` e o
primeiro `%test`) aplicam à suíte; após o `%test`, aplicam ao teste.

## Comandos

Todos os comandos da extensão (palette `Ctrl+Shift+P` prefixo `utPLSQL:`):

| Comando | Descrição | Atalho via UI |
|---|---|---|
| `utPLSQL: Rodar todos os testes` | Executa todas as suites do workspace | Botão ▶ na view Testing |
| `utPLSQL: Rodar testes deste arquivo` | Executa suites do `.pks`/`.pkb` ativo | Clique direito → arquivo |
| `utPLSQL: Rodar testes deste arquivo com cobertura` | Idem, perfil com cobertura | Clique direito → arquivo |
| `utPLSQL: Rodar testes desta pasta` | Executa suites da pasta selecionada | Clique direito → pasta |
| `utPLSQL: Rodar testes desta pasta com cobertura` | Idem, perfil com cobertura | Clique direito → pasta |
| `utPLSQL: Atualizar testes` | Força rediscovery dos `.pks` | — |
| `utPLSQL: Cancelar execução` | Interrompe a execução em andamento | — |
| `utPLSQL: Mostrar informações do utPLSQL` | Versões API/DB com opção de copiar | — |
| `utPLSQL: Selecionar reporter adicional...` | QuickPick com reporters do banco | — |
| `utPLSQL: Limpar conexão da sessão` | Remove a conexão do cache da sessão | — |
| `utPLSQL: Rerun Last` | Repete a última execução | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Executa o teste sob o cursor | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Reexecuta apenas testes falhos | `Ctrl+Shift+U X` |
| `utPLSQL: Validar configuração` | Roda validação completa do setup (conexão, instalação UT3) e mostra resultados | — |
| `utPLSQL: Configurar conexão` | Abre settings em `utplsql.connection` | — |
| `utPLSQL: Copiar grants de cobertura para clipboard` | Copia grants SQL para clipboard | — |
| `utPLSQL: Mostrar Test Explorer` | Foca a view Testing | — |
| `utPLSQL: Alternar perfil de conexão...` | Alterna o perfil de conexão ativo (QuickPick) | Clique na status bar (com perfil ativo) |
| `utPLSQL: Novo perfil de conexão...` | Wizard para criar e ativar um perfil | — |
| `utPLSQL: Gerenciar perfis de conexão` | Abre settings em `utplsql.profiles` | — |
| `utPLSQL: Importar conexões do SQL Developer` | Importa conexões do SQL Developer (connections.xml) | — |
| `utPLSQL: Depurar teste (PL/SQL)` | Inicia sessão de debug do teste sob o arquivo ativo | — |
| `utPLSQL: Depurar teste no cursor` | Inicia uma sessão de depuração do `%test`/`%suite` sob o cursor | — |
| `utPLSQL: Depurar testes falhos` | Inicia uma sessão de depuração dos testes que falharam na última execução (QuickPick quando houver vários) | — |
| `utPLSQL: Depurar última execução` | Inicia uma sessão de depuração da última execução | — |
| `utPLSQL: Compilar para debug` | Compila o objeto do arquivo/pasta selecionado com informação de debug | — |
| `utPLSQL: Reconstruir cache de anotações` | Reconstrói o cache de anotações do utPLSQL no banco e atualiza a árvore | — |
| `utPLSQL: Executar script` | Executa o script aberto no editor contra um perfil de conexão | Clique direito → arquivo de script |
| `utPLSQL: Executar arquivo de script` | Executa um arquivo de script do Explorer (decodificado no charset do perfil) | Clique direito → arquivo |
| `utPLSQL: Executar pasta de scripts` | Executa os scripts da pasta em ordem alfabética | Clique direito → pasta |
| `utPLSQL: Definir senha da wallet` | Define/limpa a senha da wallet Oracle Cloud do perfil ativo (SecretStorage) | — |
| `utPLSQL: Rodar com reporter (export)` | Roda a seleção com um reporter escolhido e grava a saída em Output/arquivo (não altera os resultados) | Test Explorer → menu do item |
| `utPLSQL: Gerar suíte de teste…` | gera `ut_<pacote>.pks` com um `%test` por rotina a partir de um `.pks`/`.pkb` ou de um objeto do banco, com as opções `utplsql.generate.*` | Clique direito → arquivo |
| `utPLSQL: Rodar testes relacionados` | num `.pks`/`.pkb`/`.sql` de produção, roda as suítes pela convenção `ut_<objeto>` | Clique direito → arquivo |
| `utPLSQL: Alternar cobertura` | Alterna o modo de cobertura da sessão (clique no item da barra de status). | — |
| `utPLSQL: Executar testes por tag...` | Executa as suites/testes que correspondem às tags selecionadas (`!tag` exclui). | — |

> **Recompilar UT3** (`utplsql.recompileUt3`) **não** é um comando da paleta — é
> um quick-fix interno do diagnostic "utPLSQL Setup" (objetos inválidos no
> schema utPLSQL).

## Keybindings

Todos os atalhos usam o prefixo `Ctrl+Shift+U` (`Cmd+Shift+U` no Mac):

| Atalho | Comando |
|---|---|
| `Ctrl+Shift+U R` | Rodar todos os testes |
| `Ctrl+Shift+U T` | Rodar testes do arquivo |
| `Ctrl+Shift+U Shift+T` | Rodar testes do arquivo com cobertura |
| `Ctrl+Shift+U F` | Atualizar testes (refresh) |
| `Ctrl+Shift+U I` | Mostrar informações do utPLSQL |
| `Ctrl+Shift+U C` | Limpar conexão da sessão |
| `Ctrl+Shift+U L` | Rerun last (último teste) |
| `Ctrl+Shift+U U` | Run at cursor (teste sob cursor) |
| `Ctrl+Shift+U X` | Run failed only (apenas falhas) |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Rodar testes relacionados |
| `Ctrl+Shift+U D` | Depurar teste no cursor |
| `Ctrl+Shift+U Shift+D` | Depurar testes falhos |
| `Escape` | Cancelar execução |

## Cobertura

- Linhas **executadas** ficam verdes no gutter; **não executadas**, vermelhas.
- A aba **Test Coverage** mostra o **percentual por arquivo/pasta**.



A cobertura é reportada via `ut_coverage_cobertura_reporter` e mapeada aos arquivos-fonte
automaticamente usando o setting `utplsql.sourcePath` e o schema `utplsql.coverageOwner`.
A extensão resolve objetos `package`, `package body`, `function`, `procedure`,
`type body`, `trigger` e `view`, testando `.sql`, `.pks`, `.pkb`, `.prc`, `.fnc`,
`.trg`, `.tpb`, `.bdy` e `.typ` sob as pastas de código-fonte.

## Reporters

A extensão sempre inclui **dois** reporters padrão:
`ut_documentation_reporter` (stdout) e
`ut_junit_reporter` (resultados → Test Explorer). O
`ut_coverage_cobertura_reporter` é adicionado **apenas ao rodar com cobertura**.

**Validação dinâmica** — antes de rodar com cobertura, a extensão consulta
o banco via `TABLE(ut_runner.get_reporters_list())` para verificar se `UT_COVERAGE_COBERTURA_REPORTER`
existe. Se não existir (ex.: utPLSQL desatualizado), a cobertura é pulada com um aviso no output. A execução
dos testes nunca é bloqueada.

**Reporters adicionais fixos** — setting `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Os reporters padrão são automaticamente deduplicados, mesmo se
listados aqui.

**Reporter volátil por sessão** — o comando **Selecionar reporter adicional...** abre um QuickPick com a lista dinâmica do banco; o reporter escolhido é guardado na sessão e **aplicado na próxima execução**.

## Requisitos no banco

**Cobertura** (sempre) — habilita o profiler:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_que_roda_os_testes>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_que_roda_os_testes>;
```
Sem isso, os testes rodam mas a cobertura sai **vazia**.

**Descoberta de testes em OUTROS schemas** (install **compartilhado** do utPLSQL, ex.: owner `UT3`):
para o framework enxergar e parsear os testes dos schemas de aplicação, o owner do utPLSQL precisa
**ler o dicionário** desses schemas:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` sozinho NÃO basta** — precisa dos grants **diretos** nessas views
  (por causa do `dbms_assert.sql_object_name` em contexto definer).
- É preciso também o **gatilho de DDL** do utPLSQL instalado (mantém o cache de annotations em dia).
- Verificação (como o owner): `SELECT ut_metadata.get_source_view_name FROM dual;` deve retornar `dba_source`.

> Em install **por schema** (utPLSQL no mesmo schema dos testes), esses grants cross-schema **não**
> são necessários — o framework lê o próprio source.

## Limitações conhecidas

- O mapeamento resultado→teste é feito por nome de package + nome/descrição do teste;
  descrições idênticas em packages diferentes podem gerar ambiguidade (o índice é
  escopado por package para minimizar isso).
- A descoberta lê os `.pks` (specs); mantenha as annotations `%suite`/`%test` no spec.

## Troubleshooting

| Sintoma | Causa provável | Solução |
|---|---|---|
| Suites não aparecem | Problema de conexão | Rode `utPLSQL: Validar configuração` para diagnóstico |
| Cobertura vazia | Falta `GRANT EXECUTE ON DBMS_PROFILER` | Execute grants em [Requisitos](#requisitos-no-banco) ou use `utPLSQL: Copiar grants de cobertura para clipboard` |
| Cobertura vazia | Oracle 12.2+ exige grants adicionais | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Erro de compilação sem indicação | Código com erro de sintaxe PL/SQL | Mantenha `utplsql.compilationDiagnostics.enabled` ativado (padrão); os erros de `ALL_ERRORS` aparecem no Problems Panel após uma execução |
| Erro de conexão | String malformada ou DB inacessível | Use `utPLSQL: Validar configuração` |
| Timeout ao executar | Testes demoram mais que `timeoutMinutes` | Aumente `utplsql.timeoutMinutes` |
| `%suite` não reconhecido | Falta `%suite`/`create package` no arquivo, ou `%test` sem `PROCEDURE` | Verifique o spec; rode `utPLSQL: Atualizar testes` |
| CodeLens não aparece | `editor.codeLens` desabilitado ou conflito | Habilite `"editor.codeLens": true`; verifique `utplsql.codeLens.enabled` |
| Atalhos não funcionam | Conflito com outra extensão ou atalho do VSCode | Vá em File → Preferences → Keyboard Shortcuts e busque `utplsql` para redefinir |
| Precisa de diagnósticos | Não está claro o que a extensão está fazendo internamente | Defina `UTPLSQL_DEBUG=1` antes de iniciar o VSCode para logs de diagnóstico opt-in (contexto de falhas de conexão/discovery/cobertura) no console do Extension Host |

## Aviso legal

Este é um projeto comunitário independente. Não possui afiliação, endosso ou patrocínio da equipe do framework utPLSQL nem da Oracle Corporation. utPLSQL e Oracle são marcas registradas de seus respectivos proprietários.

## Apoie o projeto

Se esta extensão te ajuda, você pode apoiar a manutenção com um café — totalmente opcional. ☕

[☕ Pague-me um café](https://buymeacoffee.com/gilclebera)

## Licença

MIT © Gil Cleber Barboza

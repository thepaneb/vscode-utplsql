---
tipo: readme
status: ativo
locale: it
titulo: "README (it)"
publicar: README.it.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · **Italiano** · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Esegui e debugga i test **utPLSQL** (Oracle PL/SQL) direttamente in VS Code — **Test Explorer** nativo, copertura visuale, debugger PL/SQL ed esecuzione **Oracle diretta** tramite `node-oracledb`. Disponibile in **26 lingue**; richiede **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer ed esecuzione

- 🧪 **Test Explorer nativo** — suite e test appaiono nella vista di test; esegui per test, suite, file o cartella.
- 🔍 **CodeLens** — pulsanti Run/Run with Coverage sopra `%suite` e `%test` nell'editor, senza lasciare il codice.
- 🧬 **Identità PL/SQL** — discovery, CodeLens e decorazioni rispettano `utplsql.discovery.languageIds` (default `plsql`, `sql`, `oracle-sql`) e `files.associations`; funzionano anche `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` ed estensioni personalizzate.
- ✂️ **Snippet** — snippet `ut-` per le annotation utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) e i principali matcher di `ut.expect`, disponibili in `sql` e `plsql`.
- ⌨️ **Scorciatoie da tastiera** — prefisso `Ctrl+Shift+U` + tasto per i comandi principali (R = Run All, T = Run File, L = Rerun Last, ecc.).
- 🖱️ **Menu contestuale** — clic destro su una **cartella** o su un file **`.pks`/`.pkb`** (nell'Esplora file o nell'editor) per eseguire i test.
- 🔁 **Re-esecuzione intelligente** — Rerun Last, Run at Cursor, Run Failed Only con una singola scorciatoia.
- 🧩 **Albero basato su schema** — organizza i test per Schema > Package > Suite > Test nel Test Explorer.
- 🏷️ **Tag e ordine casuale** — filtra i test con `utplsql.tags` (es. `fast & !integration`) o con il comando `utPLSQL: Run Tests by Tag...` (QuickPick a selezione multipla; `!tag` esclude), ed esegui in ordine casuale con seed riproducibile (`utplsql.run.randomOrder`).
- 🧭 **Albero per tag** — organizza il Test Explorer come **Tag > Suite > Test** con `utplsql.organization = tag` (una suite con più tag compare sotto ciascun tag) e mostra `[tag1, tag2]` sulle etichette con `utplsql.showTagsInTree`.
- 🏗️ **Generazione della suite** — genera `ut_<package>.pks` con un `%test` per routine da un `.pks`/`.pkb` o da un oggetto del database, con le opzioni `utplsql.generate.*`.
- ⏱️ **Durata e persistenza** — il risultato dell’ultima esecuzione (stato, messaggio e durata per test) sopravvive al reload del workspace; opzionalmente mostra `(1.2s)` sulle etichette (`utplsql.showTestDuration`).
- 🔗 **Test correlati** — su un `.pks`/`.pkb`/`.sql` di produzione, esegue le suite secondo la convenzione `ut_<oggetto>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Esecuzione automatica al salvataggio** — riesegui le suite del `.pks` salvato con `utplsql.autoRun = onSave`, con un debounce per file (`utplsql.autoRunDelayMs`) e una politica di coda quando è già in corso un'esecuzione (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **Scoperta DB-first** — costruisci l'albero da `ut_runner.get_suites_info` e ricostruisci la cache delle annotazioni dalla palette.
- 🌳 **Albero dei test lazy** — in modalità `schema`, package/suite/test vengono risolti su richiesta all’espansione, quindi gli schemi grandi si aprono all’istante.
- 📁 **Workspace multi-root** — ogni cartella del workspace ha le proprie suite, con scoperta, esecuzione e copertura indipendenti.
- 🚀 **Oracle diretto (via node-oracledb)** — streaming in tempo reale, senza attendere la fine del batch.
- 📜 **Script SQL** — esegui lo script corrente, un file di Explorer o un'intera cartella sul profilo di connessione attivo (charset rispettato, con `DBMS_OUTPUT` e `stopOnError`).

### Copertura

- 📊 **Copertura visiva** — margini colorati per riga (coperto/non coperto) e percentuale per file nella scheda **Coverage**.
- 📈 **Copertura di statement e viste** — la scheda Coverage mostra `% di statement` (PROCEDURE/FUNCTION) per file e tiene traccia delle viste eseguite tramite `V$SQL`.
- 🎯 **Ambito di copertura** — includi/escludi oggetti e regex di schema/oggetto (`utplsql.coverage.*`) per rimuovere il rumore del framework e aggiungere oggetti raggiunti dinamicamente.
- 🗂️ **Sorgente virtuale dal database** — senza file locale, il *jump to failure* e la copertura aprono un documento di sola lettura risolto da `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **Report HTML di copertura** — con `utplsql.coverage.htmlReport`, l’esecuzione scrive `test-results/coverage.html` e offre **Apri nel browser** / **Salva su file…** senza bloccare il Test Explorer.

### Debugger

- 🐛 **Debug PL/SQL** — breakpoint e debug passo-passo dei test utPLSQL tramite `DBMS_DEBUG` (Debug Adapter nativo); esegui il debug **al cursore**, dei test **falliti** o dell'**ultima esecuzione** dalla palette (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Connessioni e sicurezza

- 🔌 **Profili di connessione** — salva e passa da un ambiente all'altro (DEV/TEST/PROD) con impostazioni per profilo, tramite barra di stato o palette comandi.
- 🔐 **TNS in thin + wallet** — `utplsql.connections.tnsAdminPath` risolve gli alias di `tnsnames.ora` nel driver thin (fallback a SQL Developer/`TNS_ADMIN`); `walletLocation` del profilo e `utPLSQL: Set wallet password` conservano la password del wallet nel SecretStorage; Il segreto del wallet è legato alla `connection` del profilo; cambiarla scarta la password salvata (i segreti legacy vengono migrati alla prima lettura).
- ⚡ **Reindicizzazione incrementale** — in modalità file il watcher esegue debounce per URI e reindicizza solo la suite modificata; tag/schema e le raffiche passano a un full refresh (PRD-103).
- 🧹 **Pulizia del pool inattivo** — `utplsql.oraclePoolCloseAfterRun` chiude le connessioni Oracle inattive dopo l’ultimo run/coverage/export/discovery; disabilitalo per mantenere il pool caldo.
- 🪶 **Attivazione leggera** — l’estensione si attiva solo per workspace PL/SQL; la validazione del setup è lazy, memoizzata e non apre mai Oracle durante l’attivazione.
- 🔎 **Trace e prestazioni** — `utplsql.trace` e `utplsql.perf.enabled`/`perf.reportFile` (opt-in) misurano discovery, tree build, run, polling e XML parsing; disattivati per default e mai credenziali nei log.
- 🔒 **Hardening di sicurezza delle connessioni** — le impostazioni di connessione sono `machine`-scoped, l’estensione è disabilitata negli spazi di lavoro non attendibili e la password del profilo è legata alla connessione.
- 🔧 **Diagnostica di setup** — validazione proattiva di connessione, grants e versione con quick-fix.

### Report

- 🧾 **Run with Reporter (Export)** — esegue la selezione con qualsiasi reporter del database e scrive l’output in Output o su file (`utplsql.reporter.*`), senza cambiare i risultati del Test Explorer.

### UX e diagnostica

- ✅ **Decorazioni inline** — icone ✓/✗/⚠ nell'editor dopo l'esecuzione, con tooltip di errore e righello di panoramica.
- 🔬 **Diff inline atteso × effettivo** — in caso di errori di asserzione, il Test Explorer mostra il **diff nativo** di VS Code con i valori *Expected*/*Actual* estratti dal messaggio del reporter.
- 📌 **Barra di stato** — indicatore con conteggio superati/falliti, durata e avanzamento in tempo reale; clicca sul **toggle della copertura** per cambiare la modalità di copertura della sessione (`utPLSQL: Toggle Coverage`).
- 🎯 **Vai all'errore** — navigazione diretta alla riga dell'asserzione fallita (tramite il nativo "Go to Error").
- 🧱 **Diagnostica di compilazione** — dopo ogni esecuzione, gli errori di compilazione PL/SQL (`ALL_ERRORS`) compaiono nel Problems Panel con source `utPLSQL Compilation` (impostazione `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Avanzamento e annullamento** — le esecuzioni lunghe mostrano una notifica di avanzamento con conteggio e pulsante *Cancel* (più `utplsql.timeoutMinutes` opzionale).
- 🌍 **i18n — 26 lingue** — `utplsql.language` segue VSCode (26 locale: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Installazione

L'estensione può essere installata in due modi:

1. **Dal Marketplace:** cerca **utPLSQL Test Runner** nel pannello delle estensioni di VSCode (`Ctrl+Shift+X`) e clicca **Install**.
2. **Manualmente (.vsix):** scarica il file `.vsix` della versione desiderata e installalo in VSCode:
   * **Tramite riga di comando:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Tramite interfaccia:** apri il pannello Estensioni (`Ctrl+Shift+X`), clicca i tre puntini `...` (in alto a destra) e seleziona **Install from VSIX...**.

## Requisiti

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** installato nel database Oracle.
- **VSCode 1.125+** (Node 24).

L'estensione si connette direttamente al database Oracle tramite `node-oracledb` (driver thin, senza Instant Client). Il VSIX include già il pacchetto `oracledb`.

**Compatibilità Oracle / utPLSQL:**

| Oracle | utPLSQL | Note |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Consigliato; charset `AL32UTF8`. |
| 12.2 | solo v3.1.x | Il v3.2.x non compila (`PLS-00222`). Il charset `WE8DEC` dell'immagine perde i caratteri non rappresentabili (es. `€`); il driver thin ignora `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |

## Connessione

L'estensione necessita di una stringa di connessione Oracle per eseguire i test. La risoluzione segue questo ordine:

1. **Profilo di connessione attivo** — `utplsql.activeProfile` che punta a un profilo in `utplsql.profiles` (ha priorità su tutto il resto).
2. **Impostazione `utplsql.connection`** — letta dal `settings.json` del progetto/utente.
3. **Variabile d'ambiente `UTPLSQL_CONN`** — impostata prima di aprire VSCode.
4. **Cache di sessione** — se l'utente ha già digitato la connessione tramite prompt.
5. **Prompt all'utente** — chiede e la mantiene solo nella sessione corrente.

I profili di connessione (`utplsql.profiles`) possono anche sovrascrivere `sourcePath`, `coverageOwner`, ecc. per ambiente — vedi `utplsql.activeProfile` nella tabella di configurazione.

⚠️ **Raccomandazione di sicurezza:** la stringa di connessione contiene una password. **NON** usare
l'impostazione `utplsql.connection` in ambienti condivisi (il settings.json può essere versionato o visibile
ad altri). Invece, **usa la variabile d'ambiente `UTPLSQL_CONN`**:

```powershell
# PowerShell
$env:UTPLSQL_CONN = "user/password@//host:1521/service"
code .
```

```bash
# Bash
export UTPLSQL_CONN="user/password@//host:1521/service"
code .
```

Se né l'impostazione né la variabile d'ambiente sono definite, l'estensione chiede la connessione e
la mantiene solo in memoria durante la sessione — usa il comando
**utPLSQL: Clear session connection** (palette comandi) per cancellarla.

**Formati accettati:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **Alias TNS**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Impostazioni rafforzate:** le impostazioni di connessione sono **`machine`-scoped**; l’estensione è **disabilitata negli spazi di lavoro non attendibili**; e la password del profilo è **legata alla sua connessione**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Come funziona

L'estensione si connette direttamente al database Oracle tramite `node-oracledb`, trasmette i risultati in tempo reale e li traduce nelle API native di VSCode.

Nessun file temporaneo, nessuna attesa per il batch. I risultati appaiono nel
Test Explorer **appena ogni test termina**.

## Configurazione

| Impostazione | Default | Descrizione |
|---|---|---|
| `utplsql.connection` | `""` | Connessione Oracle. **Lascia vuota** e usa la variabile d'ambiente `UTPLSQL_CONN` per evitare di memorizzare la password. Se entrambe sono vuote, l'estensione chiede (la mantiene solo nella sessione). |
| `utplsql.sourcePath` | `install` | Cartella del codice di produzione (per mappare la copertura ai file). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Glob per scoprire le spec con `%suite`/`%test`. Se i tuoi test sono in `.sql`, usa `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Language ID trattati come PL/SQL in discovery, CodeLens e decorazioni. Le estensioni vengono risolte dalle estensioni installate e da `files.associations`; usa `["plsql"]` per evitare di scansionare i `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Tentativi aggiuntivi per errori transitori di discovery (rete/timeout). 0 disabilita; gli errori di autenticazione/permesso non vengono mai ripetuti. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL in secondi della cache in memoria dei metadati Oracle (`get_suites_info`, reporter e prefisso dello schema utPLSQL). 0 disabilita la cache. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Prefisso del nome del package di test generato. |
| `utplsql.generate.testPackageSuffix` | `""` | Suffisso del nome del package di test generato. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` generati per routine del package di produzione. |
| `utplsql.generate.generateComments` | `true` | Aggiunge `-- TODO` a ogni `%test` generato. |
| `utplsql.showTestDuration` | `false` | Aggiunge la durata dell’ultima esecuzione alle etichette dei test (es. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Proprietario dello schema degli oggetti coperti. Vuoto = usa l'utente della connessione (maiuscolo). |
| `utplsql.coverage.schemes` | `[]` | Schemi coperti (`a_coverage_schemes`). Vuoto = utente della connessione (o `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Oggetti da includere nella copertura, come `OWNER.NAME` (es. `["APP.MIO_PKG"]`). Utile per oggetti raggiunti solo dinamicamente. |
| `utplsql.coverage.excludeObjects` | `[]` | Oggetti da escludere dalla copertura, come `OWNER.NAME` (es. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex di schemi da includere nella copertura (es. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex di oggetti da includere nella copertura. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex di schemi da escludere dalla copertura. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex di oggetti da escludere dalla copertura (es. `^UT_` per il framework utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Scrive il report HTML di copertura in `test-results/coverage.html` e offre **Apri nel browser** / **Salva su file…** dopo l’esecuzione (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Timeout in minuti per l'esecuzione dei test. |
| `utplsql.dbmsOutput` | `false` | Abilita `DBMS_OUTPUT` nella sessione di test. Utile per il debug. |
| `utplsql.additionalReporters` | `[]` | Reporter aggiuntivi da includere in ogni esecuzione (es. `["ut_coverage_html_reporter"]`). I default (documentation, junit) sono sempre inclusi e non devono essere elencati. |
| `utplsql.reporter.clientCharacterSet` | `""` | Charset del client (`a_client_character_set`) per **Run with Reporter (Export)**. Vuoto = default del reporter. |
| `utplsql.reporter.colorConsole` | `false` | Abilita il colore ANSI (`a_color_console`) per i reporter console testuali nell’export. |
| `utplsql.tags` | `""` | Espressione di tag utPLSQL per filtrare quali test eseguire (es. `fast & !integration`). Vuoto esegue tutti. |
| `utplsql.run.randomOrder` | `false` | Esegue i test in ordine casuale per rivelare dipendenze d'ordine tra loro. |
| `utplsql.run.randomOrderSeed` | `0` | Seed dell'ordine casuale. `0` = scelta dal database (non riproducibile); > 0 riproduce lo stesso ordine. |
| `utplsql.codeLens.enabled` | `true` | Mostra i pulsanti CodeLens Run/Run with Coverage sopra `%suite` e `%test`. |
| `utplsql.statusBar.enabled` | `true` | Mostra l'indicatore dello stato dei test nella barra di stato. |
| `utplsql.decorations.enabled` | `true` | Mostra le decorazioni superato/fallito sulle righe `%suite` e `%test` dopo l'esecuzione. |
| `utplsql.oraclePoolMin` | `2` | Connessioni minime mantenute nel pool del runner Oracle (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Connessioni massime nel pool del runner Oracle (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Incremento quando si espande il pool del runner Oracle (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Secondi tra i controlli di salute delle connessioni idle del pool (node-oracledb). `0` = ping a ogni checkout. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Modalità del driver: `thin` (JavaScript puro, senza client nativo) o `thick` (usa l'Oracle Instant Client). Usa `thick` solo per database che richiedono NNE (Native Network Encryption); richiede `utplsql.oracleClientLibDir` e il ricaricamento della finestra. |
| `utplsql.oracleClientLibDir` | `""` | Directory dell'Oracle Instant Client. Obbligatoria quando `utplsql.oracleClientMode` è `thick` (es. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Il debug non si ferma al breakpoint | Package compilato senza info di debug, o grant di debug mancanti | Compila con `PLSQL_OPTIMIZE_LEVEL <= 1` (o `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) e concedi `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. I breakpoint in `test_*.pkb` potrebbero non scattare (utPLSQL esegue i test via SQL dinamico); impostali nel codice sotto test. |
| `utplsql.oracleClientConfigDir` | `""` | Directory di configurazione Oracle (TNS_ADMIN) con `sqlnet.ora`/`tnsnames.ora`. Opzionale; usata solo dal driver thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Directory con `tnsnames.ora` per risolvere gli **alias TNS nel driver thin**. Ordine: questa impostazione → valore user/machine di `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Organizzazione dell'albero: `file` (per percorso), `schema` (Schema > Package > Suite > Test) o `tag` (Tag > Suite > Test). In modalità `schema`, le suite vengono scoperte anche dal database (`ut_runner.get_suites_info`, con fallback a `ALL_OBJECTS`/`ALL_SOURCE`) quando i file `.pks` non sono nel workspace — URI virtuale `utplsql-db:/` (esecuzione e vai all'errore funzionano; niente CodeLens/decorazioni). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Pattern Glob per estrarre lo schema dal percorso. Usa `{schema}` come segnaposto. In modalità `schema`, le directory sotto la base del pattern (es. `db/*`) definiscono gli schemi interrogati nel database. |
| `utplsql.discovery.source` | `auto` | Sorgente dell'albero in modalità `schema`: `auto` usa l'API del database (`ut_runner.get_suites_info`) e ripiega su `ALL_SOURCE`/file se non disponibile; `database` richiede l'API; `file` disattiva la scoperta via database. |
| `utplsql.refreshDebounceMs` | `300` | Debounce (ms) per raggruppare gli eventi del watcher dei file `.pks`/`.pkb` prima di aggiornare il Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Mostra gli errori di compilazione PL/SQL dal database (`ALL_ERRORS`) come sottolineature nell'editor e nel Problems Panel (origine "utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Mostra i diagnostici di configurazione (connessione, grants, versione) e **l'integrità dell'installazione di utPLSQL** (oggetti non validi nello schema UT3, con quick-fix "Recompile UT3") con azioni di quick-fix. |
| `utplsql.showTagsInTree` | `false` | Aggiunge i `%tags` di ogni suite/test come suffisso `[tag1, tag2]` sull’etichetta del Test Explorer. |
| `utplsql.autoRun` | `off` | Esecuzione automatica al salvataggio (modalità watch): `off` o `onSave` (riesegue le suite del `.pks` salvato). |
| `utplsql.autoRunDelayMs` | `500` | Ritardo (ms) per file nell’esecuzione automatica; salvataggi rapidi dello stesso file attivano una sola esecuzione. |
| `utplsql.autoRunQueue` | `skip` | Cosa fare quando l’esecuzione automatica scatta durante un’esecuzione: `skip` la ignora, `replace` la riprogramma. |
| `utplsql.profiles` | `[]` | Profili di connessione Oracle salvati (nome, connessione e override di `sourcePath`/`coverageOwner`/ecc.) per passare da un ambiente all'altro. **Le password sono conservate nel portachiavi del SO (VS Code SecretStorage), non nelle impostazioni** — il campo `connection` memorizza solo `user@//host:port/service`. I profili legacy con password inline vengono migrati automaticamente al primo utilizzo. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID del profilo attivo (`utplsql.profiles`). Quando impostato, sovrascrive `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Tiene traccia delle viste eseguite tramite `V$SQL` (copertura booleana). Richiede `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Abilita il debug dei test PL/SQL (`DBMS_DEBUG`). Richiede `node-oracledb` + grants. Compila il package di destinazione con info di debug (`PLSQL_OPTIMIZE_LEVEL <= 1`) e concedi `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Si ferma sulle eccezioni PL/SQL durante il debug. |
| `utplsql.debugger.timeoutSeconds` | `300` | Timeout (s) della sessione di debug. |
| `utplsql.debugger.compileOnDebug` | `false` | Compila l’oggetto con le informazioni di debug (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) prima di avviare la sessione di debug. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Lingua dei messaggi di runtime. `auto` segue VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; altrimenti en). Copre le **26 locale**. |

Esempio (`settings.json` del progetto):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection resta vuota -> usa la variabile d'ambiente UTPLSQL_CONN
}
```

E, prima di aprire VSCode (o nel profilo PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Per i contributori

Crea un file `.env` nella root del progetto (gitignored) con le variabili
d'ambiente usate dai test di integrazione:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Utilizzo

1. Apri il progetto PL/SQL (con i package di codice e test).
2. Compila codice e test nel database (estensione Oracle / SQLcl).
3. Apri la vista **Testing** → le suite appaiono.
4. Esegui:
   - Tramite **CodeLens** — pulsanti ▶ Run/Run with Coverage sopra ogni `%suite` e `%test` nell'editor.
   - Tramite il **margine** accanto a ogni test/suite, oppure
   - Tramite le **scorciatoie da tastiera** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File, ecc.), oppure
   - Il pulsante **Run Tests** della vista Test Explorer, oppure
   - **Clic destro** su una cartella/file → *utPLSQL: Run tests…* (con o senza copertura).
5. Dopo l'esecuzione, vedi:
   - **Decorazioni inline** (✓/✗/⚠) nell'editor accanto alle annotazioni di test.
   - **Barra di stato** con conteggio superati/falliti e durata totale.
   - **Test Explorer** con risultati dettagliati.
6. Per la copertura, usa il profilo **Run with Coverage** (o la voce di menu "with coverage").
7. Per ripetere rapidamente le esecuzioni:
   - `Ctrl+Shift+U L` — **Rerun Last** (ripete l'ultima esecuzione, con o senza copertura).
   - `Ctrl+Shift+U U` — **Run at Cursor** (esegue il `%test`/`%suite` sotto il cursore).
   - `Ctrl+Shift+U X` — **Run Failed Only** (esegue solo i test falliti).
8. Per i diagnostici, usa `utPLSQL: Show information` nella palette — mostra le versioni API/DB con opzione di copia.
9. **utPLSQL: Select additional reporter...** — QuickPick con i reporter disponibili nel database.
10. **utPLSQL: Cancel run** — ferma l'esecuzione in corso (`Escape` durante l'esecuzione).
11. **utPLSQL: Refresh tests** — forza la riscoperta dei `.pks`.

> 💡 **Quando scrivi i test:** il parser è guidato dai token — basta avere `%suite`
> e la dichiarazione `create package` nel file, e ogni `%test` seguito dalla sua
> `PROCEDURE`. Non c'è alcun requisito di righe vuote.

### Annotazioni supportate (v0.10.0+)

Oltre a `%suite` e `%test`, la scoperta comprende:

| Annotazione | Effetto sul Test Explorer |
|---|---|
| `-- %disabled` | Suite o test **non appare** nell'albero (saltato nella scoperta) |
| `-- %throws(-20001)` | Segna che il test si aspetta l'eccezione 20001 (metadati `expectedError`) |
| `-- %tags(fast, critical)` | Tag del test; filtra l'esecuzione con l'impostazione `utplsql.tags` (es. `fast & !integration`) |
| `-- %displayname(Name)` | Nome personalizzato mostrato al posto della descrizione del `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Segna la suite con hook di ciclo di vita (metadati) |

Le annotazioni sono case-insensitive. Nell'intestazione della suite (tra `%suite` e il
primo `%test`) si applicano alla suite; dopo `%test`, si applicano al test.

## Comandi

Tutti i comandi dell'estensione (palette `Ctrl+Shift+P`, prefisso `utPLSQL:`):

| Comando | Descrizione | Scorciatoia UI |
|---|---|---|
| `utPLSQL: Run all tests` | Esegue tutte le suite nel workspace | Pulsante ▶ nella vista Testing |
| `utPLSQL: Run tests in this file` | Esegue le suite del `.pks`/`.pkb` attivo | Clic destro → file |
| `utPLSQL: Run tests in this file with coverage` | Come sopra, con profilo di copertura | Clic destro → file |
| `utPLSQL: Run tests in this folder` | Esegue le suite della cartella selezionata | Clic destro → cartella |
| `utPLSQL: Run tests in this folder with coverage` | Come sopra, con profilo di copertura | Clic destro → cartella |
| `utPLSQL: Refresh tests` | Forza la riscoperta dei `.pks` | — |
| `utPLSQL: Cancel run` | Ferma l'esecuzione in corso | — |
| `utPLSQL: Show utPLSQL info` | Versioni API/DB con opzione di copia | — |
| `utPLSQL: Select additional reporter...` | QuickPick con i reporter del database | — |
| `utPLSQL: Clear session connection` | Rimuove la connessione dalla cache di sessione | — |
| `utPLSQL: Rerun Last` | Ripete l'ultima esecuzione | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Esegue il test sotto il cursore | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Rieesegue solo i test falliti | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Esegue la validazione completa del setup (connessione, installazione UT3) e mostra i risultati | — |
| `utPLSQL: Configure connection` | Apre le impostazioni su `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Copia gli SQL dei grants negli appunti | — |
| `utPLSQL: Show Test Explorer` | Dà il focus alla vista Testing | — |
| `utPLSQL: Switch connection profile...` | Cambia il profilo di connessione attivo (QuickPick) | Clic sulla barra di stato (con profilo attivo) |
| `utPLSQL: New connection profile...` | Procedura guidata per creare e attivare un profilo | — |
| `utPLSQL: Manage connection profiles` | Apre le impostazioni su `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Importa le connessioni da SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Avvia una sessione di debug del test nel file attivo | — |
| `utPLSQL: Debug del test al cursore` | Avvia una sessione di debug del `%test`/`%suite` sotto il cursore | — |
| `utPLSQL: Debug dei test falliti` | Avvia una sessione di debug dei test falliti nell’ultima esecuzione (QuickPick se più di uno) | — |
| `utPLSQL: Debug dell’ultima esecuzione` | Avvia una sessione di debug dell’ultima esecuzione | — |
| `utPLSQL: Compila per il debug` | Compila l’oggetto del file/cartella selezionato con le informazioni di debug | — |
| `utPLSQL: Ricostruisci cache delle annotazioni` | Ricostruisce la cache delle annotazioni utPLSQL nel database e aggiorna l'albero | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Imposta password del wallet` | Imposta/cancella la password del wallet del profilo attivo (SecretStorage) | — |
| `utPLSQL: Esegui con reporter (export)` | Esegue la selezione con un reporter scelto e scrive l'output in Output/file (non cambia i risultati) | Test Explorer → menu do item |
| `utPLSQL: Genera suite di test…` | genera `ut_<package>.pks` con un `%test` per routine da un `.pks`/`.pkb` o da un oggetto del database, con le opzioni `utplsql.generate.*` | — |
| `utPLSQL: Esegui test correlati` | su un `.pks`/`.pkb`/`.sql` di produzione, esegue le suite secondo la convenzione `ut_<oggetto>` | — |
| `utPLSQL: Attiva/disattiva copertura` | Attiva/disattiva la modalità copertura della sessione (clic sulla barra di stato). | — |
| `utPLSQL: Esegui test per tag...` | Esegue le suite/i test corrispondenti ai tag selezionati (`!tag` esclude). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) **non** è un comando della palette — è
> un quick-fix interno del diagnostico "utPLSQL Setup" (oggetti non validi nello
> schema utPLSQL).

## Scorciatoie da tastiera

Tutte le scorciatoie usano il prefisso `Ctrl+Shift+U` (`Cmd+Shift+U` su Mac):

| Scorciatoia | Comando |
|---|---|
| `Ctrl+Shift+U R` | Esegui tutti i test |
| `Ctrl+Shift+U T` | Esegui i test nel file |
| `Ctrl+Shift+U Shift+T` | Esegui i test nel file con copertura |
| `Ctrl+Shift+U F` | Aggiorna i test |
| `Ctrl+Shift+U I` | Mostra informazioni utPLSQL |
| `Ctrl+Shift+U C` | Cancella la connessione di sessione |
| `Ctrl+Shift+U L` | Rieesegui l'ultimo |
| `Ctrl+Shift+U U` | Esegui al cursore |
| `Ctrl+Shift+U X` | Esegui solo i falliti |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Esegui test correlati |
| `Ctrl+Shift+U D` | Debug del test al cursore |
| `Ctrl+Shift+U Shift+D` | Debug dei test falliti |
| `Escape` | Annulla l'esecuzione |

## Copertura

- Le righe **eseguite** diventano verdi nel margine; le righe **non eseguite** diventano rosse.
- La scheda **Test Coverage** mostra la **percentuale per file/cartella**.



La copertura viene reportata tramite `ut_coverage_cobertura_reporter` e mappata ai file
sorgente automaticamente usando l'impostazione `utplsql.sourcePath` e lo schema
`utplsql.coverageOwner`. L'estensione risolve gli oggetti `package`, `package body`, `function`,
`procedure`, `type body`, `trigger` e `view`, provando `.sql`, `.pks`, `.pkb`, `.prc`, `.fnc`,
`.trg`, `.tpb`, `.bdy` e `.typ` nelle cartelle sorgente.

## Reporter

L'estensione include sempre **due** reporter di default:
`ut_documentation_reporter` (stdout) e
`ut_junit_reporter` (risultati → Test Explorer). Il
`ut_coverage_cobertura_reporter` viene aggiunto **solo quando si esegue con copertura**.

**Validazione dinamica** — prima di eseguire con copertura, l'estensione interroga
il database tramite `TABLE(ut_runner.get_reporters_list())` per verificare che `UT_COVERAGE_COBERTURA_REPORTER`
esista. Se non esiste (es. utPLSQL
obsoleto), la copertura viene saltata con un avviso nell'output. L'esecuzione dei test
non viene mai bloccata.

**Reporter fissi aggiuntivi** — impostazione `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
I reporter di default vengono automaticamente deduplicati, anche se
elencati qui.

**Reporter volatile di sessione** — il comando **Seleziona reporter aggiuntivo...** apre un QuickPick con l'elenco dal database; il reporter scelto resta in sessione e viene **applicato all'esecuzione successiva**.

## Requisiti del database

**Copertura** (sempre) — abilita il profiler:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Senza questo, i test vengono eseguiti ma la copertura esce **vuota**.

**Scoperta dei test in ALTRI schemi** (installazione utPLSQL **condivisa**, es. owner `UT3`):
affinché il framework possa vedere e analizzare i test degli schemi applicativi, l'owner di utPLSQL deve
**leggere il dizionario** di quegli schemi:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` da solo NON basta** — servono i grants **diretti** su quelle viste
  (a causa di `dbms_assert.sql_object_name` nel contesto definer).
- Deve essere installato anche il **DDL trigger** di utPLSQL (mantiene aggiornata la cache delle annotazioni).
- Verifica (come owner): `SELECT ut_metadata.get_source_view_name FROM dual;` dovrebbe restituire `dba_source`.

> Nelle installazioni **per schema** (utPLSQL nello stesso schema dei test), questi grants cross-schema **non**
> sono necessari — il framework legge il proprio sorgente.

## Limitazioni note

- La mappatura risultato→test è fatta per nome package + nome/descrizione test;
  descrizioni identiche in package diversi possono creare ambiguità (l'indice è
  limitato per package per minimizzare questo).
- La scoperta legge i `.pks` (spec); mantieni le annotazioni `%suite`/`%test` nella spec.

## Risoluzione dei problemi

| Sintomo | Causa probabile | Soluzione |
|---|---|---|
| Le suite non appaiono | Problema di connessione | Esegui `utPLSQL: Validate setup` per i diagnostici |
| Copertura vuota | Manca `GRANT EXECUTE ON DBMS_PROFILER` | Esegui i grants in [Requisiti del database](#requisiti-del-database) o usa `utPLSQL: Copy coverage grants to clipboard` |
| Copertura vuota | Oracle 12.2+ richiede grants aggiuntivi | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Errore di compilazione senza indicazione | Codice con errore di sintassi PL/SQL | Mantieni `utplsql.compilationDiagnostics.enabled` attivo (predefinito); gli errori di `ALL_ERRORS` compaiono nel Problems Panel dopo un'esecuzione |
| Errore di connessione | Stringa malformata o DB non raggiungibile | Usa `utPLSQL: Validate setup` |
| Timeout durante l'esecuzione | I test impiegano più di `timeoutMinutes` | Aumenta `utplsql.timeoutMinutes` |
| `%suite` non riconosciuto | Manca `%suite`/`create package` nel file, o `%test` senza `PROCEDURE` | Controlla la spec; esegui `utPLSQL: Refresh tests` |
| CodeLens non appare | `editor.codeLens` disabilitato o conflitto | Abilita `"editor.codeLens": true`; controlla `utplsql.codeLens.enabled` |
| Le scorciatoie non funzionano | Conflitto con un'altra estensione o scorciatoia VSCode | Vai a File → Preferenze → Scorciatoie da tastiera e cerca `utplsql` per ridefinire |
| Serve la diagnostica | Non è chiaro cosa stia facendo internamente l'estensione | Imposta `UTPLSQL_DEBUG=1` prima di avviare VSCode per log diagnostici opt-in (contesto di errori di connessione/discovery/copertura) nella console dell'Extension Host |

## Nota legale

Questo è un progetto comunitario indipendente. Non è affiliato, approvato o sponsorizzato dal team del framework utPLSQL né da Oracle Corporation. utPLSQL e Oracle sono marchi dei rispettivi proprietari.

## Sostieni il progetto

Se questa estensione ti è utile, puoi sostenerne la manutenzione con un caffè — del tutto facoltativo. ☕

[☕ Offrimi un caffè](https://buymeacoffee.com/gilclebera)

## Licenza

MIT © Gil Cleber Barboza

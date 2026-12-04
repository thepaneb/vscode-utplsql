---
tipo: readme
status: ativo
locale: ro
titulo: "README (ro)"
publicar: README.ro.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · **Română** · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Rulează și depanează teste **utPLSQL** (Oracle PL/SQL) direct în VS Code — **Test Explorer** nativ, acoperire vizuală, depanator PL/SQL și execuție **directă Oracle** via `node-oracledb`. Disponibil în **26 de limbi**; necesită **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer și execuție

- 🧪 **Test Explorer nativ** — suitele și testele apar în vizualizarea de testare; rulează după test, suită, fișier sau folder.
- 🔍 **CodeLens** — butoanele Run/Run with Coverage deasupra `%suite` și `%test` în editor, fără să părăsești codul.
- 🧬 **Identitate PL/SQL** — descoperirea, CodeLens și decorările respectă `utplsql.discovery.languageIds` (implicit `plsql`, `sql`, `oracle-sql`) și `files.associations`; funcționează și `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` și extensiile personalizate.
- ✂️ **Snippeturi** — snippeturi `ut-` pentru annotations utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) și principalii matchers `ut.expect`, disponibile în `sql` și `plsql`.
- ⌨️ **Scurtături de tastatură** — prefixul `Ctrl+Shift+U` + tastă pentru comenzile principale (R = Rulează tot, T = Rulează fișierul, L = Re-rulează ultimul etc.).
- 🖱️ **Meniu contextual** — clic dreapta pe un **folder** sau pe un fișier **`.pks`/`.pkb`** (în Explorer sau în editor) pentru a rula testele.
- 🔁 **Re-rulare inteligentă** — Re-rulează ultimul, Rulează la cursor, Rulează doar eșuatele cu o singură scurtătură.
- 🧩 **Arbore conștient de schemă** — organizează testele după Schema > Package > Suite > Test în Test Explorer.
- 🏷️ **Tag-uri și ordine aleatorie** — filtrează testele cu `utplsql.tags` (ex. `fast & !integration`) sau cu comanda `utPLSQL: Run Tests by Tag...` (QuickPick cu selecție multiplă; `!tag` exclude), și rulează în ordine aleatorie cu seed reproductibil (`utplsql.run.randomOrder`).
- 🧭 **Arbore după tag** — organizează Test Explorer ca **Tag > Suite > Test** cu `utplsql.organization = tag` (o suită cu mai multe tag-uri apare sub fiecare tag) și afișează `[tag1, tag2]` pe etichete cu `utplsql.showTagsInTree`.
- 🏗️ **Schelet de suită de teste** — generează `ut_<pachet>.pks` cu un `%test` per rutină dintr-un `.pks`/`.pkb` sau obiect de bază de date, cu opțiunile `utplsql.generate.*`.
- ⏱️ **Durată și persistență** — rezultatul ultimei rulări (stare, mesaj și durata fiecărui test) supraviețuiește reîncărcării spațiului de lucru; opțional afișează `(1.2s)` pe etichetele testelor (`utplsql.showTestDuration`).
- 🔗 **Teste asociate** — într-un `.pks`/`.pkb`/`.sql` de producție, rulează suitele după convenția `ut_<obiect>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Rulare automată la salvare** — re-rulează suitele fișierului `.pks` salvat cu `utplsql.autoRun = onSave`, cu un debounce per fișier (`utplsql.autoRunDelayMs`) și o politică de coadă când o rulare este deja în curs (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **Descoperire DB-first** — construiește arborele din `ut_runner.get_suites_info` și reconstruiește cache-ul de adnotări din paletă.
- 🌳 **Arbore de teste lazy** — în modul `schema`, pachetele/suitele/testele sunt rezolvate la cerere la expandare, așa că schemele mari se deschid instant.
- 📁 **Spațiu de lucru multi-root** — fiecare folder al spațiului de lucru are propriile suite, cu descoperire, execuție și acoperire independente.
- 🚀 **Oracle direct (via node-oracledb)** — streaming în timp real, fără a aștepta terminarea lotului.
- 📜 **Scripturi SQL** — rulează scriptul curent, un fișier din Explorer sau un întreg folder pe profilul de conexiune activ (cu respectarea charset, cu `DBMS_OUTPUT` și `stopOnError`).

### Acoperire

- 📊 **Acoperire vizuală** — jgheab (gutter) colorat pe fiecare linie (acoperită/neacoperită) și procent pe fișier în fila **Coverage**.
- 📈 **Acoperire pe instrucțiuni și vizualizări** — fila Coverage arată `% din instrucțiuni` (PROCEDURE/FUNCTION) per fișier și urmărește vizualizările executate prin `V$SQL`.
- 🎯 **Domeniu de acoperire** — include/exclude obiecte și regex de schemă/obiect (`utplsql.coverage.*`) pentru a elimina zgomotul framework-ului și a adăuga obiecte atinse dinamic.
- 🗂️ **Sursă virtuală din baza de date** — fără fișier local, *jump to failure* și acoperirea deschid un document doar-citire rezolvat din `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **Raport HTML de acoperire** — cu `utplsql.coverage.htmlReport`, rularea scrie `test-results/coverage.html` și oferă **Deschide în browser** / **Salvează în fișier…** fără a bloca Test Explorer.

### Depanator

- 🐛 **Debug PL/SQL** — breakpoint-uri și depanare pas cu pas a testelor utPLSQL prin `DBMS_DEBUG` (Debug Adapter nativ); depanează **la cursor**, testele **eșuate** sau **ultima rulare** din paletă (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Conexiuni și securitate

- 🔌 **Profiluri de conexiune** — salvează și comută între mai multe medii (DEV/TEST/PROD) cu setări per profil, prin bara de stare sau paleta de comenzi.
- 🔐 **TNS în thin + wallet** — `utplsql.connections.tnsAdminPath` rezolvă aliasuri `tnsnames.ora` în driverul thin (fallback la SQL Developer/`TNS_ADMIN`); `walletLocation` din profil și `utPLSQL: Set wallet password` păstrează parola wallet-ului în SecretStorage; Secretul wallet-ului este legat de `connection`-ul profilului; schimbarea acesteia elimină parola salvată (secretele vechi sunt migrate la prima citire).
- ⚡ **Reindexare incrementală** — în modul file watcher-ul face debounce per URI și reindexează doar suite-ul modificat; tag/schema și rafalelor revin la full refresh (PRD-103).
- 🧹 **Curățarea pool-ului inactiv** — `utplsql.oraclePoolCloseAfterRun` închide conexiunile Oracle inactive după ultimul run/coverage/export/discovery; dezactivați pentru a menține pool-ul cald.
- 🪶 **Activare ușoară** — extensia se activează doar pentru workspace-uri PL/SQL; validarea setup este lazy, memoizată și nu deschide niciodată Oracle la activare.
- 🔎 **Trace și performanță** — `utplsql.trace` și `utplsql.perf.enabled`/`perf.reportFile` (opt-in) măsoară discovery, tree build, run, polling și XML parsing; oprite implicit și nu loghează niciodată credențiale.
- 🔒 **Hardening de securitate al conexiunilor** — setările de conexiune sunt `machine`-scoped, extensia este dezactivată în workspace-uri neîncrezute și parola profilului este legată de conexiune.
- 🔧 **Diagnosticare de configurare** — validare proactivă a conexiunii, granturilor și versiunii, cu acțiuni quick-fix.

### Rapoarte

- 🧾 **Run with Reporter (Export)** — rulează selecția cu orice reporter al bazei și scrie ieșirea în Output sau într-un fișier (`utplsql.reporter.*`), fără a schimba rezultatele din Test Explorer.

### UX și diagnosticare

- ✅ **Decorări inline** — pictograme ✓/✗/⚠ în editor după execuție, cu tooltip pentru eșec și riglă de prezentare generală.
- 🔬 **Diff inline așteptat × real** — la eșecuri de aserțiune, Test Explorer afișează **diff-ul nativ** al VS Code cu valorile *Expected*/*Actual* extrase din mesajul reporterului.
- 📌 **Bară de stare** — indicator cu numărul de reușite/eșecuri, durată și progres în timp real; apasă pe **comutatorul de acoperire** pentru a schimba modul de acoperire al sesiunii (`utPLSQL: Toggle Coverage`).
- 🎯 **Salt la eșec** — navigare directă la linia aserțiunii care a eșuat (prin „Go to Error" nativ).
- 🧱 **Diagnostice de compilare** — după fiecare rulare, erorile de compilare PL/SQL (`ALL_ERRORS`) apar în Problems Panel sub sursa `utPLSQL Compilation` (setarea `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Progres și anulare** — rulările lungi afișează o notificare de progres cu contor și buton *Cancel* (plus `utplsql.timeoutMinutes` opțional).
- 🌍 **i18n — 26 de limbi** — `utplsql.language` urmărește VSCode (26 de localizări: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Instalare

Extensia poate fi instalată în două moduri:

1. **Din Marketplace:** caută **utPLSQL Test Runner** în panoul de extensii VSCode (`Ctrl+Shift+X`) și apasă **Install**.
2. **Manual (.vsix):** descarcă fișierul `.vsix` al versiunii dorite și instalează-l în VSCode:
   * **Din linia de comandă:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Din interfață:** deschide panoul de extensii (`Ctrl+Shift+X`), apasă pe cele trei puncte `...` (colțul din dreapta sus) și selectează **Install from VSIX...**.

## Cerințe

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** instalat în baza de date Oracle.
- Nimic în afară de baza de date — VSIX-ul include deja driverul subțire `oracledb` (fără Instant Client).

**Compatibilitate Oracle / utPLSQL:**

| Oracle | utPLSQL | Observații |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Recomandat; charset `AL32UTF8`. |
| 12.2 | doar v3.1.x | v3.2.x nu se compilează (`PLS-00222`). `WE8DEC` al imaginii pierde caractere nereprezentabile (ex. `€`); driverul subțire ignoră `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |
- **VSCode 1.125+** (Node 24).

Extensia este doar „clientul grafic" — ceea ce rulează testele este baza de date direct prin node-oracledb.

## Conexiune

Extensia are nevoie de un string de conexiune Oracle pentru a rula testele. Rezolvarea urmează această ordine:

1. **Profilul de conexiune activ** — `utplsql.activeProfile` care indică un profil din `utplsql.profiles` (suprascrie tot ce urmează mai jos).
2. **Setarea `utplsql.connection`** — citită din `settings.json` al proiectului/utilizatorului.
3. **Variabila de mediu `UTPLSQL_CONN`** — setată înainte de a deschide VSCode.
4. **Cache de sesiune** — dacă utilizatorul a introdus deja conexiunea prin prompt.
5. **Întrebare către utilizator** — întreabă și o păstrează doar în sesiunea curentă.

Profilurile de conexiune (`utplsql.profiles`) pot suprascrie, de asemenea, `sourcePath`, `coverageOwner` etc., per mediu — vezi `utplsql.activeProfile` în tabelul de configurare.

⚠️ **Recomandare de securitate:** stringul de conexiune conține o parolă. **NU** folosi
setarea `utplsql.connection` în medii partajate (settings.json poate fi versionat sau vizibil
pentru alții). În schimb, **folosește variabila de mediu `UTPLSQL_CONN`**:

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

Dacă nici setarea, nici variabila de mediu nu este definită, extensia întreabă pentru
conexiune și o păstrează doar în memorie pe durata sesiunii — folosește comanda
**utPLSQL: Clear session connection** (paleta de comenzi) pentru a o șterge.

**Formate acceptate:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **Alias TNS**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Setări întărite:** setările de conexiune sunt **`machine`-scoped**; extensia este **dezactivată în spații de lucru neîncrezătoare**; parola profilului este **legată de conexiunea sa**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Cum funcționează

Fără fișiere temporare, fără a aștepta lotul. Rezultatele apar în
Test Explorer **pe măsură ce fiecare test se termină**.

Extensia se conectează direct prin Oracle, citește rapoartele (JUnit + Coverage) și le transpune în API-urile native ale VSCode.

## Configurare

| Setare | Implicit | Descriere |
|---|---|---|
| `utplsql.connection` | `""` | Conexiunea Oracle. **Lasă gol** și folosește variabila de mediu `UTPLSQL_CONN` pentru a evita stocarea parolei. Dacă ambele sunt goale, extensia întreabă (o păstrează doar în sesiune). |
| `utplsql.sourcePath` | `install` | Folderul codului de producție (pentru maparea acoperirii pe fișiere). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Glob-uri pentru descoperirea spec-urilor cu `%suite`/`%test`. Dacă testele tale sunt în `.sql`, folosește `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | ID-uri de limbaj tratate ca PL/SQL la descoperire, CodeLens și decorări. Extensiile sunt rezolvate din extensiile instalate și `files.associations`; folosiți `["plsql"]` pentru a nu scana `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Încercări suplimentare pentru erori tranzitorii de descoperire (rețea/timeout). 0 dezactivează; erorile de autentificare/permisiune nu sunt niciodată reîncercate. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL în secunde pentru cache-ul în memorie al metadatelor Oracle (`get_suites_info`, reporteri și prefixul schemei utPLSQL). 0 dezactivează cache-ul. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Prefixul numelui pachetului de teste generat. |
| `utplsql.generate.testPackageSuffix` | `""` | Sufixul numelui pachetului de teste generat. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` generate pentru fiecare rutină a pachetului de producție. |
| `utplsql.generate.generateComments` | `true` | Adaugă `-- TODO` la fiecare `%test` generat. |
| `utplsql.showTestDuration` | `false` | Adaugă durata ultimei rulări la etichetele testelor (de ex. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Schema proprietară a obiectelor acoperite. Gol = folosește utilizatorul conexiunii (cu majuscule). |
| `utplsql.coverage.schemes` | `[]` | Scheme acoperite (`a_coverage_schemes`). Gol = utilizatorul conexiunii (sau `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Obiecte de inclus în acoperire, ca `OWNER.NAME` (ex.: `["APP.MY_PKG"]`). Util pentru obiecte atinse doar dinamic. |
| `utplsql.coverage.excludeObjects` | `[]` | Obiecte de exclus din acoperire, ca `OWNER.NAME` (ex.: `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex de scheme de inclus în acoperire (ex.: `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex de obiecte de inclus în acoperire. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex de scheme de exclus din acoperire. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex de obiecte de exclus din acoperire (ex.: `^UT_` pentru framework-ul utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Scrie raportul HTML de acoperire în `test-results/coverage.html` și oferă **Deschide în browser** / **Salvează în fișier…** după rulare (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Timeout în minute pentru executarea testelor. |
| `utplsql.dbmsOutput` | `false` | Activează `DBMS_OUTPUT` în sesiunea de test. Util pentru depanare. |
| `utplsql.additionalReporters` | `[]` | Reporteri suplimentari de inclus la fiecare rulare (ex.: `["ut_coverage_html_reporter"]`). Cei implicați (documentation, junit) sunt întotdeauna incluși și nu trebuie listați. |
| `utplsql.reporter.clientCharacterSet` | `""` | Set de caractere client (`a_client_character_set`) pentru **Run with Reporter (Export)**. Gol = implicitul reporterului. |
| `utplsql.reporter.colorConsole` | `false` | Activează culoarea ANSI (`a_color_console`) pentru reporterii textuali de consolă la export. |
| `utplsql.tags` | `""` | Expresie de tag-uri utPLSQL pentru a filtra ce teste rulează (ex.: `fast & !integration`). Gol rulează toate. |
| `utplsql.run.randomOrder` | `false` | Rulează testele în ordine aleatorie pentru a dezvălui dependențele de ordine dintre ele. |
| `utplsql.run.randomOrderSeed` | `0` | Seed-ul ordinii aleatorii. `0` = ales de bază de date (nereproductibil); > 0 reproduce aceeași ordine. |
| `utplsql.codeLens.enabled` | `true` | Afișează butoanele CodeLens Run/Run with Coverage deasupra `%suite` și `%test`. |
| `utplsql.statusBar.enabled` | `true` | Afișează indicatorul de stare al testelor în bara de stare. |
| `utplsql.decorations.enabled` | `true` | Afișează decorări reușit/eșuat pe liniile `%suite` și `%test` după execuție. |
| `utplsql.oraclePoolMin` | `2` | Conexiuni minime menținute în pool-ul runner-ului Oracle (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Conexiuni maxime în pool-ul runner-ului Oracle (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Increment la extinderea pool-ului runner-ului Oracle (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Secunde între verificările de sănătate ale conexiunilor idle din pool (node-oracledb). `0` = ping la fiecare checkout. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Modul driverului: `thin` (JavaScript pur, fără client nativ) sau `thick` (folosește Oracle Instant Client). Folosiți `thick` doar pentru bazele care necesită NNE (Native Network Encryption); necesită `utplsql.oracleClientLibDir` și reîncărcarea ferestrei. |
| `utplsql.oracleClientLibDir` | `""` | Directorul Oracle Instant Client. Obligatoriu când `utplsql.oracleClientMode` este `thick` (ex. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Debug nu se oprește la punctul de întrerupere | Pachet fără informații de depanare sau granturi de depanare lipsă | Compilați cu `PLSQL_OPTIMIZE_LEVEL <= 1` (sau `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) și acordați `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. Punctele de întrerupere din `test_*.pkb` pot să nu se declanșeze (utPLSQL rulează testele prin SQL dinamic); puneți-le în codul testat. |
| `utplsql.oracleClientConfigDir` | `""` | Directorul de configurare Oracle (TNS_ADMIN) cu `sqlnet.ora`/`tnsnames.ora`. Opțional; folosit doar de driverul thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Director cu `tnsnames.ora` pentru **alias-uri TNS în driverul thin**. Ordine: această setare → valoarea user/machine a `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Organizarea arborelui: `file` (după cale), `schema` (Schema > Package > Suite > Test) sau `tag` (Tag > Suite > Test). În modul `schema` suitele sunt descoperite și din baza de date (`ut_runner.get_suites_info`, cu revenire la `ALL_OBJECTS`/`ALL_SOURCE`) atunci când fișierele `.pks` nu sunt în workspace — cu URI virtual `utplsql-db:/` (executarea și saltul la eșec funcționează; fără CodeLens/decorări). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Model glob pentru extragerea schemei din cale. Folosește `{schema}` ca substituent. În modul `schema`, directoarele de sub baza modelului (ex.: `db/*`) definesc schemele interogate în baza de date. |
| `utplsql.discovery.source` | `auto` | Sursa arborelui în modul `schema`: `auto` folosește API-ul bazei (`ut_runner.get_suites_info`) și trece la `ALL_SOURCE`/fișiere când nu este disponibil; `database` impune API-ul; `file` dezactivează descoperirea prin bază. |
| `utplsql.refreshDebounceMs` | `300` | Debounce (ms) pentru a unifica evenimentele watcher-ului de fișiere `.pks`/`.pkb` înainte de a reîmprospăta Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Afișează erorile de compilare PL/SQL din baza de date (`ALL_ERRORS`) ca subliniere în editor și în Problems Panel (sursa „utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Afișează diagnostice de configurare (conexiune, granturi, versiune) și **integritatea instalării utPLSQL** (obiecte invalide în schema UT3, cu quick-fix „Recompile UT3") cu acțiuni quick-fix. |
| `utplsql.showTagsInTree` | `false` | Adaugă `%tags` fiecărei suite/test ca sufix `[tag1, tag2]` pe eticheta din Test Explorer. |
| `utplsql.autoRun` | `off` | Rulare automată la salvare (mod watch): `off` sau `onSave` (re-rulează suitele din `.pks` salvat). |
| `utplsql.autoRunDelayMs` | `500` | Întârziere (ms) per fișier la rularea automată; salvări rapide ale aceluiași fișier declanșează o singură rulare. |
| `utplsql.autoRunQueue` | `skip` | Ce se face când rularea automată se declanșează în timpul unei rulări: `skip` o ignoră, `replace` o reprogramează. |
| `utplsql.profiles` | `[]` | Profiluri de conexiune Oracle salvate (nume, conexiune și suprascrieri ale `sourcePath`/`coverageOwner`/etc.) pentru a comuta între medii. **Parolele sunt păstrate în keychain-ul sistemului de operare (VS Code SecretStorage), nu în setări** — câmpul `connection` stochează doar `user@//host:port/service`. Profilurile vechi cu parolă inline sunt migrate automat la prima utilizare. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID-ul profilului activ (`utplsql.profiles`). Când este setat, suprascrie `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Urmărește vizualizările executate prin `V$SQL` (acoperire booleană). Necesită `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Activează depanarea testelor PL/SQL (`DBMS_DEBUG`). Necesită `node-oracledb` + granturi. Compilați pachetul țintă cu informații de depanare (`PLSQL_OPTIMIZE_LEVEL <= 1`) și acordați `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Se oprește la excepțiile PL/SQL în timpul depanării. |
| `utplsql.debugger.timeoutSeconds` | `300` | Timeout (s) al sesiunii de depanare. |
| `utplsql.debugger.compileOnDebug` | `false` | Compilează obiectul cu informații de depanare (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) înainte de a începe sesiunea de depanare. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Limba mesajelor runtime. `auto` urmează VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; altfel en). Acoperă cele **26 de localizări**. |

Exemplu (`.vscode/settings.json` din proiect):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

Și, înainte de a deschide VSCode (sau în profilul PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Pentru contribuitori

Creează un fișier `.env` în rădăcina proiectului (ignorat de git) cu variabilele
de mediu folosite de testele de integrare:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Utilizare

1. Deschide proiectul PL/SQL (cu pachetele de cod și de test).
2. Compilează codul și testele în baza de date (extensia Oracle / SQLcl).
3. Deschide vizualizarea **Testing** → apar suitele.
4. Rulează:
   - Prin **CodeLens** — butoanele ▶ Run/Run with Coverage deasupra fiecărui `%suite` și `%test` din editor.
   - Prin **jgheabul (gutter)** de lângă fiecare test/suită, sau
   - Prin **scurtăturile de tastatură** (`Ctrl+Shift+U R` = Rulează tot, `Ctrl+Shift+U T` = Rulează fișierul etc.), sau
   - Butonul **Run Tests** din vizualizarea Test Explorer, sau
   - **Clic dreapta** pe un folder/fișier → *utPLSQL: Run tests…* (cu sau fără acoperire).
5. După execuție, vezi:
   - **Decorări inline** (✓/✗/⚠) în editor lângă adnotările de test.
   - **Bară de stare** cu numărul de reușite/eșecuri și durata totală.
   - **Test Explorer** cu rezultate detaliate.
6. Pentru acoperire, folosește profilul **Run with Coverage** (sau elementul de meniu „with coverage").
7. Pentru a repeta rapid execuțiile:
   - `Ctrl+Shift+U L` — **Rerun Last** (repetă ultima execuție, cu sau fără acoperire).
   - `Ctrl+Shift+U U` — **Run at Cursor** (rulează `%test`/`%suite` de sub cursor).
   - `Ctrl+Shift+U X` — **Run Failed Only** (rulează doar testele care au eșuat).
8. **Pentru Oracle direct (streaming):** nimic de instalat — VSIX-ul include deja driverul subțire `oracledb`.
9. Pentru diagnostice, folosește `utPLSQL: Show information` în paletă — afișează versiunile API/DB cu opțiune de copiere.
10. **utPLSQL: Select additional reporter...** — QuickPick cu reporterii disponibili în baza de date.
11. **utPLSQL: Cancel run** — oprește execuția în curs (`Escape` în timpul execuției).
12. **utPLSQL: Refresh tests** — forțează redescoperirea `.pks`.

> 💡 **Când scrii teste:** parser-ul este condus de tokeni — trebuie doar să ai `%suite`
> și declarația `create package` în fișier, și fiecare `%test` urmat de `PROCEDURE`-ul său.
> Nu există cerința unei linii goale.

### Adnotări suportate (v0.10.0+)

Pe lângă `%suite` și `%test`, descoperirea înțelege:

| Adnotare | Efect în Test Explorer |
|---|---|
| `-- %disabled` | Suita sau testul **nu apare** în arbore (omis la descoperire) |
| `-- %throws(-20001)` | Marchează că testul se așteaptă la excepția 20001 (metadata `expectedError`) |
| `-- %tags(fast, critical)` | Tag-uri de test; filtrează rularea cu setarea `utplsql.tags` (ex.: `fast & !integration`) |
| `-- %displayname(Name)` | Nume personalizat afișat în locul descrierii `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Marchează suita cu hook-uri de ciclu de viață (metadata) |

Adnotările nu țin cont de majuscule/minuscule. În antetul suitei (între `%suite` și
primul `%test`) se aplică suitei; după `%test`, se aplică testului.

## Comenzi

Toate comenzile extensiei (paletă `Ctrl+Shift+P`, prefix `utPLSQL:`):

| Comandă | Descriere | Scurtătură UI |
|---|---|---|
| `utPLSQL: Run all tests` | Rulează toate suitele din workspace | buton ▶ în vizualizarea Testing |
| `utPLSQL: Run tests in this file` | Rulează suitele `.pks`/`.pkb`-ului activ | Clic dreapta → fișier |
| `utPLSQL: Run tests in this file with coverage` | La fel, cu profil de acoperire | Clic dreapta → fișier |
| `utPLSQL: Run tests in this folder` | Rulează suitele folderului selectat | Clic dreapta → folder |
| `utPLSQL: Run tests in this folder with coverage` | La fel, cu profil de acoperire | Clic dreapta → folder |
| `utPLSQL: Refresh tests` | Forțează redescoperirea `.pks` | — |
| `utPLSQL: Cancel run` | Oprește execuția în curs | — |
| `utPLSQL: Show utPLSQL info` | Versiunile API/DB cu opțiune de copiere | — |
| `utPLSQL: Select additional reporter...` | QuickPick cu reporterii din baza de date | — |
| `utPLSQL: Clear session connection` | Elimină conexiunea din cache-ul de sesiune | — |
| `utPLSQL: Rerun Last` | Repetă ultima execuție | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Rulează testul de sub cursor | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Re-rulează doar testele eșuate | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Rulează validarea completă a configurării (conexiune, instalare UT3) și afișează rezultatele | — |
| `utPLSQL: Configure connection` | Deschide setările la `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Copiază SQL-ul granturilor în clipboard | — |
| `utPLSQL: Show Test Explorer` | Focalizează vizualizarea Testing | — |
| `utPLSQL: Switch connection profile...` | Comută profilul de conexiune activ (QuickPick) | Clic pe bara de stare (cu profil activ) |
| `utPLSQL: New connection profile...` | Asistent pentru crearea și activarea unui profil | — |
| `utPLSQL: Manage connection profiles` | Deschide setările la `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Importă conexiuni din SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Pornește o sesiune de depanare a testului din fișierul activ | — |
| `utPLSQL: Reconstruiește cache-ul de adnotări` | Reconstruiește cache-ul de adnotări utPLSQL în baza de date și reîmprospătează arborele | — |
| `utPLSQL: Depanează testul de la cursor` | Pornește o sesiune de depanare pentru `%test`/`%suite` de sub cursor | — |
| `utPLSQL: Depanează testele eșuate` | Pornește o sesiune de depanare pentru testele care au eșuat la ultima rulare (QuickPick dacă sunt mai multe) | — |
| `utPLSQL: Depanează ultima execuție` | Pornește o sesiune de depanare a ultimei rulări | — |
| `utPLSQL: Compilare pentru depanare` | Compilează obiectul fișierului/dosarului selectat cu informații de depanare | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Setează parola portofelului` | Setează/șterge parola portofelului profilului activ (SecretStorage) | — |
| `utPLSQL: Rulează cu reporter (export)` | Rulează selecția cu reporterul ales și scrie ieșirea în Output/fișier (nu schimbă rezultatele) | Test Explorer → menu do item |
| `utPLSQL: Generează suita de teste…` | generează `ut_<pachet>.pks` cu un `%test` per rutină dintr-un `.pks`/`.pkb` sau obiect de bază de date, cu opțiunile `utplsql.generate.*` | — |
| `utPLSQL: Rulează testele asociate` | într-un `.pks`/`.pkb`/`.sql` de producție, rulează suitele după convenția `ut_<obiect>` | — |
| `utPLSQL: Comută acoperirea` | Comută modul de acoperire al sesiunii (clic pe bara de stare). | — |
| `utPLSQL: Rulează teste după tag...` | Rulează suite-urile/testele care corespund tagurilor selectate (`!tag` exclude). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) **nu** este o comandă din paletă — este
> un quick-fix intern al diagnosticului „utPLSQL Setup" (obiecte invalide în
> schema utPLSQL).

## Combinații de taste

Toate combinațiile folosesc prefixul `Ctrl+Shift+U` (`Cmd+Shift+U` pe Mac):

| Combinație | Comandă |
|---|---|
| `Ctrl+Shift+U R` | Rulează toate testele |
| `Ctrl+Shift+U T` | Rulează testele din fișier |
| `Ctrl+Shift+U Shift+T` | Rulează testele din fișier cu acoperire |
| `Ctrl+Shift+U F` | Reîmprospătează testele |
| `Ctrl+Shift+U I` | Afișează informații utPLSQL |
| `Ctrl+Shift+U C` | Șterge conexiunea din sesiune |
| `Ctrl+Shift+U L` | Re-rulează ultimul |
| `Ctrl+Shift+U U` | Rulează la cursor |
| `Ctrl+Shift+U X` | Rulează doar eșuatele |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Rulează testele asociate |
| `Ctrl+Shift+U D` | Depanează testul de la cursor |
| `Ctrl+Shift+U Shift+D` | Depanează testele eșuate |
| `Escape` | Anulează execuția |

## Acoperire

- Liniile **executate** devin verzi în jgheab; liniile **neexecutate** devin roșii.
- Fila **Test Coverage** arată **procentul per fișier/folder**.



## Reporteri

Extensia include întotdeauna **doi** reporteri implicați:
`ut_documentation_reporter` (stdout) și
`ut_junit_reporter` (rezultate → Test Explorer). `ut_coverage_cobertura_reporter`
este adăugat **doar când rulezi cu acoperire**.

**Validare dinamică** — înainte de a rula cu acoperire, extensia interoghează
baza de date prin `TABLE(ut_runner.get_reporters_list())`. Dacă
`UT_COVERAGE_COBERTURA_REPORTER` nu există în baza de date (ex.: utPLSQL
învechit), acoperirea este omisă cu un avertisment în output. Execuția testelor
nu este niciodată blocată.

**Reporteri suplimentari ficși** — setarea `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Cei implicați reporteri sunt deduplicați automat, chiar dacă sunt
listați aici.

**Reporter volatil de sesiune** — comanda **Selectează reporter suplimentar...** deschide un QuickPick cu lista din baza de date; reporterul ales este păstrat în sesiune și **aplicat la următoarea rulare**.

## Cerințe pentru baza de date

**Acoperire** (întotdeauna) — activează profiler-ul:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Fără acestea, testele rulează, dar acoperirea iese **goală**.

**Descoperirea testelor în ALTE scheme** (instalare utPLSQL **partajată**, ex.: proprietar `UT3`):
pentru ca framework-ul să vadă și să parseze testele schemelor aplicației, proprietarul utPLSQL
trebuie să **citească dicționarul** acelor scheme:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **Doar `SELECT ANY DICTIONARY` NU este suficient** — sunt necesare granturile **directe** pe
  acele vizualizări (din cauza `dbms_assert.sql_object_name` în context definer).
- Trebuie instalat și **trigger-ul DDL** utPLSQL (menține cache-ul de adnotări la zi).
- Verificare (ca proprietar): `SELECT ut_metadata.get_source_view_name FROM dual;` ar trebui să returneze `dba_source`.

> În instalările **per schemă** (utPLSQL în aceeași schemă cu testele), aceste granturi
> inter-scheme **nu** sunt necesare — framework-ul își citește propria sursă.

## Limitări cunoscute

- Maparea rezultat→test se face după numele pachetului + numele/descrierea testului;
  descrieri identice în pachete diferite pot crea ambiguitate (indexul este
  limitat la pachet pentru a minimiza acest lucru).
- Descoperirea citește `.pks` (spec-urile); păstrează adnotările `%suite`/`%test` în spec.

## Depanare

| Simptom | Cauză probabilă | Soluție |
|---|---|---|
| Acoperire goală | Lipsește `GRANT EXECUTE ON DBMS_PROFILER` | Rulează granturile din [Cerințe pentru baza de date](#cerințe-pentru-baza-de-date) sau folosește `utPLSQL: Copy coverage grants to clipboard` |
| Acoperire goală | Oracle 12.2+ necesită granturi suplimentare | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Eroare de compilare fără indicație | Cod cu eroare de sintaxă PL/SQL | Menține `utplsql.compilationDiagnostics.enabled` activat (implicit); erorile din `ALL_ERRORS` apar în Problems Panel după o rulare |
| Eroare de conexiune | String malformat sau bază de date inaccesibilă | Folosește `utPLSQL: Validate setup` |
| `%suite` nu este recunoscut | Lipsesc `%suite`/`create package` în fișier, sau `%test` fără `PROCEDURE` | Verifică spec-ul; rulează `utPLSQL: Refresh tests` |
| CodeLens nu apare | `editor.codeLens` dezactivat sau conflict | Activează `"editor.codeLens": true`; verifică `utplsql.codeLens.enabled` |
| Scurtăturile nu funcționează | Conflict cu altă extensie sau scurtătură VSCode | Mergi la File → Preferences → Keyboard Shortcuts și caută `utplsql` pentru a redefini |
| Nevoie de diagnostice | Nu este clar ce face extensia intern | Setează `UTPLSQL_DEBUG=1` înainte de a lansa VSCode pentru jurnale de diagnosticare opt-in (contextul defecțiunilor de conexiune/discovery/acoperire) în consola Extension Host |

## Notă legală

Acesta este un proiect comunitar independent. Nu este afiliat, aprobat sau sponsorizat de echipa framework-ului utPLSQL și nici de Oracle Corporation. utPLSQL și Oracle sunt mărci înregistrate ale proprietarilor respectivi.

## Susține proiectul

Dacă această extensie te ajută, poți susține întreținerea cu o cafea — complet opțional. ☕

[☕ Cumpără-mi o cafea](https://buymeacoffee.com/gilclebera)

## Licență

MIT © Gil Cleber Barboza

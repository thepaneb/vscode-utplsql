---
tipo: readme
status: ativo
locale: pl
titulo: "README (pl)"
publicar: README.pl.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · **Polski** · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Uruchamiaj i debuguj testy **utPLSQL** (Oracle PL/SQL) bezpośrednio w VS Code — natywny **Test Explorer**, wizualne pokrycie, debugger PL/SQL i **bezpośrednie wykonanie Oracle** przez `node-oracledb`. Dostępne w **26 językach**; wymaga **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer i uruchamianie

- 🧪 **Natywny Test Explorer** — suite'y i testy pojawiają się w widoku testów; uruchamiaj według testu, suite'a, pliku lub folderu.
- 🔍 **CodeLens** — przyciski Run/Run with Coverage nad `%suite` i `%test` w edytorze, bez opuszczania kodu.
- 🧬 **Tożsamość języka PL/SQL** — wykrywanie, CodeLens i dekoracje respektują `utplsql.discovery.languageIds` (domyślnie `plsql`, `sql`, `oracle-sql`) oraz `files.associations`; działają też `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` i własne rozszerzenia.
- ✂️ **Snippety** — snippety `ut-` dla annotations utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) i głównych matchers `ut.expect`, dostępne w `sql` i `plsql`.
- ⌨️ **Skróty klawiszowe** — prefiks `Ctrl+Shift+U` + klawisz dla głównych poleceń (R = Run All, T = Run File, L = Rerun Last, itd.).
- 🖱️ **Menu kontekstowe** — kliknij prawym przyciskiem **folder** lub plik **`.pks`/`.pkb`** (w Explorerze lub edytorze), aby uruchomić testy.
- 🔁 **Smart Re-run** — Rerun Last, Run at Cursor, Run Failed Only za pomocą jednego skrótu.
- 🧩 **Drzewo świadome schematu** — organizuj testy według Schema > Package > Suite > Test w Test Explorerze.
- 🏷️ **Tagi i losowa kolejność** — filtruj testy przez `utplsql.tags` (np. `fast & !integration`) lub polecenie `utPLSQL: Run Tests by Tag...` (QuickPick z wielokrotnym wyborem; `!tag` wyklucza), i uruchamiaj w losowej kolejności z powtarzalnym seedem (`utplsql.run.randomOrder`).
- 🧭 **Drzewo według tagów** — organizuj Test Explorer jako **Tag > Suite > Test** z `utplsql.organization = tag` (suite z kilkoma tagami pojawia się pod każdym tagiem) i pokazuj `[tag1, tag2]` na etykietach za pomocą `utplsql.showTagsInTree`.
- 🏗️ **Szkielet pakietu testów** — generuje `ut_<pakiet>.pks` z jednym `%test` na rutynę z pliku `.pks`/`.pkb` lub obiektu bazy danych, z opcjami `utplsql.generate.*`.
- ⏱️ **Czas trwania i trwałość** — wynik ostatniego uruchomienia (status, komunikat i czas każdego testu) przetrwa ponowne otwarcie workspace; opcjonalnie pokazuje `(1.2s)` na etykietach testów (`utplsql.showTestDuration`).
- 🔗 **Powiązane testy** — w produkcyjnym `.pks`/`.pkb`/`.sql` uruchamia pakiety zgodnie z konwencją `ut_<obiekt>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Automatyczne uruchamianie przy zapisie** — uruchamiaj ponownie suity zapisanego `.pks` za pomocą `utplsql.autoRun = onSave`, z debounce na plik (`utplsql.autoRunDelayMs`) i polityką kolejki, gdy uruchomienie już trwa (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **Wykrywanie DB-first** — buduj drzewo z `ut_runner.get_suites_info` i przebuduj pamięć podręczną adnotacji z palety.
- 🌳 **Leniwe drzewo testów** — w trybie `schema` pakiety/suity/testy są rozwiązywane na żądanie przy rozwinięciu, więc duże schematy otwierają się natychmiast.
- 📁 **Obszar roboczy multi-root** — każdy folder obszaru roboczego ma własne suity, z niezależnym wykrywaniem, uruchamianiem i pokryciem.
- 🚀 **Tryb bezpośredni Oracle (przez node-oracledb)** — streaming w czasie rzeczywistym, bez czekania na zakończenie partii.
- 📜 **Skrypty SQL** — uruchamiaj bieżący skrypt, plik z Eksploratora lub cały folder na aktywnym profilu połączenia (z obsługą charset, `DBMS_OUTPUT` i `stopOnError`).

### Pokrycie

- 📊 **Wizualne pokrycie kodu** — kolorowe guttery dla każdej linii (pokryta/niepokryta) oraz procent na plik w karcie **Coverage**.
- 📈 **Pokrycie deklaracji i widoków** — karta Coverage pokazuje `% deklaracji` (PROCEDURE/FUNCTION) na plik i śledzi widoki wykonane przez `V$SQL`.
- 🎯 **Zakres pokrycia** — uwzględniaj/wykluczaj obiekty i regex schematu/obiektu (`utplsql.coverage.*`), aby usunąć szum frameworka i dodać obiekty osiągane dynamicznie.
- 🗂️ **Wirtualne źródło z bazy** — bez pliku lokalnego *jump to failure* i pokrycie otwierają dokument tylko do odczytu z `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **Raport HTML pokrycia** — z `utplsql.coverage.htmlReport` uruchomienie zapisuje `test-results/coverage.html` i oferuje **Otwórz w przeglądarce** / **Zapisz do pliku…** bez blokowania Test Explorer.

### Debugger

- 🐛 **Debugowanie PL/SQL** — breakpointy i debugowanie krokowe testów utPLSQL przez `DBMS_DEBUG` (natywny Debug Adapter); debuguj **w miejscu kursora**, testy **nieudane** lub **ostatnie uruchomienie** z palety (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Połączenia i bezpieczeństwo

- 🔌 **Profile połączeń** — zapisuj i przełączaj się między wieloma środowiskami (DEV/TEST/PROD) z ustawieniami dla każdego profilu, z paska stanu lub palety poleceń.
- 🔐 **TNS w thin + wallet** — `utplsql.connections.tnsAdminPath` rozwiązuje aliasy `tnsnames.ora` w sterowniku thin (fallback: SQL Developer/`TNS_ADMIN`); `walletLocation` profilu i `utPLSQL: Set wallet password` przechowują hasło wallet w SecretStorage; Sekret wallet jest powiązany z `connection` profilu; zmiana go usuwa zapisane hasło (starsze sekrety są migrowane przy pierwszym odczycie).
- ⚡ **Indeksowanie przyrostowe** — w trybie file watcher debounce-uje per URI i reindeksuje tylko zmienioną suite; tag/schema i serie zmian przechodzą na full refresh (PRD-103).
- 🧹 **Czyszczenie bezczynnego poolu** — `utplsql.oraclePoolCloseAfterRun` zamyka bezczynne połączenia Oracle po ostatnim run/coverage/export/discovery; wyłącz, aby utrzymać pool ciepły.
- 🪶 **Lekka aktywacja** — rozszerzenie aktywuje się tylko dla workspace PL/SQL; walidacja setup jest leniwa, memoizowana i nigdy nie otwiera Oracle przy aktywacji.
- 🔎 **Trace i wydajność** — opt-in `utplsql.trace` i `utplsql.perf.enabled`/`perf.reportFile` mierzą discovery, tree build, run, polling i XML parsing; domyślnie wyłączone i nigdy nie logują danych logowania.
- 🔒 **Wzmocnienie bezpieczeństwa połączeń** — ustawienia połączenia są `machine`-scoped, rozszerzenie jest wyłączone w niezaufanych obszarach roboczych, a hasło profilu jest powiązane z połączeniem.
- 🔧 **Diagnostyka konfiguracji** — proaktywna walidacja połączenia, grantów i wersji z quick-fix.

### Raporty

- 🧾 **Run with Reporter (Export)** — uruchamia zaznaczenie z dowolnym reporterem bazy i zapisuje wyjście w Output lub w pliku (`utplsql.reporter.*`), nie zmieniając wyników w Test Explorer.

### UX i diagnostyka

- ✅ **Dekoracje inline** — ikony ✓/✗/⚠ w edytorze po wykonaniu, z tooltipem błędu i overview ruler.
- 🔬 **Diff inline oczekiwane × rzeczywiste** — przy niepowodzeniach asercji Test Explorer pokazuje **natywny diff** VS Code z wartościami *Expected*/*Actual* wyodrębnionymi z komunikatu reportera.
- 📌 **Pasek stanu** — wskaźnik z liczbą pass/fail, czasem trwania i postępem w czasie rzeczywistym; kliknij **przełącznik pokrycia**, aby zmienić tryb pokrycia sesji (`utPLSQL: Toggle Coverage`).
- 🎯 **Skok do błędu** — bezpośrednia nawigacja do linii asercji, która się nie powiodła (poprzez natywne "Go to Error").
- 🧱 **Diagnostyka kompilacji** — po każdym uruchomieniu błędy kompilacji PL/SQL (`ALL_ERRORS`) pojawiają się w Problems Panel pod źródłem `utPLSQL Compilation` (ustawienie `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Postęp i anulowanie** — długie uruchomienia pokazują powiadomienie o postępie z licznikiem i przyciskiem *Cancel* (plus opcjonalny `utplsql.timeoutMinutes`).
- 🌍 **i18n — 26 języki** — `utplsql.language` podąża za VSCode (26 lokalizacje: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Instalacja

Rozszerzenie można zainstalować na dwa sposoby:

1. **Z Marketplace:** Wyszukaj **utPLSQL Test Runner** w panelu rozszerzeń VSCode (`Ctrl+Shift+X`) i kliknij **Install**.
2. **Ręcznie (.vsix):** Pobierz plik `.vsix` żądanej wersji i zainstaluj go w VSCode:
   * **Przez linię poleceń:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Przez interfejs:** Otwórz panel rozszerzeń (`Ctrl+Shift+X`), kliknij trzy kropki `...` (prawy górny róg) i wybierz **Install from VSIX...**.

## Wymagania

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** zainstalowany w bazie Oracle.
- Wystarczy sama baza danych — VSIX zawiera już cienki sterownik `oracledb` (bez Instant Client).

**Zgodność Oracle / utPLSQL:**

| Oracle | utPLSQL | Uwagi |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Zalecane; charset `AL32UTF8`. |
| 12.2 | tylko v3.1.x | v3.2.x się nie kompiluje (`PLS-00222`). `WE8DEC` obrazu gubi znaki nieprzedstawialne (np. `€`); cienki sterownik ignoruje `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |
- **VSCode 1.125+** (Node 24).

Rozszerzenie jest tylko "graficznym klientem" — testy uruchamia baza danych: bezpośrednio przez node-oracledb.

## Połączenie

Rozszerzenie potrzebuje ciągu połączenia Oracle, aby uruchomić testy. Rozwiązanie następuje w tej kolejności:

1. **Aktywny profil połączenia** — `utplsql.activeProfile` wskazujący na profil w `utplsql.profiles` (nadpisuje wszystko poniżej).
2. **Ustawienie `utplsql.connection`** — odczytywane z `settings.json` projektu/użytkownika.
3. **Zmienna środowiskowa `UTPLSQL_CONN`** — ustawiona przed otwarciem VSCode.
4. **Pamięć podręczna sesji** — jeśli użytkownik już wpisał połączenie w monicie.
5. **Zapytanie użytkownika** — pyta i przechowuje tylko w bieżącej sesji.

Profile połączeń (`utplsql.profiles`) mogą również nadpisywać `sourcePath`, `coverageOwner` itd. dla każdego środowiska — patrz `utplsql.activeProfile` w tabeli konfiguracji.

⚠️ **Zalecenie bezpieczeństwa:** ciąg połączenia zawiera hasło. **NIE** używaj
ustawienia `utplsql.connection` w środowiskach współdzielonych (settings.json może być
wersjonowany lub widoczny dla innych). Zamiast tego **użyj zmiennej środowiskowej `UTPLSQL_CONN`**:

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

Jeśli ani ustawienie, ani zmienna środowiskowa nie są zdefiniowane, rozszerzenie zapyta
o połączenie i przechowa je tylko w pamięci podczas sesji — użyj polecenia
**utPLSQL: Clear session connection** (paleta poleceń), aby je wyczyścić.

**Akceptowane formaty:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **Alias TNS**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Wzmocnione ustawienia:** ustawienia połączenia są **`machine`-scoped**; rozszerzenie jest **wyłączone w niezaufanych obszarach roboczych**; hasło profilu jest **powiązane z jego połączeniem**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Jak to działa

Rozszerzenie łączy się bezpośrednio z bazą danych Oracle przez node-oracledb, aby uruchamiać testy.

Brak plików tymczasowych, brak czekania na partię. Wyniki pojawiają się w
Test Explorerze **w miarę kończenia każdego testu**.

## Konfiguracja

| Ustawienie | Domyślnie | Opis |
|---|---|---|
| `utplsql.connection` | `""` | Połączenie Oracle. **Pozostaw puste** i użyj zmiennej środowiskowej `UTPLSQL_CONN`, aby nie przechowywać hasła. Jeśli oba są puste, rozszerzenie zapyta (przechowuje tylko w sesji). |
| `utplsql.sourcePath` | `install` | Folder kodu produkcyjnego (do mapowania pokrycia na pliki). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Wzorce glob do wykrywania specyfikacji z `%suite`/`%test`. Jeśli testy są w `.sql`, użyj `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Identyfikatory języków traktowane jako PL/SQL podczas wykrywania, CodeLens i dekoracji. Rozszerzenia są ustalane na podstawie zainstalowanych rozszerzeń i `files.associations`; użyj `["plsql"]`, aby nie skanować `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Dodatkowe próby dla przejściowych błędów odkrywania (sieć/timeout). 0 wyłącza; błędy uwierzytelniania/uprawnień nie są powtarzane. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL w sekundach pamięciowego cache metadanych Oracle (`get_suites_info`, reportery i prefiks schematu utPLSQL). 0 wyłącza cache. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Prefiks nazwy generowanego pakietu testów. |
| `utplsql.generate.testPackageSuffix` | `""` | Sufiks nazwy generowanego pakietu testów. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` generowanych na procedurę/funkcję pakietu produkcyjnego. |
| `utplsql.generate.generateComments` | `true` | Dodaje `-- TODO` do każdego wygenerowanego `%test`. |
| `utplsql.showTestDuration` | `false` | Dodaje czas ostatniego uruchomienia do etykiet testów (np. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Właściciel schematu pokrywanych obiektów. Puste = używa użytkownika połączenia (wielkimi literami). |
| `utplsql.coverage.schemes` | `[]` | Pokrywane schematy (`a_coverage_schemes`). Puste = użytkownik połączenia (lub `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Obiekty do uwzględnienia w pokryciu, jako `OWNER.NAME` (np. `["APP.MY_PKG"]`). Przydatne dla obiektów osiąganych tylko dynamicznie. |
| `utplsql.coverage.excludeObjects` | `[]` | Obiekty do wykluczenia z pokrycia, jako `OWNER.NAME` (np. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex schematów do uwzględnienia w pokryciu (np. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex obiektów do uwzględnienia w pokryciu. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex schematów do wykluczenia z pokrycia. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex obiektów do wykluczenia z pokrycia (np. `^UT_` dla frameworka utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Zapisuje raport HTML pokrycia w `test-results/coverage.html` i po uruchomieniu oferuje **Otwórz w przeglądarce** / **Zapisz do pliku…** (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Limit czasu w minutach dla wykonania. |
| `utplsql.dbmsOutput` | `false` | Włącza `DBMS_OUTPUT` w sesji testowej. |
| `utplsql.additionalReporters` | `[]` | Dodatkowe reportery dołączane przy każdym uruchomieniu (np. `["ut_coverage_html_reporter"]`). Domyślne (documentation, junit) są zawsze dołączane i nie trzeba ich wymieniać. |
| `utplsql.reporter.clientCharacterSet` | `""` | Zestaw znaków klienta (`a_client_character_set`) dla **Run with Reporter (Export)**. Puste = domyślne reportera. |
| `utplsql.reporter.colorConsole` | `false` | Włącza kolor ANSI (`a_color_console`) dla tekstowych reporterów konsoli w eksporcie. |
| `utplsql.tags` | `""` | Wyrażenie tagów utPLSQL filtrujące, które testy są uruchamiane (np. `fast & !integration`). Puste uruchamia wszystkie. |
| `utplsql.run.randomOrder` | `false` | Uruchamia testy w losowej kolejności, aby ujawnić zależności kolejności między nimi. |
| `utplsql.run.randomOrderSeed` | `0` | Seed losowej kolejności. `0` = wybierany przez bazę (nieodtwarzalny); > 0 odtwarza tę samą kolejność. |
| `utplsql.codeLens.enabled` | `true` | Pokazuje przyciski CodeLens Run/Run with Coverage nad `%suite` i `%test`. |
| `utplsql.statusBar.enabled` | `true` | Pokazuje wskaźnik statusu testów w pasku stanu. |
| `utplsql.decorations.enabled` | `true` | Pokazuje dekoracje pass/fail na liniach `%suite` i `%test` po wykonaniu. |
| `utplsql.oraclePoolMin` | `2` | Minimalna liczba połączeń utrzymywanych w puli runnera Oracle (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Maksymalna liczba połączeń w puli runnera Oracle (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Przyrost przy rozszerzaniu puli runnera Oracle (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Sekundy między kontrolami stanu nieaktywnych połączeń w puli (node-oracledb). `0` = ping przy każdym pobraniu połączenia. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Tryb sterownika: `thin` (czysty JavaScript, bez natywnego klienta) lub `thick` (używa Oracle Instant Client). Używaj `thick` tylko dla baz wymagających NNE (Native Network Encryption); wymaga `utplsql.oracleClientLibDir` i przeładowania okna. |
| `utplsql.oracleClientLibDir` | `""` | Katalog Oracle Instant Client. Wymagany, gdy `utplsql.oracleClientMode` to `thick` (np. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Debug nie zatrzymuje się na punkcie przerwania | Pakiet bez informacji debugowania lub brak grantów debugowania | Skompiluj z `PLSQL_OPTIMIZE_LEVEL <= 1` (lub `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) i nadaj `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. Punkty przerwania w `test_*.pkb` mogą nie działać (utPLSQL uruchamia testy przez dynamiczny SQL); ustaw je w testowanym kodzie. |
| `utplsql.oracleClientConfigDir` | `""` | Katalog konfiguracji Oracle (TNS_ADMIN) z `sqlnet.ora`/`tnsnames.ora`. Opcjonalny; używany tylko przez tryb thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Katalog z `tnsnames.ora` do rozwiązywania **aliasów TNS w sterowniku thin**. Kolejność: to ustawienie → wartość user/machine `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Organizacja drzewa: `file` (według ścieżki), `schema` (Schema > Package > Suite > Test) lub `tag` (Tag > Suite > Test). W trybie `schema` suite'y są również wykrywane z bazy danych (`ut_runner.get_suites_info`, z fallbackiem do `ALL_OBJECTS`/`ALL_SOURCE`), gdy plików `.pks` nie ma w workspace — z wirtualnym URI `utplsql-db:/` (wykonanie i skok do błędu działają; bez CodeLens/dekoracji). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Wzorzec glob do wyodrębnienia schematu ze ścieżki. Użyj `{schema}` jako symbolu zastępczego. W trybie `schema` katalogi poniżej podstawy wzorca (np. `db/*`) definiują schematy odpytywane w bazie danych. |
| `utplsql.discovery.source` | `auto` | Źródło drzewa w trybie `schema`: `auto` używa API bazy (`ut_runner.get_suites_info`) i przechodzi do `ALL_SOURCE`/plików, gdy niedostępne; `database` wymaga API; `file` wyłącza wykrywanie przez bazę. |
| `utplsql.refreshDebounceMs` | `300` | Debounce (ms) do scalania zdarzeń obserwatora plików `.pks`/`.pkb` przed odświeżeniem Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Pokazuje błędy kompilacji PL/SQL z bazy danych (`ALL_ERRORS`) jako podkreślenia w edytorze i w panelu "Problemy" (źródło "utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Pokazuje diagnostykę konfiguracji (połączenie, granty, wersja) oraz **integralność instalacji utPLSQL** (nieprawidłowe obiekty w schemacie UT3, z quick-fixem "Recompile UT3") z akcjami quick-fix. |
| `utplsql.showTagsInTree` | `false` | Dodaje tagi `%tags` każdego zestawu/testu jako sufiks `[tag1, tag2]` do etykiety w Test Explorerze. |
| `utplsql.autoRun` | `off` | Automatyczne uruchamianie przy zapisie (tryb watch): `off` lub `onSave` (ponownie uruchamia zestawy zapisanego `.pks`). |
| `utplsql.autoRunDelayMs` | `500` | Opóźnienie (ms) na plik przy automatycznym uruchamianiu; szybkie zapisy tego samego pliku dają jedno uruchomienie. |
| `utplsql.autoRunQueue` | `skip` | Co zrobić, gdy automatyczne uruchomienie nastąpi w trakcie uruchomienia: `skip` ignoruje, `replace` planuje ponownie. |
| `utplsql.profiles` | `[]` | Zapisane profile połączeń Oracle (nazwa, połączenie oraz nadpisania `sourcePath`/`coverageOwner`/itd.) do przełączania między środowiskami. **Hasła są przechowywane w pęku kluczy systemu (VS Code SecretStorage), a nie w ustawieniach** — pole `connection` przechowuje tylko `user@//host:port/service`. Starsze profile z wbudowanym hasłem są migrowane automatycznie przy pierwszym użyciu. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID aktywnego profilu (`utplsql.profiles`). Gdy ustawione, nadpisuje `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Śledzi widoki wykonane przez `V$SQL` (pokrycie boolowskie). Wymaga `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Włącza debugowanie testów PL/SQL (`DBMS_DEBUG`). Wymaga `node-oracledb` + grantów. Skompiluj pakiet docelowy z informacjami debugowania (`PLSQL_OPTIMIZE_LEVEL <= 1`) i nadaj `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Wstrzymuje na wyjątkach PL/SQL podczas debugowania. |
| `utplsql.debugger.timeoutSeconds` | `300` | Limit czasu (s) sesji debugowania. |
| `utplsql.debugger.compileOnDebug` | `false` | Kompiluje obiekt z informacjami debugowania (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) przed rozpoczęciem sesji debugowania. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Język komunikatów środowiska uruchomieniowego. `auto` podąża za VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; w przeciwnym razie en). Obejmuje **26 lokalizacje**. |

Przykład (`settings.json` projektu):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

A przed otwarciem VSCode (lub w profilu PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Dla współtwórców

Utwórz plik `.env` w katalogu głównym projektu (gitignored) ze zmiennymi
środowiskowymi używanymi przez testy integracyjne:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Użycie

1. Otwórz projekt PL/SQL (z kodem i pakietami testowymi).
2. Skompiluj kod i testy w bazie danych (rozszerzenie Oracle / SQLcl).
3. Otwórz widok **Testing** → pojawiają się suite'y.
4. Uruchom:
   - Przez **CodeLens** — przyciski ▶ Run/Run with Coverage nad każdym `%suite` i `%test` w edytorze.
   - Przez **gutter** przy każdym teście/suicie, lub
   - Przez **skróty klawiszowe** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File, itd.), lub
   - Przycisk **Run Tests** w widoku Test Explorera, lub
   - **Kliknij prawym przyciskiem** folder/plik → *utPLSQL: Run tests…* (z pokryciem lub bez).
5. Po wykonaniu zobacz:
   - **Dekoracje inline** (✓/✗/⚠) w edytorze przy adnotacjach testów.
   - **Pasek stanu** z liczbą pass/fail i całkowitym czasem trwania.
   - **Test Explorer** ze szczegółowymi wynikami.
6. W przypadku pokrycia użyj profilu **Run with Coverage** (lub pozycji menu "z pokryciem").
7. Aby szybko powtarzać wykonania:
   - `Ctrl+Shift+U L` — **Rerun Last** (powtarza ostatnie wykonanie, z pokryciem lub bez).
   - `Ctrl+Shift+U U` — **Run at Cursor** (uruchamia `%test`/`%suite` pod kursorem).
   - `Ctrl+Shift+U X` — **Run Failed Only** (uruchamia tylko testy, które się nie powiodły).
8. **Dla trybu bezpośredniego Oracle (streaming):** nic nie trzeba instalować — VSIX zawiera już cienki sterownik `oracledb`.
9. W celach diagnostycznych użyj `utPLSQL: Show information` w palecie — pokazuje informacje o wersji z opcją kopiowania.
10. **utPLSQL: Select additional reporter...** — QuickPick z reporterami dostępnymi w bazie danych.
11. **utPLSQL: Cancel run** — zatrzymuje bieżące wykonanie (`Escape` podczas wykonania).
12. **utPLSQL: Refresh tests** — wymusza ponowne wykrycie plików `.pks`.

> 💡 **Podczas pisania testów:** parser jest sterowany tokenami — wystarczy mieć `%suite`
> i deklarację `create package` w pliku oraz każde `%test` z następującym po nim
> `PROCEDURE`. Nie ma wymogu pustej linii.

### Obsługiwane adnotacje (v0.10.0+)

Poza `%suite` i `%test` wykrywanie rozumie:

| Adnotacja | Wpływ na Test Explorer |
|---|---|
| `-- %disabled` | Suite lub test **nie pojawia się** w drzewie (pomijany w wykrywaniu) |
| `-- %throws(-20001)` | Oznacza, że test oczekuje wyjątku 20001 (metadane `expectedError`) |
| `-- %tags(fast, critical)` | Tagi testu; filtruj uruchomienie ustawieniem `utplsql.tags` (np. `fast & !integration`) |
| `-- %displayname(Name)` | Niestandardowa nazwa wyświetlana zamiast opisu `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Oznacza suite hookami cyklu życia (metadane) |

Adnotacje nie są czułe na wielkość liter. W nagłówku suite (między `%suite` a
pierwszym `%test`) dotyczą suite; po `%test` dotyczą testu.

## Polecenia

Wszystkie polecenia rozszerzenia (paleta `Ctrl+Shift+P`, prefiks `utPLSQL:`):

| Polecenie | Opis | Skrót UI |
|---|---|---|
| `utPLSQL: Run all tests` | Uruchamia wszystkie suite'y w workspace | przycisk ▶ w widoku Testing |
| `utPLSQL: Run tests in this file` | Uruchamia suite'y aktywnego pliku `.pks`/`.pkb` | Prawy klik → plik |
| `utPLSQL: Run tests in this file with coverage` | To samo, z profilem pokrycia | Prawy klik → plik |
| `utPLSQL: Run tests in this folder` | Uruchamia suite'y wybranego folderu | Prawy klik → folder |
| `utPLSQL: Run tests in this folder with coverage` | To samo, z profilem pokrycia | Prawy klik → folder |
| `utPLSQL: Refresh tests` | Wymusza ponowne wykrycie plików `.pks` | — |
| `utPLSQL: Cancel run` | Zatrzymuje bieżące wykonanie | — |
| `utPLSQL: Show utPLSQL info` | Informacje o wersji z opcją kopiowania | — |
| `utPLSQL: Select additional reporter...` | QuickPick z reporterami bazy danych | — |
| `utPLSQL: Clear session connection` | Usuwa połączenie z pamięci podręcznej sesji | — |
| `utPLSQL: Rerun Last` | Powtarza ostatnie wykonanie | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Uruchamia test pod kursorem | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Ponownie uruchamia tylko nieudane testy | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Wykonuje pełną walidację konfiguracji (połączenie, instalacja UT3) i pokazuje wyniki | — |
| `utPLSQL: Configure connection` | Otwiera ustawienia przy `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Kopiuje SQL grantów do schowka | — |
| `utPLSQL: Show Test Explorer` | Ustawia fokus na widoku Testing | — |
| `utPLSQL: Switch connection profile...` | Przełącza aktywny profil połączenia (QuickPick) | Klik w pasku stanu (z aktywnym profilem) |
| `utPLSQL: New connection profile...` | Kreator tworzenia i aktywowania profilu | — |
| `utPLSQL: Manage connection profiles` | Otwiera ustawienia przy `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Importuje połączenia z SQL Developera (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Uruchamia sesję debugowania testu w aktywnym pliku | — |
| `utPLSQL: Debuguj test pod kursorem` | Uruchamia sesję debugowania `%test`/`%suite` pod kursorem | — |
| `utPLSQL: Debuguj nieudane testy` | Uruchamia sesję debugowania testów, które nie powiodły się w ostatnim uruchomieniu (QuickPick, gdy jest ich kilka) | — |
| `utPLSQL: Debuguj ostatnie uruchomienie` | Uruchamia sesję debugowania ostatniego uruchomienia | — |
| `utPLSQL: Skompiluj do debugowania` | Kompiluje obiekt wybranego pliku/folderu z informacjami debugowania | — |
| `utPLSQL: Przebuduj pamięć podręczną adnotacji` | Przebudowuje pamięć podręczną adnotacji utPLSQL w bazie i odświeża drzewo | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Ustaw hasło portfela` | Ustawia/usuwa hasło portfela aktywnego profilu (SecretStorage) | — |
| `utPLSQL: Uruchom z reporterem (eksport)` | Uruchamia wybór z wybranym reporterem i zapisuje wyjście do Output/pliku (nie zmienia wyników) | Test Explorer → menu do item |
| `utPLSQL: Generuj pakiet testów…` | generuje `ut_<pakiet>.pks` z jednym `%test` na rutynę z pliku `.pks`/`.pkb` lub obiektu bazy danych, z opcjami `utplsql.generate.*` | — |
| `utPLSQL: Uruchom powiązane testy` | w produkcyjnym `.pks`/`.pkb`/`.sql` uruchamia pakiety zgodnie z konwencją `ut_<obiekt>` | — |
| `utPLSQL: Przełącz pokrycie` | Przełącza tryb pokrycia sesji (kliknij element paska stanu). | — |
| `utPLSQL: Uruchom testy według tagu...` | Uruchamia suite/testy pasujące do wybranych tagów (`!tag` wyklucza). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) **nie jest** poleceniem palety — to
> wewnętrzny quick-fix diagnostyki "utPLSQL Setup" (nieprawidłowe obiekty w
> schemacie utPLSQL).

## Skróty klawiszowe

Wszystkie skróty używają prefiksu `Ctrl+Shift+U` (`Cmd+Shift+U` na Macu):

| Skrót | Polecenie |
|---|---|
| `Ctrl+Shift+U R` | Uruchom wszystkie testy |
| `Ctrl+Shift+U T` | Uruchom testy w pliku |
| `Ctrl+Shift+U Shift+T` | Uruchom testy w pliku z pokryciem |
| `Ctrl+Shift+U F` | Odśwież testy |
| `Ctrl+Shift+U I` | Pokaż informacje utPLSQL |
| `Ctrl+Shift+U C` | Wyczyść połączenie sesji |
| `Ctrl+Shift+U L` | Ponów ostatnie |
| `Ctrl+Shift+U U` | Uruchom pod kursorem |
| `Ctrl+Shift+U X` | Uruchom tylko nieudane |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Uruchom powiązane testy |
| `Ctrl+Shift+U D` | Debuguj test pod kursorem |
| `Ctrl+Shift+U Shift+D` | Debuguj nieudane testy |
| `Escape` | Anuluj wykonanie |

## Pokrycie kodu

- **Wykonane** linie zmieniają kolor na zielony w gutterze; **niewykonane** linie na czerwony.
- Karta **Test Coverage** pokazuje **procent na plik/folder**.



Rozszerzenie mapuje pokrycie na pliki źródłowe przez `utplsql.sourcePath`. `-owner`
jest wyprowadzany z połączenia (lub z `utplsql.coverageOwner`).

## Reportery

Rozszerzenie zawsze zawiera **dwa** domyślne reportery:
`ut_documentation_reporter` (stdout) i
`ut_junit_reporter` (wyniki → Test Explorer).
`ut_coverage_cobertura_reporter` jest dodawany **tylko przy uruchomieniu z pokryciem**.

**Dynamiczna walidacja** — przed uruchomieniem z pokryciem rozszerzenie odpytuje
bazę danych przez `TABLE(ut_runner.get_reporters_list())`. Jeśli
`UT_COVERAGE_COBERTURA_REPORTER` nie istnieje w bazie danych (np. nieaktualny
utPLSQL), pokrycie jest pomijane z ostrzeżeniem w wyniku. Wykonanie testów
nigdy nie jest blokowane.

**Dodatkowe stałe reportery** — ustawienie `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Domyślne reportery są automatycznie deduplikowane, nawet jeśli
zostaną tutaj wymienione.

**Ulutny reporter sesji** — polecenie **Wybierz dodatkowy reporter...** otwiera QuickPick z listą z bazy; wybrany reporter jest zapamiętany w sesji i **zastosowany przy następnym uruchomieniu**.

## Wymagania bazy danych

**Pokrycie** (zawsze) — włącza profiler:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Bez tego testy działają, ale pokrycie wychodzi **puste**.

**Wykrywanie testów w INNYCH schematach** (instalacja utPLSQL **współdzielona**, np. właściciel `UT3`):
aby framework widział i parsował testy schematów aplikacji, właściciel utPLSQL musi
**czytać słownik** tych schematów:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` samo w sobie NIE wystarcza** — potrzebne są **bezpośrednie** granty na tych widokach
  (ze względu na `dbms_assert.sql_object_name` w kontekście definera).
- Trigger DDL utPLSQL musi być również zainstalowany (utrzymuje pamięć podręczną adnotacji aktualną).
- Weryfikacja (jako właściciel): `SELECT ut_metadata.get_source_view_name FROM dual;` powinno zwrócić `dba_source`.

> W instalacjach **per-schema** (utPLSQL w tym samym schemacie co testy), te granty między schematami **nie są**
> potrzebne — framework czyta własne źródło.

## Znane ograniczenia

- Mapowanie wynik→test odbywa się według nazwy pakietu + nazwy/opisu testu;
  identyczne opisy w różnych pakietach mogą powodować niejednoznaczność (indeks jest
  ograniczony do pakietu, aby to zminimalizować).
- Wykrywanie czyta pliki `.pks` (specyfikacje); trzymaj adnotacje `%suite`/`%test` w specyfikacji.

## Rozwiązywanie problemów

| Objaw | Prawdopodobna przyczyna | Rozwiązanie |
|---|---|---|
| Suite'y się nie pojawiają | Nie znaleziono bazy danych | Uruchom `utPLSQL: Validate setup`, aby uzyskać diagnostykę |
| Puste pokrycie | Brak `GRANT EXECUTE ON DBMS_PROFILER` | Uruchom granty z [Wymagania bazy danych](#wymagania-bazy-danych) lub użyj `utPLSQL: Copy coverage grants to clipboard` |
| Puste pokrycie | Oracle 12.2+ wymaga dodatkowych grantów | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Błąd kompilacji bez wskazówki | Kod z błędem składni PL/SQL | Pozostaw `utplsql.compilationDiagnostics.enabled` włączone (domyślnie); błędy z `ALL_ERRORS` pojawiają się w panelu "Problemy" po uruchomieniu |
| Błąd połączenia | Nieprawidłowy ciąg lub nieosiągalna baza | Użyj `utPLSQL: Validate setup` |
| Limit czasu podczas wykonania | Testy trwają dłużej niż `timeoutMinutes` | Zwiększ `utplsql.timeoutMinutes` |
| `%suite` nierozpoznany | Brak `%suite`/`create package` w pliku lub `%test` bez `PROCEDURE` | Sprawdź specyfikację; uruchom `utPLSQL: Refresh tests` |
| CodeLens się nie pojawia | `editor.codeLens` wyłączone lub konflikt | Włącz `"editor.codeLens": true`; sprawdź `utplsql.codeLens.enabled` |
| Skróty nie działają | Konflikt z innym rozszerzeniem lub skrótem VSCode | Przejdź do File → Preferences → Keyboard Shortcuts i wyszukaj `utplsql`, aby przedefiniować |
| Potrzebna diagnostyka | Niejasne, co rozszerzenie robi wewnętrznie | Ustaw `UTPLSQL_DEBUG=1` przed uruchomieniem VSCode, aby włączyć logi diagnostyczne (kontekst awarii połączenia/wykrywania/pokrycia) w konsoli Extension Host |

## Zastrzeżenie

To niezależny projekt społeczności. Nie jest powiązany, wspierany ani sponsorowany przez zespół frameworku utPLSQL ani przez Oracle Corporation. utPLSQL i Oracle są znakami towarowymi ich właścicieli.

## Wsparcie

Jeśli to rozszerzenie Ci pomaga, możesz wesprzeć jego rozwój kawą — całkowicie opcjonalnie. ☕

[☕ Postaw mi kawę](https://buymeacoffee.com/gilclebera)

## Licencja

MIT © Gil Cleber Barboza

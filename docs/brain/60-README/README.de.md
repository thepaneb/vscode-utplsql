---
tipo: readme
status: ativo
locale: de
titulo: "README (de)"
publicar: README.de.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · **Deutsch** · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Führe **utPLSQL**-Tests (Oracle PL/SQL) direkt in VS Code aus und debugge sie — nativer **Test Explorer**, visuelle Coverage, PL/SQL-Debugger und **direkte Oracle-Ausführung** über `node-oracledb`. In **26 Sprachen**; erfordert **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer und Ausführung

- 🧪 **Nativer Test Explorer** — Suiten und Tests erscheinen in der Testing-Ansicht; Ausführung nach Test, Suite, Datei oder Ordner.
- 🔍 **CodeLens** — Schaltflächen zum Ausführen bzw. Ausführen mit Codeabdeckung über `%suite` und `%test` im Editor, ohne den Code verlassen zu müssen.
- 🧬 **PL/SQL-Sprachidentität** — Discovery, CodeLens und Dekorationen beachten `utplsql.discovery.languageIds` (Standard `plsql`, `sql`, `oracle-sql`) und `files.associations`; auch `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` und eigene Erweiterungen funktionieren.
- ✂️ **Snippets** — `ut-`-Snippets für die utPLSQL-Annotations (`%suite`, `%test`, `%context`, Lifecycle, `%tags`/`%throws`) und die wichtigsten `ut.expect`-Matcher, verfügbar in `sql` und `plsql`.
- ⌨️ **Tastenkürzel** — `Ctrl+Shift+U`-Präfix + Taste für die wichtigsten Befehle (R = Alle ausführen, T = Datei ausführen, L = Letzte Ausführung wiederholen, usw.).
- 🖱️ **Kontextmenü** — Rechtsklick auf einen **Ordner** oder eine **`.pks`/`.pkb`**-Datei (im Explorer oder im Editor), um Tests auszuführen.
- 🔁 **Intelligente Wiederholung** — Letzte Ausführung wiederholen, unter dem Cursor ausführen, nur fehlgeschlagene ausführen — mit einem einzigen Kürzel.
- 🧩 **Schema-bewusster Baum** — Tests nach Schema > Package > Suite > Test im Test Explorer organisieren.
- 🏷️ **Tags und zufällige Reihenfolge** — filtere Tests mit `utplsql.tags` (z. B. `fast & !integration`) oder dem Befehl `utPLSQL: Run Tests by Tag...` (Multi-Select-QuickPick; `!tag` schließt aus) und führe sie in zufälliger Reihenfolge mit reproduzierbarem Seed aus (`utplsql.run.randomOrder`).
- 🧭 **Tag-basierter Baum** — organisiere den Test Explorer als **Tag > Suite > Test** mit `utplsql.organization = tag` (eine Suite mit mehreren Tags erscheint unter jedem Tag) und zeige `[tag1, tag2]` an den Labels mit `utplsql.showTagsInTree`.
- 🏗️ **Test-Suite-Gerüst** — erzeugt `ut_<Paket>.pks` mit einem `%test` pro Routine aus einer `.pks`/`.pkb` oder einem Datenbankobjekt, mit den `utplsql.generate.*`-Optionen.
- ⏱️ **Dauer und Persistenz** — das Ergebnis des letzten Laufs (Status, Meldung und Dauer je Test) überlebt einen Workspace-Reload; optional zeigt `(1.2s)` an den Test-Labels (`utplsql.showTestDuration`).
- 🔗 **Zugehörige Tests** — führt in einer Produktions-`.pks`/`.pkb`/`.sql` die Suites nach der `ut_<Objekt>`-Konvention aus (`Ctrl+Shift+U Shift+R`).
- ♻️ **Auto-Ausführung beim Speichern** — führe die Suiten der gespeicherten `.pks` mit `utplsql.autoRun = onSave` erneut aus, mit einem Debounce pro Datei (`utplsql.autoRunDelayMs`) und einer Warteschlangenrichtlinie, wenn bereits eine Ausführung läuft (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **DB-first-Erkennung** — Baum aus `ut_runner.get_suites_info` aufbauen und den Anmerkungs-Cache über die Palette neu erstellen.
- 🌳 **Lazy-Testbaum** — im `schema`-Modus werden Packages/Suites/Tests beim Aufklappen bei Bedarf aufgelöst, sodass große Schemas sofort öffnen.
- 📁 **Multi-Root-Workspace** — jeder Workspace-Ordner bekommt eigene Suites, mit unabhängiger Erkennung, Ausführung und Coverage.
- 🚀 **Oracle-Direkt (via node-oracledb)** — Streaming in Echtzeit, ohne auf das Ende der Batch-Ausführung zu warten.
- 📜 **SQL-Skripte** — das aktuelle Skript, eine Datei aus dem Explorer oder einen ganzen Ordner gegen das aktive Verbindungsprofil ausführen (charset-korrekt, mit `DBMS_OUTPUT` und `stopOnError`).

### Coverage

- 📊 **Visuelle Codeabdeckung** — farbige Einzüge pro Zeile (abgedeckt/nicht abgedeckt) und Prozentsatz pro Datei im **Coverage**-Tab.
- 📈 **Statement- und View-Abdeckung** — der Coverage-Tab zeigt `% of statements` (PROCEDURE/FUNCTION) pro Datei und verfolgt über `V$SQL` ausgeführte Views.
- 🎯 **Coverage-Umfang** — Objekte und Schema-/Objekt-Regexe ein-/ausschließen (`utplsql.coverage.*`), um Framework-Rauschen zu entfernen und dynamisch erreichte Objekte aufzunehmen.
- 🗂️ **Virtuelle Datenbankquelle** — ohne lokale Datei öffnen *Jump to failure* und Coverage ein schreibgeschütztes Dokument aus `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **HTML-Coverage-Bericht** — mit `utplsql.coverage.htmlReport` schreibt der Lauf `test-results/coverage.html` und bietet **Im Browser öffnen** / **In Datei speichern…** an, ohne den Test Explorer zu blockieren.

### Debugger

- 🐛 **PL/SQL-Debugging** — Breakpoints und Schritt-für-Schritt-Debugging von utPLSQL-Tests über `DBMS_DEBUG` (nattiver Debug-Adapter); debugge **am Cursor**, die **fehlgeschlagenen** Tests oder die **letzte Ausführung** aus der Palette (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Verbindungen und Sicherheit

- 🔌 **Verbindungsprofile** — mehrere Umgebungen (DEV/TEST/PROD) mit profilbezogenen Einstellungen speichern und zwischen ihnen wechseln, über Statusleiste oder Befehlspalette.
- 🔐 **TNS im Thin-Treiber + Wallet** — `utplsql.connections.tnsAdminPath` löst `tnsnames.ora`-Aliase im Thin-Treiber auf (Fallback: SQL Developer/`TNS_ADMIN`); `walletLocation` im Profil und `utPLSQL: Set wallet password` halten das Wallet-Passwort im SecretStorage; Das Wallet-Geheimnis ist an die `connection` des Profils gebunden; eine Änderung verwirft das gespeicherte Passwort (Altformate werden beim ersten Lesen migriert).
- ⚡ **Inkrementelle Neuindexierung** — im File-Modus debounced der Watcher pro URI und indexiert nur die geänderte Suite neu; Tag/Schema und Bursts fallen auf einen Full Refresh zurück (PRD-103).
- 🧹 **Aufräumen des Leerlauf-Pools** — `utplsql.oraclePoolCloseAfterRun` schließt ungenutzte Oracle-Pool-Verbindungen nach dem letzten Run/Coverage/Export/Discovery; deaktivieren hält den Pool warm.
- 🪶 **Schlanke Aktivierung** — die Extension aktiviert nur für PL/SQL-Workspaces; die Setup-Validierung ist lazy, memoized und öffnet bei der Aktivierung nie Oracle.
- 🔎 **Trace und Performance** — opt-in `utplsql.trace` und `utplsql.perf.enabled`/`perf.reportFile` messen Discovery, Tree-Build, Run, Polling und XML-Parsing; standardmäßig aus und nie mit Credentials im Log.
- 🔒 **Sicherheits-Hardening der Verbindungen** — Verbindungs-Einstellungen sind `machine`-scoped, die Extension ist in nicht vertrauenswürdigen Workspaces deaktiviert und das Profilpasswort ist an die Verbindung gebunden.
- 🔧 **Setup-Diagnose** — proaktive Validierung von Verbindung, Grants und Version mit Quick-Fix.

### Reporting

- 🧾 **Run with Reporter (Export)** — führt die Auswahl mit einem beliebigen Datenbank-Reporter aus und schreibt die Ausgabe ins Output oder in eine Datei (`utplsql.reporter.*`), ohne die Ergebnisse im Test Explorer zu ändern.

### UX und Diagnose

- ✅ **Inline-Dekorationen** — ✓/✗/⚠-Symbole im Editor nach der Ausführung, mit Tooltip für Fehler und Übersichtslineal (overview ruler).
- 🔬 **Inline-Diff erwartet × tatsächlich** — bei Assertion-Fehlern zeigt der Test Explorer den **nativen Diff** von VS Code mit den aus der Reporter-Meldung extrahierten Werten *Expected*/*Actual*.
- 📌 **Statusleiste** — Anzeige mit Anzahl bestanden/fehlgeschlagen, Dauer und Fortschritt in Echtzeit; klicke auf den **Coverage-Umschalter**, um den Coverage-Modus der Sitzung zu wechseln (`utPLSQL: Toggle Coverage`).
- 🎯 **Sprung zum Fehler** — direkte Navigation zur Zeile der fehlgeschlagenen Assertion (über natives „Go to Error").
- 🧱 **Kompilierungsdiagnosen** — nach jedem Lauf erscheinen PL/SQL-Kompilierungsfehler (`ALL_ERRORS`) im Problems Panel unter der Quelle `utPLSQL Compilation` (Einstellung `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Fortschritt und Abbruch** — lange Läufe zeigen eine Fortschrittsbenachrichtigung mit Zähler und *Cancel*-Button (plus optional `utplsql.timeoutMinutes`).
- 🌍 **i18n — 26 Sprachen** — `utplsql.language` folgt VSCode (26 Locales: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Installation

Die Erweiterung kann auf zwei Arten installiert werden:

1. **Über den Marketplace:** Suchen Sie im Erweiterungspanel von VSCode (`Ctrl+Shift+X`) nach **utPLSQL Test Runner** und klicken Sie auf **Installieren**.
2. **Manuell (.vsix):** Laden Sie die `.vsix`-Datei der gewünschten Version herunter und installieren Sie sie in VSCode:
   * **Über die Befehlszeile:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Über die Oberfläche:** Öffnen Sie das Erweiterungspanel (`Ctrl+Shift+X`), klicken Sie auf die drei Punkte `...` (oben rechts) und wählen Sie **Install from VSIX...**.

## Voraussetzungen

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** in der Oracle-Datenbank installiert.
- **VSCode 1.125+** (Node 24).

Die Erweiterung verbindet sich direkt mit der Oracle-Datenbank über `node-oracledb` (Thin-Treiber, kein Instant Client nötig). Die VSIX enthält bereits das `oracledb`-Paket.

**Oracle-/utPLSQL-Kompatibilität:**

| Oracle | utPLSQL | Hinweise |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Empfohlen; Zeichensatz `AL32UTF8`. |
| 12.2 | nur v3.1.x | v3.2.x kompiliert nicht (`PLS-00222`). Der `WE8DEC`-Zeichensatz des Images verliert nicht darstellbare Zeichen (z. B. `€`); der Thin-Treiber ignoriert `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |

## Verbindung

Die Erweiterung benötigt einen Oracle-Verbindungsstring, um Tests auszuführen. Die Auflösung erfolgt in dieser Reihenfolge:

1. **Aktives Verbindungsprofil** — `utplsql.activeProfile`, das auf ein Profil in `utplsql.profiles` verweist (überschreibt alles unten Genannte).
2. **Einstellung `utplsql.connection`** — aus der Projekt-/Benutzer-`settings.json` gelesen.
3. **Umgebungsvariable `UTPLSQL_CONN`** — vor dem Öffnen von VSCode gesetzt.
4. **Sitzungscache** — wenn der Benutzer die Verbindung bereits über die Eingabeaufforderung eingegeben hat.
5. **Eingabeaufforderung an den Benutzer** — fragt nach und behält die Verbindung nur in der aktuellen Sitzung.

Verbindungsprofile (`utplsql.profiles`) können pro Umgebung auch `sourcePath`, `coverageOwner`, usw. überschreiben — siehe `utplsql.activeProfile` in der Konfigurationstabelle.

⚠️ **Sicherheitsempfehlung:** der Verbindungsstring enthält ein Passwort. Verwenden Sie die
Einstellung `utplsql.connection` **NICHT** in gemeinsamen Umgebungen (settings.json kann versioniert
oder für andere sichtbar sein). Verwenden Sie stattdessen **die Umgebungsvariable `UTPLSQL_CONN`**:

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

Wenn weder die Einstellung noch die Umgebungsvariable definiert ist, fragt die Erweiterung nach der
Verbindung und behält sie nur im Speicher während der Sitzung — verwenden Sie den Befehl
**utPLSQL: Clear session connection** (Befehlspalette), um sie zu löschen.

**Akzeptierte Formate:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS-Alias**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Gehärtete Einstellungen:** Die Verbindungseinstellungen sind **`machine`-scoped**; die Erweiterung ist in **nicht vertrauenswürdigen Arbeitsbereichen deaktiviert**; und ein Profilpasswort ist **an seine Verbindung gebunden**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## So funktioniert es

Die Erweiterung verbindet sich direkt mit der Oracle-Datenbank über `node-oracledb`, streamt Testergebnisse in Echtzeit und übersetzt sie in die nativen APIs von VSCode.

Keine temporären Dateien, kein Warten auf die Batch-Ausführung. Ergebnisse erscheinen im
Test Explorer, **sobald jeder Test fertig ist**.

## Konfiguration

| Setting | Default | Beschreibung |
|---|---|---|
| `utplsql.connection` | `""` | Oracle-Verbindung. **Leer lassen** und die Umgebungsvariable `UTPLSQL_CONN` verwenden, um das Speichern des Passworts zu vermeiden. Wenn beide leer sind, fragt die Erweiterung (behält sie nur in der Sitzung). |
| `utplsql.sourcePath` | `install` | Ordner des Produktionscodes (um Coverage Dateien zuzuordnen). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Globs zum Ermitteln der Specs mit `%suite`/`%test`. Wenn Ihre Tests in `.sql` liegen, verwenden Sie `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Language-IDs, die bei Discovery, CodeLens und Dekorationen als PL/SQL gelten. Die Erweiterungen werden aus installierten Erweiterungen und `files.associations` ermittelt; `["plsql"]` vermeidet das Scannen von `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Zusätzliche Versuche bei transienten Datenbank-Discovery-Fehlern (Netzwerk/Timeout). 0 deaktiviert; Authentifizierungs-/Berechtigungsfehler werden nie wiederholt. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL in Sekunden für den In-Memory-Cache der Oracle-Metadaten (`get_suites_info`, Reporter und utPLSQL-Schema-Präfix). 0 deaktiviert den Cache. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Präfix des generierten Testpaketnamens. |
| `utplsql.generate.testPackageSuffix` | `""` | Suffix des generierten Testpaketnamens. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` pro Routine des Produktionspakets. |
| `utplsql.generate.generateComments` | `true` | Fügt jedem generierten `%test` ein `-- TODO` hinzu. |
| `utplsql.showTestDuration` | `false` | Hängt die Dauer des letzten Laufs an die Test-Labels an (z. B. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Schema-Eigentümer der abgedeckten Objekte. Leer = verwendet den Verbindungsbenutzer (Großschreibung). |
| `utplsql.coverage.schemes` | `[]` | Abgedeckte Schemas (`a_coverage_schemes`). Leer = Verbindungsbenutzer (oder `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Objekte, die in die Abdeckung aufgenommen werden, als `OWNER.NAME` (z. B. `["APP.MEIN_PKG"]`). Nützlich für nur dynamisch erreichte Objekte. |
| `utplsql.coverage.excludeObjects` | `[]` | Objekte, die von der Abdeckung ausgeschlossen werden, als `OWNER.NAME` (z. B. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex für Schemas, die in die Abdeckung aufgenommen werden (z. B. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex für Objekte, die in die Abdeckung aufgenommen werden. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex für Schemas, die von der Abdeckung ausgeschlossen werden. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex für Objekte, die von der Abdeckung ausgeschlossen werden (z. B. `^UT_` für das utPLSQL-Framework). |
| `utplsql.coverage.htmlReport` | `false` | Schreibt den HTML-Coverage-Bericht nach `test-results/coverage.html` und bietet nach dem Lauf **Im Browser öffnen** / **In Datei speichern…** an (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Timeout in Minuten für die Testausführung. |
| `utplsql.dbmsOutput` | `false` | Aktiviert `DBMS_OUTPUT` in der Testsitzung. Nützlich zum Debuggen. |
| `utplsql.additionalReporters` | `[]` | Zusätzliche Reporter, die bei jedem Lauf einbezogen werden (z. B. `["ut_coverage_html_reporter"]`). Die Standard-Reporter (documentation, junit) werden immer einbezogen und müssen nicht aufgelistet werden. |
| `utplsql.reporter.clientCharacterSet` | `""` | Client-Charset (`a_client_character_set`) für **Run with Reporter (Export)**. Leer = Standard des Reporters. |
| `utplsql.reporter.colorConsole` | `false` | Aktiviert ANSI-Farbe (`a_color_console`) für textuelle Konsolen-Reporter beim Export. |
| `utplsql.tags` | `""` | utPLSQL-Tag-Ausdruck zum Filtern der ausgeführten Tests (z. B. `fast & !integration`). Leer führt alle aus. |
| `utplsql.run.randomOrder` | `false` | Führt die Tests in zufälliger Reihenfolge aus, um Reihenfolgeabhängigkeiten aufzudecken. |
| `utplsql.run.randomOrderSeed` | `0` | Seed der zufälligen Reihenfolge. `0` = von der Datenbank gewählt (nicht reproduzierbar); > 0 reproduziert dieselbe Reihenfolge. |
| `utplsql.codeLens.enabled` | `true` | Zeigt CodeLens-Schaltflächen zum Ausführen/mit Coverage über `%suite` und `%test`. |
| `utplsql.statusBar.enabled` | `true` | Zeigt den Teststatus in der Statusleiste an. |
| `utplsql.decorations.enabled` | `true` | Zeigt nach der Ausführung Bestanden/Fehlgeschlagen-Dekorationen auf den `%suite`- und `%test`-Zeilen. |
| `utplsql.oraclePoolMin` | `2` | Minimale Verbindungen im Pool des Oracle-Runners (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Maximale Verbindungen im Pool des Oracle-Runners (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Schrittweite beim Erweitern des Pools des Oracle-Runners (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Sekunden zwischen den Health-Checks der Verbindungen im Leerlauf (node-oracledb). `0` = Ping bei jedem Checkout. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Treibermodus: `thin` (reines JavaScript, kein nativer Client) oder `thick` (nutzt den Oracle Instant Client). `thick` nur für Datenbanken mit NNE (Native Network Encryption); erfordert `utplsql.oracleClientLibDir` und ein Neuladen des Fensters. |
| `utplsql.oracleClientLibDir` | `""` | Verzeichnis des Oracle Instant Client. Erforderlich, wenn `utplsql.oracleClientMode` `thick` ist (z. B. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Debug hält nicht am Breakpoint an | Package ohne Debug-Infos kompiliert oder fehlende Debug-Grants | Mit `PLSQL_OPTIMIZE_LEVEL <= 1` kompilieren (oder `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) und `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG` gewähren. Breakpoints in `test_*.pkb` greifen ggf. nicht (utPLSQL führt Tests per dynamischem SQL aus); setzen Sie sie im getesteten Code. |
| `utplsql.oracleClientConfigDir` | `""` | Oracle-Konfigurationsverzeichnis (TNS_ADMIN) mit `sqlnet.ora`/`tnsnames.ora`. Optional; wird nur im Thick-Modus verwendet. |
| `utplsql.connections.tnsAdminPath` | `""` | Verzeichnis mit `tnsnames.ora` zum Auflösen von **TNS-Aliassen im Thin-Treiber**. Reihenfolge: diese Einstellung → user/machine-Wert von `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Baumorganisation: `file` (nach Pfad), `schema` (Schema > Package > Suite > Test) oder `tag` (Tag > Suite > Test). Im `schema`-Modus werden Suiten auch aus der Datenbank (`ut_runner.get_suites_info`, mit Rückfall auf `ALL_OBJECTS`/`ALL_SOURCE`) ermittelt, wenn keine `.pks`-Dateien im Arbeitsbereich liegen — virtuellem URI `utplsql-db:/` (Ausführung und Sprung zum Fehler funktionieren; kein CodeLens/keine Dekorationen). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Glob-Muster zum Extrahieren des Schemas aus dem Pfad. Verwenden Sie `{schema}` als Platzhalter. Im `schema`-Modus definieren die Verzeichnisse unterhalb der Musterbasis (z. B. `db/*`) die in der Datenbank abgefragten Schemas. |
| `utplsql.discovery.source` | `auto` | Quelle des Testbaums im `schema`-Modus: `auto` nutzt die Datenbank-API (`ut_runner.get_suites_info`) und fällt bei Nichtverfügbarkeit auf `ALL_SOURCE`/Dateien zurück; `database` erfordert die API; `file` deaktiviert die Datenbankerkennung. |
| `utplsql.refreshDebounceMs` | `300` | Entprellung (ms), um Watcher-Ereignisse für `.pks`/`.pkb`-Dateien vor dem Aktualisieren des Test Explorers zusammenzufassen. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Zeigt PL/SQL-Kompilierungsfehler aus der Datenbank (`ALL_ERRORS`) als Unterstreichungen im Editor und im Problems-Panel (Quelle „utPLSQL Compilation") an. |
| `utplsql.setupDiagnostics.enabled` | `true` | Zeigt Konfigurationsdiagnosen (Verbindung, Grants, Version) und **Integrität der utPLSQL-Installation** (ungültige Objekte im UT3-Schema, mit „Recompile UT3"-Quick-Fix) mit Quick-Fix-Aktionen. |
| `utplsql.showTagsInTree` | `false` | Hängt die `%tags` jeder Suite/Test als Suffix `[tag1, tag2]` an das Label im Test Explorer an. |
| `utplsql.autoRun` | `off` | Auto-Run beim Speichern (Watch-Modus): `off` oder `onSave` (führt die Suiten der gespeicherten `.pks` erneut aus). |
| `utplsql.autoRunDelayMs` | `500` | Verzögerung (ms) pro Datei beim Auto-Run; schnelles Speichern derselben Datei löst einen Lauf aus. |
| `utplsql.autoRunQueue` | `skip` | Was tun, wenn Auto-Run während eines Laufs ausgelöst wird: `skip` ignoriert, `replace` plant neu. |
| `utplsql.profiles` | `[]` | Gespeicherte Oracle-Verbindungsprofile (Name, Verbindung und Überschreibungen von `sourcePath`/`coverageOwner`/usw.) zum Wechseln zwischen Umgebungen. **Passwörter werden im OS-Schlüsselbund (VS Code SecretStorage) aufbewahrt, nicht in den Einstellungen** — das Feld `connection` speichert nur `user@//host:port/service`. Legacy-Profile mit einem Inline-Passwort werden bei der ersten Verwendung automatisch migriert. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID des aktiven Profils (`utplsql.profiles`). Wenn gesetzt, überschreibt es `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Verfolgt über `V$SQL` ausgeführte Views (boolesche Coverage). Erfordert `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Aktiviert das Debugging von PL/SQL-Tests (`DBMS_DEBUG`). Erfordert `node-oracledb` + Grants. Kompilieren Sie das Ziel-Package mit Debug-Infos (`PLSQL_OPTIMIZE_LEVEL <= 1`) und gewähren Sie `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Hält bei PL/SQL-Ausnahmen während des Debuggens an. |
| `utplsql.debugger.timeoutSeconds` | `300` | Timeout (s) der Debug-Sitzung. |
| `utplsql.debugger.compileOnDebug` | `false` | Kompiliert das Objekt mit Debug-Informationen (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`), bevor die Debug-Sitzung gestartet wird. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Sprache der Laufzeitmeldungen. `auto` folgt VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; sonst en). Deckt die **26 Locales** ab. |

Beispiel (Projekt-`.vscode/settings.json`):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

Und, vor dem Öffnen von VSCode (oder im PowerShell-Profil):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Für Mitwirkende

Erstellen Sie eine `.env`-Datei im Projektstamm (gitignored) mit den Umgebungsvariablen, die von den
Integrationstests verwendet werden:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Verwendung

1. Öffnen Sie das PL/SQL-Projekt (mit den Code- und Testpaketen).
2. Kompilieren Sie Code und Tests in der Datenbank (Oracle-Extension / SQLcl).
3. Öffnen Sie die **Testing**-Ansicht → die Suiten erscheinen.
4. Ausführen:
   - Über **CodeLens** — ▶-Schaltflächen zum Ausführen/mit Coverage über jedem `%suite` und `%test` im Editor.
   - Über den **Einzug** neben jedem Test/jeder Suite, oder
   - Über die **Tastenkürzel** (`Ctrl+Shift+U R` = Alle ausführen, `Ctrl+Shift+U T` = Datei ausführen, usw.), oder
   - die Schaltfläche **Run Tests** der Test-Explorer-Ansicht, oder
   - **Rechtsklick** auf einen Ordner/eine Datei → *utPLSQL: Run tests…* (mit oder ohne Coverage).
5. Nach der Ausführung sehen Sie:
   - **Inline-Dekorationen** (✓/✗/⚠) im Editor neben den Test-Annotationen.
   - **Statusleiste** mit Anzahl bestanden/fehlgeschlagen und Gesamtdauer.
   - **Test Explorer** mit detaillierten Ergebnissen.
6. Verwenden Sie für Coverage das Profil **Run with Coverage** (bzw. den Menüpunkt „mit Coverage").
7. Zum schnellen Wiederholen von Ausführungen:
   - `Ctrl+Shift+U L` — **Rerun Last** (wiederholt die letzte Ausführung, mit oder ohne Coverage).
   - `Ctrl+Shift+U U` — **Run at Cursor** (führt das `%test`/`%suite` unter dem Cursor aus).
   - `Ctrl+Shift+U X` — **Run Failed Only** (führt nur die fehlgeschlagenen Tests aus).
8. Für Diagnosen verwenden Sie `utPLSQL: Show information` in der Palette — zeigt API-/DB-Versionen mit Kopieroption.
9. **utPLSQL: Select additional reporter...** — QuickPick mit den in der Datenbank verfügbaren Reportern.
10. **utPLSQL: Cancel run** — stoppt die laufende Ausführung (`Escape` während der Ausführung).
11. **utPLSQL: Refresh tests** — erzwingt die erneute Ermittlung der `.pks`.

> 💡 **Beim Schreiben von Tests:** der Parser ist token-gesteuert — es genügen `%suite`
> und die `create package`-Deklaration in der Datei sowie jedes `%test` gefolgt von seiner
> `PROCEDURE`. Es gibt keine Anforderung an Leerzeilen.

### Unterstützte Annotationen (v0.10.0+)

Neben `%suite` und `%test` versteht die Ermittlung:

| Annotation | Auswirkung auf den Test Explorer |
|---|---|
| `-- %disabled` | Suite oder Test **erscheint nicht** im Baum (bei der Ermittlung übersprungen) |
| `-- %throws(-20001)` | Markiert, dass der Test Ausnahme 20001 erwartet (`expectedError`-Metadaten) |
| `-- %tags(fast, critical)` | Test-Tags; filtern Sie den Lauf mit der Einstellung `utplsql.tags` (z. B. `fast & !integration`) |
| `-- %displayname(Name)` | Angezeigter benutzerdefinierter Name statt der `%test`-Beschreibung |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Markiert die Suite mit Lifecycle-Hooks (Metadaten) |

Annotationen sind case-insensitiv. Im Suite-Header (zwischen `%suite` und dem
ersten `%test`) gelten sie für die Suite; nach `%test` gelten sie für den Test.

## Befehle

Alle Befehle der Erweiterung (Palette `Ctrl+Shift+P`, Präfix `utPLSQL:`):

| Befehl | Beschreibung | UI-Kürzel |
|---|---|---|
| `utPLSQL: Run all tests` | Führt alle Suiten im Arbeitsbereich aus | ▶-Schaltfläche in der Testing-Ansicht |
| `utPLSQL: Run tests in this file` | Führt die Suiten der aktiven `.pks`/`.pkb`-Datei aus | Rechtsklick → Datei |
| `utPLSQL: Run tests in this file with coverage` | Gleich, mit Coverage-Profil | Rechtsklick → Datei |
| `utPLSQL: Run tests in this folder` | Führt die Suiten des ausgewählten Ordners aus | Rechtsklick → Ordner |
| `utPLSQL: Run tests in this folder with coverage` | Gleich, mit Coverage-Profil | Rechtsklick → Ordner |
| `utPLSQL: Refresh tests` | Erzwingt die erneute Ermittlung der `.pks` | — |
| `utPLSQL: Cancel run` | Stoppt die laufende Ausführung | — |
| `utPLSQL: Show utPLSQL info` | API-/DB-Versionen mit Kopieroption | — |
| `utPLSQL: Select additional reporter...` | QuickPick mit Datenbank-Reportern | — |
| `utPLSQL: Clear session connection` | Entfernt die Verbindung aus dem Sitzungscache | — |
| `utPLSQL: Rerun Last` | Wiederholt die letzte Ausführung | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Führt den Test unter dem Cursor aus | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Führt nur die fehlgeschlagenen Tests erneut aus | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Führt die vollständige Setup-Validierung aus (Verbindung, UT3-Installation) und zeigt die Ergebnisse | — |
| `utPLSQL: Configure connection` | Öffnet die Einstellungen bei `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Kopiert die Coverage-Grants-SQL in die Zwischenablage | — |
| `utPLSQL: Show Test Explorer` | Fokussiert die Testing-Ansicht | — |
| `utPLSQL: Switch connection profile...` | Wechselt das aktive Verbindungsprofil (QuickPick) | Klick auf die Statusleiste (bei aktivem Profil) |
| `utPLSQL: New connection profile...` | Assistent zum Erstellen und Aktivieren eines Profils | — |
| `utPLSQL: Manage connection profiles` | Öffnet die Einstellungen bei `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Importiert Verbindungen aus SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Startet eine Debug-Sitzung des Tests der aktiven Datei | — |
| `utPLSQL: Test am Cursor debuggen` | Startet eine Debug-Sitzung für das `%test`/`%suite` unter dem Cursor | — |
| `utPLSQL: Fehlgeschlagene Tests debuggen` | Startet eine Debug-Sitzung für die im letzten Lauf fehlgeschlagenen Tests (QuickPick bei mehreren) | — |
| `utPLSQL: Letzten Lauf debuggen` | Startet eine Debug-Sitzung des letzten Laufs | — |
| `utPLSQL: Für Debug kompilieren` | Kompiliert das Objekt der ausgewählten Datei/des Ordners mit Debug-Informationen | — |
| `utPLSQL: Anmerkungs-Cache neu aufbauen` | Baut den utPLSQL-Anmerkungs-Cache in der Datenbank neu auf und aktualisiert den Baum | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Wallet-Passwort festlegen` | Setzt/löscht das Wallet-Passwort des aktiven Profils (SecretStorage) | — |
| `utPLSQL: Mit Reporter ausführen (Export)` | Führt die Auswahl mit einem gewählten Reporter aus und schreibt die Ausgabe in Output/Datei (ändert die Ergebnisse nicht) | Test Explorer → menu do item |
| `utPLSQL: Testsuite generieren…` | erzeugt `ut_<Paket>.pks` mit einem `%test` pro Routine aus einer `.pks`/`.pkb` oder einem Datenbankobjekt, mit den `utplsql.generate.*`-Optionen | — |
| `utPLSQL: Zugehörige Tests ausführen` | führt in einer Produktions-`.pks`/`.pkb`/`.sql` die Suites nach der `ut_<Objekt>`-Konvention aus | — |
| `utPLSQL: Coverage umschalten` | Schaltet den Coverage-Modus der Sitzung um (Klick auf die Statusleiste). | — |
| `utPLSQL: Tests nach Tag ausführen...` | Führt die Suites/Tests aus, die den ausgewählten Tags entsprechen (`!tag` schließt aus). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) ist **kein** Palettenbefehl — es ist
> ein interner Quick-Fix der „utPLSQL Setup"-Diagnose (ungültige Objekte im
> utPLSQL-Schema).

## Tastenkürzel

Alle Kürzel verwenden das Präfix `Ctrl+Shift+U` (`Cmd+Shift+U` unter Mac):

| Kürzel | Befehl |
|---|---|
| `Ctrl+Shift+U R` | Alle Tests ausführen |
| `Ctrl+Shift+U T` | Tests in Datei ausführen |
| `Ctrl+Shift+U Shift+T` | Tests in Datei mit Coverage ausführen |
| `Ctrl+Shift+U F` | Tests aktualisieren |
| `Ctrl+Shift+U I` | utPLSQL-Informationen anzeigen |
| `Ctrl+Shift+U C` | Sitzungsverbindung löschen |
| `Ctrl+Shift+U L` | Letzte Ausführung wiederholen |
| `Ctrl+Shift+U U` | Unter dem Cursor ausführen |
| `Ctrl+Shift+U X` | Nur fehlgeschlagene ausführen |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Zugehörige Tests ausführen |
| `Ctrl+Shift+U D` | Test am Cursor debuggen |
| `Ctrl+Shift+U Shift+D` | Fehlgeschlagene Tests debuggen |
| `Escape` | Ausführung abbrechen |

## Testabdeckung (Coverage)

- **Ausgeführte** Zeilen werden im Einzug grün; **nicht ausgeführte** Zeilen rot.
- Der Tab **Test Coverage** zeigt den **Prozentsatz pro Datei/Ordner**.



Die Coverage wird über `ut_coverage_cobertura_reporter` gemeldet. Die Erweiterung ordnet
abgedeckte Objekte automatisch Quelldateien zu — über die Einstellung `utplsql.sourcePath`
und das Schema `utplsql.coverageOwner`. Sie löst Objekte `package`, `package body`, `function`,
`procedure`, `type body`, `trigger` und `view` auf und probiert `.sql`, `.pks`, `.pkb`, `.prc`,
`.fnc`, `.trg`, `.tpb`, `.bdy` und `.typ` unter den Quellordnern aus.

## Reporter

Die Erweiterung bindet immer **zwei** Standard-Reporter ein:
`ut_documentation_reporter` (stdout) und
`ut_junit_reporter` (Ergebnisse → Test Explorer). Der
`ut_coverage_cobertura_reporter` wird **nur beim Lauf mit Coverage** hinzugefügt.

**Dynamische Validierung** — vor der Ausführung mit Coverage fragt die Erweiterung
die Datenbank über `TABLE(ut_runner.get_reporters_list())` ab, um zu überprüfen, ob `UT_COVERAGE_COBERTURA_REPORTER`
existiert. Wenn nicht (z. B. veraltetes
utPLSQL), wird Coverage mit einer Warnung im Output übersprungen. Die Testausführung
wird nie blockiert.

**Zusätzliche feste Reporter** — Einstellung `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Die Standard-Reporter werden automatisch dedupliziert, auch wenn sie
hier aufgelistet sind.

**Flüchtiger Sitzungs-Reporter** — der Befehl **Zusätzlichen Reporter auswählen...** öffnet einen QuickPick mit der dynamischen Liste; der gewählte Reporter wird in der Sitzung gespeichert und **beim nächsten Lauf angewendet**.

## Datenbank-Anforderungen

**Coverage** (immer) — aktiviert den Profiler:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Ohne dies laufen die Tests, aber die Coverage bleibt **leer**.

**Testermittlung in ANDEREN Schemas** (utPLSQL-**Shared**-Installation, z. B. Eigentümer `UT3`):
damit das Framework die Tests der Anwendungsschemas sieht und parst, muss der utPLSQL-Eigentümer
das **Datenbankwörterbuch** dieser Schemas **lesen** können:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **Allein `SELECT ANY DICTIONARY` reicht NICHT** — es braucht die **direkten** Grants auf diesen Views
  (wegen `dbms_assert.sql_object_name` im Definer-Kontext).
- Der utPLSQL-**DDL-Trigger** muss ebenfalls installiert sein (hält den Annotationen-Cache aktuell).
- Überprüfung (als Eigentümer): `SELECT ut_metadata.get_source_view_name FROM dual;` sollte `dba_source` zurückgeben.

> Bei **Per-Schema**-Installationen (utPLSQL im selben Schema wie die Tests) sind diese
> schema-übergreifenden Grants **nicht** erforderlich — das Framework liest seine eigene Quelle.

## Bekannte Einschränkungen

- Die Zuordnung Ergebnis→Test erfolgt über Paketname + Testname/-beschreibung;
  identische Beschreibungen in verschiedenen Paketen können zu Mehrdeutigkeiten führen (der Index ist
  auf das Paket begrenzt, um dies zu minimieren).
- Die Ermittlung liest die `.pks` (Specs); bewahren Sie die `%suite`/`%test`-Annotationen in der Spec auf.

## Fehlerbehebung

| Symptom | Wahrscheinliche Ursache | Lösung |
|---|---|---|
| Suiten erscheinen nicht | Verbindungsproblem | Führen Sie `utPLSQL: Validate setup` für Diagnosen aus |
| Leere Coverage | Fehlendes `GRANT EXECUTE ON DBMS_PROFILER` | Führen Sie die Grants unter [Datenbank-Anforderungen](#datenbank-anforderungen) aus oder verwenden Sie `utPLSQL: Copy coverage grants to clipboard` |
| Leere Coverage | Oracle 12.2+ erfordert zusätzliche Grants | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Kompilierungsfehler ohne Angabe | Code mit PL/SQL-Syntaxfehler | Lassen Sie `utplsql.compilationDiagnostics.enabled` aktiviert (Standard); Fehler aus `ALL_ERRORS` erscheinen nach einem Lauf im Problems-Panel |
| Verbindungsfehler | Fehlerhafter String oder nicht erreichbare DB | Verwenden Sie `utPLSQL: Validate setup` |
| Timeout während der Ausführung | Tests dauern länger als `timeoutMinutes` | Erhöhen Sie `utplsql.timeoutMinutes` |
| `%suite` nicht erkannt | Fehlendes `%suite`/`create package` in der Datei, oder `%test` ohne `PROCEDURE` | Prüfen Sie die Spec; führen Sie `utPLSQL: Refresh tests` aus |
| CodeLens erscheint nicht | `editor.codeLens` deaktiviert oder Konflikt | Aktivieren Sie `"editor.codeLens": true`; prüfen Sie `utplsql.codeLens.enabled` |
| Kürzel funktionieren nicht | Konflikt mit einer anderen Erweiterung oder VSCode-Verknüpfung | Gehen Sie zu Datei → Einstellungen → Tastenkürzel und suchen Sie nach `utplsql`, um neu zu belegen |
| Diagnosen erforderlich | Unklar, was die Erweiterung intern tut | Setzen Sie `UTPLSQL_DEBUG=1` vor dem Start von VSCode für optionale Diagnoseprotokolle (Kontext von Verbindungs-/Ermittlungs-/Coverage-Fehlern) in der Extension-Host-Konsole |

## Hinweis

Dies ist ein unabhängiges Community-Projekt. Es ist nicht mit dem utPLSQL-Framework-Team oder der Oracle Corporation verbunden und wird von ihnen weder unterstützt noch gesponsert. utPLSQL und Oracle sind Marken der jeweiligen Inhaber.

## Unterstützen

Wenn diese Erweiterung dir hilft, kannst du die Wartung mit einem Kaffee unterstützen — völlig optional. ☕

[☕ Spendier mir einen Kaffee](https://buymeacoffee.com/gilclebera)

## Lizenz

MIT © Gil Cleber Barboza

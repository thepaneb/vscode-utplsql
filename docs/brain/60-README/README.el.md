---
tipo: readme
status: ativo
locale: el
titulo: "README (el)"
publicar: README.el.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · **Ελληνικά** · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Εκτελέστε και αποσφαλματώστε δοκιμές **utPLSQL** (Oracle PL/SQL) απευθείας στο VS Code — εγγενές **Test Explorer**, οπτική κάλυψη, αποσφαλματωτής PL/SQL και **απευθείας εκτέλεση Oracle** μέσω `node-oracledb`. Διαθέσιμο σε **26 γλώσσες**· απαιτεί **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer και εκτέλεση

- 🧪 **Εγγενές Test Explorer** — τα suites και τα tests εμφανίζονται στην προβολή testing· εκτέλεση ανά test, suite, αρχείο ή φάκελο.
- 🔍 **CodeLens** — κουμπιά Run/Run with Coverage πάνω από τα `%suite` και `%test` στον editor, χωρίς να φύγετε από τον κώδικά σας.
- 🧬 **Ταυτότητα γλώσσας PL/SQL** — η ανακάλυψη, το CodeLens και οι διακοσμήσεις σέβονται το `utplsql.discovery.languageIds` (προεπιλογή `plsql`, `sql`, `oracle-sql`) και το `files.associations`; λειτουργούν επίσης `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` και προσαρμοσμένες επεκτάσεις.
- ✂️ **Snippets** — snippets `ut-` για τις annotations του utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) και τους βασικούς matchers του `ut.expect`, διαθέσιμα σε `sql` και `plsql`.
- ⌨️ **Συντομεύσεις πληκτρολογίου** — πρόθεμα `Ctrl+Shift+U` + πλήκτρο για τις κύριες εντολές (R = Run All, T = Run File, L = Rerun Last, κ.λπ.).
- 🖱️ **Μενού περιβάλλοντος** — δεξί κλικ σε έναν **φάκελο** ή σε ένα αρχείο **`.pks`/`.pkb`** (στο Explorer ή στον editor) για να εκτελέσετε tests.
- 🔁 **Smart Re-run** — Rerun Last, Run at Cursor, Run Failed Only με μία μόνο συντόμευση.
- 🧩 **Schema-aware tree** — οργάνωση tests ανά Schema > Package > Suite > Test στο Test Explorer.
- 🏷️ **Tags και τυχαία σειρά** — φιλτράρετε τα test με `utplsql.tags` (π.χ. `fast & !integration`) ή την εντολή `utPLSQL: Run Tests by Tag...` (QuickPick πολλαπλής επιλογής· το `!tag` εξαιρεί), και εκτελέστε σε τυχαία σειρά με αναπαραγώγιμο seed (`utplsql.run.randomOrder`).
- 🧭 **Δέντρο ανά tag** — οργανώστε το Test Explorer ως **Tag > Suite > Test** με `utplsql.organization = tag` (ένα suite με πολλά tags εμφανίζεται κάτω από κάθε tag) και εμφανίστε `[tag1, tag2]` στις ετικέτες με `utplsql.showTagsInTree`.
- 🏗️ **Σκελετός σουίτας δοκιμών** — δημιουργεί `ut_<πακέτο>.pks` με ένα `%test` ανά ρουτίνα από `.pks`/`.pkb` ή αντικείμενο βάσης δεδομένων, με τις επιλογές `utplsql.generate.*`.
- ⏱️ **Διάρκεια και διατήρηση** — το αποτέλεσμα της τελευταίας εκτέλεσης (κατάσταση, μήνυμα και διάρκεια ανά δοκιμή) διατηρείται μετά την επαναφόρτωση του χώρου εργασίας· προαιρετικά εμφανίζει `(1.2s)` στις ετικέτες (`utplsql.showTestDuration`).
- 🔗 **Σχετικές δοκιμές** — σε ένα αρχείο παραγωγής `.pks`/`.pkb`/`.sql` εκτελεί τις σουίτες κατά τη σύμβαση `ut_<αντικείμενο>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Αυτόματη εκτέλεση στην αποθήκευση** — επανεκτελέστε τα suites του αποθηκευμένου `.pks` με `utplsql.autoRun = onSave`, με debounce ανά αρχείο (`utplsql.autoRunDelayMs`) και πολιτική ουράς όταν εκτελείται ήδη κάτι (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **Ανακάλυψη DB-first** — χτίστε το δέντρο από το `ut_runner.get_suites_info` και ξαναχτίστε την προσωρινή μνήμη σχολίων από την παλέτα.
- 🌳 **Αργό (lazy) δέντρο δοκιμών** — στη λειτουργία `schema`, τα packages/suites/tests επιλύονται κατά την ανάπτυξη, οπότε τα μεγάλα σχήματα ανοίγουν ακαριαία.
- 📁 **Χώρος εργασίας πολλαπλών ριζών** — κάθε φάκελος του workspace έχει τα δικά του suites, με ανεξάρτητη ανακάλυψη, εκτέλεση και κάλυψη.
- 🚀 **Oracle direct (μέσω node-oracledb)** — streaming σε πραγματικό χρόνο, χωρίς να περιμένετε το τέλος του batch.
- 📜 **Σενάρια SQL** — εκτέλεση του τρέχοντος σεναρίου, ενός αρχείου από τον Explorer ή ολόκληρου φακέλου στο ενεργό προφίλ σύνδεσης (με σεβασμό στο charset, με `DBMS_OUTPUT` και `stopOnError`).

### Κάλυψη

- 📊 **Οπτική κάλυψη** — χρωματισμένα gutters ανά γραμμή (καλυμμένο/μη καλυμμένο) και ποσοστό ανά αρχείο στην καρτέλα **Coverage**.
- 📈 **Κάλυψη εντολών και views** — η καρτέλα Coverage δείχνει το `% των εντολών` (PROCEDURE/FUNCTION) ανά αρχείο και παρακολουθεί τα views που εκτελέστηκαν μέσω `V$SQL`.
- 🎯 **Εύρος κάλυψης** — συμπεριλάβετε/αποκλείστε αντικείμενα και regex schema/αντικειμένου (`utplsql.coverage.*`) για να αφαιρέσετε τον θόρυβο του framework και να προσθέσετε δυναμικά αντικείμενα.
- 🗂️ **Εικονική πηγή από τη βάση** — χωρίς τοπικό αρχείο, το *jump to failure* και η κάλυψη ανοίγουν έγγραφο μόνο για ανάγνωση από το `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **Αναφορά κάλυψης HTML** — με `utplsql.coverage.htmlReport`, η εκτέλεση γράφει `test-results/coverage.html` και προσφέρει **Άνοιγμα στο πρόγραμμα περιήγησης** / **Αποθήκευση σε αρχείο…** χωρίς να μπλοκάρει το Test Explorer.

### Αποσφαλματωτής

- 🐛 **PL/SQL Debug** — breakpoints και βηματική αποσφαλμάτωση utPLSQL tests μέσω `DBMS_DEBUG` (native Debug Adapter)· αποσφαλματώστε **στον κέρσορα**, τα **αποτυχημένα** tests ή την **τελευταία εκτέλεση** από την παλέτα (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Συνδέσεις και ασφάλεια

- 🔌 **Connection profiles** — αποθήκευση και εναλλαγή μεταξύ πολλών περιβαλλόντων (DEV/TEST/PROD) με ρυθμίσεις ανά profile, μέσω status bar ή command palette.
- 🔐 **TNS σε thin + wallet** — το `utplsql.connections.tnsAdminPath` επιλύει aliases του `tnsnames.ora` στον thin driver (fallback σε SQL Developer/`TNS_ADMIN`); το `walletLocation` του προφίλ και το `utPLSQL: Set wallet password` κρατούν τον κωδικό του wallet στο SecretStorage; Το μυστικό του wallet είναι δεσμευμένο στη `connection` του προφίλ· η αλλαγή της το απορρίπτει (τα παλιά μυστικά μεταφέρονται στην πρώτη ανάγνωση).
- ⚡ **Επαυξητική επανευρετηρίαση** — στη λειτουργία file ο watcher κάνει debounce ανά URI και επανευρετηριάζει μόνο τη suite που άλλαξε· tag/schema και ριπές πέφτουν σε full refresh (PRD-103).
- 🧹 **Καθαρισμός αδρανούς pool** — το `utplsql.oraclePoolCloseAfterRun` κλείνει αδρανείς συνδέσεις Oracle pool μετά το τελευταίο run/coverage/export/discovery· απενεργοποιήστε το για να κρατήσετε το pool ζεστό.
- 🪶 **Ελαφριά ενεργοποίηση** — η επέκταση ενεργοποιείται μόνο για PL/SQL workspace· η επικύρωση setup είναι lazy, memoized και δεν ανοίγει ποτέ Oracle κατά την ενεργοποίηση.
- 🔎 **Trace και απόδοση** — opt-in `utplsql.trace` και `utplsql.perf.enabled`/`perf.reportFile` μετρούν discovery, tree build, run, polling και XML parsing· απενεργοποιημένα από προεπιλογή και ποτέ δεν καταγράφουν credentials.
- 🔒 **Ενίσχυση ασφάλειας συνδέσεων** — οι ρυθμίσεις σύνδεσης είναι `machine`-scoped, η επέκταση απενεργοποιείται σε μη αξιόπιστα workspaces και ο κωδικός του προφίλ συνδέεται με τη σύνδεση.
- 🔧 **Διαγνωστικά ρυθμίσεων** — προληπτική επικύρωση σύνδεσης, grants και έκδοσης με quick-fix.

### Αναφορές

- 🧾 **Run with Reporter (Export)** — εκτελεί την επιλογή με οποιονδήποτε reporter της βάσης και γράφει την έξοδο στο Output ή σε αρχείο (`utplsql.reporter.*`), χωρίς να αλλάζει τα αποτελέσματα στο Test Explorer.

### UX και διαγνωστικά

- ✅ **Inline decorations** — εικονίδια ✓/✗/⚠ στον editor μετά την εκτέλεση, με tooltip αποτυχίας και overview ruler.
- 🔬 **Inline diff αναμενόμενου × πραγματικού** — σε αποτυχίες assertion, το Test Explorer δείχνει το **native diff** του VS Code με τις τιμές *Expected*/*Actual* που εξάγονται από το μήνυμα του reporter.
- 📌 **Status Bar** — ένδειξη με πλήθος επιτυχιών/αποτυχιών, διάρκεια και πρόοδο σε πραγματικό χρόνο· κάντε κλικ στον **διακόπτη κάλυψης** για να αλλάξετε τη λειτουργία κάλυψης της συνεδρίας (`utPLSQL: Toggle Coverage`).
- 🎯 **Jump to failure** — άμεση μετάβαση στη γραμμή του assertion που απέτυχε (μέσω του εγγενούς "Go to Error").
- 🧱 **Διαγνωστικά μεταγλώττισης** — μετά από κάθε εκτέλεση, τα σφάλματα μεταγλώττισης PL/SQL (`ALL_ERRORS`) εμφανίζονται στο Problems Panel με source `utPLSQL Compilation` (ρύθμιση `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Πρόοδος και ακύρωση** — οι μεγάλες εκτελέσεις εμφανίζουν ειδοποίηση προόδου με μετρητή και κουμπί *Cancel* (και προαιρετικό `utplsql.timeoutMinutes`).
- 🌍 **i18n — 26 γλώσσες** — το `utplsql.language` ακολουθεί το VSCode (26 τοπικές ρυθμίσεις: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Εγκατάσταση

Η επέκταση μπορεί να εγκατασταθεί με δύο τρόπους:

1. **Από το Marketplace:** αναζητήστε το **utPLSQL Test Runner** στο πάνελ επεκτάσεων του VSCode (`Ctrl+Shift+X`) και κάντε κλικ στο **Install**.
2. **Χειροκίνητα (.vsix):** κατεβάστε το αρχείο `.vsix` της επιθυμητής έκδοσης και εγκαταστήστε το στο VSCode:
   * **Μέσω γραμμής εντολών:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Μέσω διεπαφής:** Ανοίξτε το πάνελ Extensions (`Ctrl+Shift+X`), κάντε κλικ στις τρεις τελείες `...` (πάνω δεξιά) και επιλέξτε **Install from VSIX...**.

## Απαιτήσεις

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** εγκατεστημένο στη βάση Oracle.
- Τίποτα άλλο εκτός από τη βάση — το VSIX περιλαμβάνει ήδη τον thin driver `oracledb` (χωρίς Instant Client).

**Συμβατότητα Oracle / utPLSQL:**

| Oracle | utPLSQL | Σημειώσεις |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Συνιστάται; charset `AL32UTF8`. |
| 12.2 | μόνο v3.1.x | Το v3.2.x δεν μεταγλωττίζεται (`PLS-00222`). Το `WE8DEC` της εικόνας χάνει μη αναπαραστάσιμους χαρακτήρες (π.χ. `€`); ο thin driver αγνοεί το `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |
- **VSCode 1.125+** (Node 24).

Η επέκταση είναι μόνο ο «γραφικός πελάτης» — αυτό που εκτελεί τα tests είναι η βάση απευθείας μέσω node-oracledb.

## Σύνδεση

Η επέκταση χρειάζεται μια συμβολοσειρά σύνδεσης Oracle για να εκτελέσει τα tests. Η επίλυση ακολουθεί αυτή τη σειρά:

1. **Ενεργό profile σύνδεσης** — `utplsql.activeProfile` που δείχνει σε profile του `utplsql.profiles` (υπερισχύει όλων των παρακάτω).
2. **Ρύθμιση `utplsql.connection`** — διαβάζεται από το `settings.json` του project/χρήστη.
3. **Μεταβλητή περιβάλλοντος `UTPLSQL_CONN`** — ορίζεται πριν ανοίξετε το VSCode.
4. **Cache συνόδου** — αν ο χρήστης έχει ήδη πληκτρολογήσει τη σύνδεση μέσω prompt.
5. **Prompt προς τον χρήστη** — ρωτά και τη διατηρεί μόνο στην τρέχουσα σύνοδο.

Τα profiles σύνδεσης (`utplsql.profiles`) μπορούν επίσης να παρακάμψουν τα `sourcePath`, `coverageOwner`, κ.λπ. ανά περιβάλλον — δείτε το `utplsql.activeProfile` στον πίνακα ρυθμίσεων.

⚠️ **Σύσταση ασφαλείας:** η συμβολοσειρά σύνδεσης περιέχει κωδικό πρόσβασης. **ΜΗΝ**
χρησιμοποιείτε τη ρύθμιση `utplsql.connection` σε κοινόχρηστα περιβάλλοντα (το settings.json μπορεί
να είναι versioned ή ορατό σε άλλους). Αντί αυτού, **χρησιμοποιήστε τη μεταβλητή περιβάλλοντος
`UTPLSQL_CONN`**:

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

Αν δεν οριστεί ούτε η ρύθμιση ούτε η env var, η επέκταση ζητά τη σύνδεση και
τη διατηρεί μόνο στη μνήμη κατά τη σύνοδο — χρησιμοποιήστε την εντολή
**utPLSQL: Clear session connection** (command palette) για να την καθαρίσετε.

**Αποδεκτές μορφές:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS alias**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Ενισχυμένες ρυθμίσεις:** οι ρυθμίσεις σύνδεσης είναι **`machine`-scoped**· η επέκταση είναι **απενεργοποιημένη σε μη αξιόπιστα workspaces**· ο κωδικός του profile είναι **συνδεδεμένος με τη σύνδεσή του**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Πώς λειτουργεί

Χωρίς προσωρινά αρχεία, χωρίς αναμονή για το batch. Τα αποτελέσματα εμφανίζονται στο
Test Explorer **καθώς ολοκληρώνεται κάθε test**.

Η επέκταση συνδέεται απευθείας μέσω Oracle, διαβάζει τις αναφορές (JUnit + Coverage) και τις μεταφράζει στα εγγενή APIs του VSCode.

## Ρυθμίσεις

| Ρύθμιση | Προεπιλογή | Περιγραφή |
|---|---|---|
| `utplsql.connection` | `""` | Σύνδεση Oracle. **Αφήστε το κενό** και χρησιμοποιήστε τη μεταβλητή περιβάλλοντος `UTPLSQL_CONN` για να αποφύγετε την αποθήκευση του κωδικού. Αν και τα δύο είναι κενά, η επέκταση ρωτά (το διατηρεί μόνο στη σύνοδο). |
| `utplsql.sourcePath` | `install` | Φάκελος του κώδικα παραγωγής (για την αντιστοίχιση της κάλυψης σε αρχεία). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Globs για την εύρεση των specs με `%suite`/`%test`. Αν τα tests σας είναι σε `.sql`, χρησιμοποιήστε `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Αναγνωριστικά γλώσσας που αντιμετωπίζονται ως PL/SQL στην ανακάλυψη, το CodeLens και τις διακοσμήσεις. Οι επεκτάσεις προκύπτουν από τις εγκατεστημένες επεκτάσεις και το `files.associations`; χρησιμοποιήστε `["plsql"]` για να μην σαρώνετε `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Πρόσθετες προσπάθειες για παροδικά σφάλματα ανακάλυψης (δίκτυο/timeout). 0 απενεργοποιεί· τα σφάλματα ελέγχου ταυτότητας/δικαιωμάτων δεν επαναλαμβάνονται. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL σε δευτερόλεπτα για την προσωρινή μνήμη μεταδεδομένων Oracle (`get_suites_info`, reporters και πρόθεμα σχήματος utPLSQL). 0 απενεργοποιεί την προσωρινή μνήμη. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Πρόθεμα του ονόματος του παραγόμενου πακέτου δοκιμών. |
| `utplsql.generate.testPackageSuffix` | `""` | Επίθεμα του ονόματος του παραγόμενου πακέτου δοκιμών. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` ανά ρουτίνα του πακέτου παραγωγής. |
| `utplsql.generate.generateComments` | `true` | Προσθέτει `-- TODO` σε κάθε παραγόμενο `%test`. |
| `utplsql.showTestDuration` | `false` | Προσθέτει τη διάρκεια της τελευταίας εκτέλεσης στις ετικέτες των δοκιμών (π.χ. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Schema-owner των καλυπτόμενων αντικειμένων. Κενό = χρησιμοποιεί τον χρήστη της σύνδεσης (κεφαλαία). |
| `utplsql.coverage.schemes` | `[]` | Καλυπτόμενα schemas (`a_coverage_schemes`). Κενό = χρήστης σύνδεσης (ή `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Αντικείμενα προς συμπερίληψη στην κάλυψη, ως `OWNER.NAME` (π.χ. `["APP.MY_PKG"]`). Χρήσιμο για αντικείμενα που προσεγγίζονται μόνο δυναμικά. |
| `utplsql.coverage.excludeObjects` | `[]` | Αντικείμενα προς αποκλεισμό από την κάλυψη, ως `OWNER.NAME` (π.χ. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex schemas προς συμπερίληψη στην κάλυψη (π.χ. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex αντικειμένων προς συμπερίληψη στην κάλυψη. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex schemas προς αποκλεισμό από την κάλυψη. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex αντικειμένων προς αποκλεισμό από την κάλυψη (π.χ. `^UT_` για το framework utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Γράφει την αναφορά HTML κάλυψης στο `test-results/coverage.html` και προσφέρει **Άνοιγμα στο πρόγραμμα περιήγησης** / **Αποθήκευση σε αρχείο…** μετά την εκτέλεση (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Χρονικό όριο σε λεπτά για την εκτέλεση των tests. |
| `utplsql.dbmsOutput` | `false` | Ενεργοποιεί το `DBMS_OUTPUT` στη σύνοδο του test. Χρήσιμο για debugging. |
| `utplsql.additionalReporters` | `[]` | Επιπλέον reporters που περιλαμβάνονται σε κάθε εκτέλεση (π.χ. `["ut_coverage_html_reporter"]`). Οι προεπιλεγμένοι (documentation, junit) περιλαμβάνονται πάντα και δεν χρειάζεται να αναφέρονται. |
| `utplsql.reporter.clientCharacterSet` | `""` | Σύνολο χαρακτήρων πελάτη (`a_client_character_set`) για **Run with Reporter (Export)**. Κενό = προεπιλογή του reporter. |
| `utplsql.reporter.colorConsole` | `false` | Ενεργοποιεί ANSI χρώμα (`a_color_console`) για textual console reporters στο export. |
| `utplsql.tags` | `""` | Έκφραση tags του utPLSQL για φιλτράρισμα των test που εκτελούνται (π.χ. `fast & !integration`). Κενό εκτελεί όλα. |
| `utplsql.run.randomOrder` | `false` | Εκτελεί τα test σε τυχαία σειρά για να αποκαλύψει εξαρτήσεις σειράς μεταξύ τους. |
| `utplsql.run.randomOrderSeed` | `0` | Seed της τυχαίας σειράς. `0` = επιλέγεται από τη βάση (μη αναπαραγώγιμο)· > 0 αναπαράγει την ίδια σειρά. |
| `utplsql.codeLens.enabled` | `true` | Εμφανίζει κουμπιά CodeLens Run/Run with Coverage πάνω από τα `%suite` και `%test`. |
| `utplsql.statusBar.enabled` | `true` | Εμφανίζει ένδειξη κατάστασης των tests στη status bar. |
| `utplsql.decorations.enabled` | `true` | Εμφανίζει decorations επιτυχίας/αποτυχίας στις γραμμές `%suite` και `%test` μετά την εκτέλεση. |
| `utplsql.oraclePoolMin` | `2` | Ελάχιστες συνδέσεις που διατηρούνται στο pool του Oracle runner (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Μέγιστες συνδέσεις στο pool του Oracle runner (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Βήμα αύξησης όταν επεκτείνεται το pool του Oracle runner (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Δευτερόλεπτα μεταξύ των ελέγχων υγείας των αδρανών συνδέσεων του pool (node-oracledb). `0` = ping σε κάθε checkout. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Λειτουργία προγράμματος οδήγησης: `thin` (καθαρή JavaScript, χωρίς εγγενή πελάτη) ή `thick` (χρησιμοποιεί το Oracle Instant Client). Χρησιμοποιήστε `thick` μόνο για βάσεις που απαιτούν NNE (Native Network Encryption)· απαιτεί `utplsql.oracleClientLibDir` και επαναφόρτωση του παραθύρου. |
| `utplsql.oracleClientLibDir` | `""` | Κατάλογος του Oracle Instant Client. Απαιτείται όταν το `utplsql.oracleClientMode` είναι `thick` (π.χ. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Το debug δεν σταματά στο σημείο διακοπής | Πακέτο χωρίς πληροφορίες debug ή λείπουν τα δικαιώματα debug | Μεταγλωττίστε με `PLSQL_OPTIMIZE_LEVEL <= 1` (ή `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) και δώστε `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. Τα σημεία διακοπής στο `test_*.pkb` μπορεί να μην πιάνονται (το utPLSQL εκτελεί τα test μέσω δυναμικού SQL)· βάλτε τα στον κώδικα υπό δοκιμή. |
| `utplsql.oracleClientConfigDir` | `""` | Κατάλογος διαμόρφωσης Oracle (TNS_ADMIN) με `sqlnet.ora`/`tnsnames.ora`. Προαιρετικός· χρησιμοποιείται μόνο από τη λειτουργία thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Κατάλογος με `tnsnames.ora` για **ανάλυση TNS aliases στον thin driver**. Σειρά: αυτή η ρύθμιση → τιμή user/machine του `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Οργάνωση δέντρου: `file` (ανά διαδρομή), `schema` (Schema > Package > Suite > Test) ή `tag` (Tag > Suite > Test). Στη λειτουργία `schema` τα suites ανακαλύπτονται επίσης από τη βάση (`ut_runner.get_suites_info`, με εφεδρική χρήση `ALL_OBJECTS`/`ALL_SOURCE`) όταν τα αρχεία `.pks` δεν υπάρχουν στο workspace — με εικονικό URI `utplsql-db:/` (εκτέλεση και μετάβαση στο σφάλμα λειτουργούν· χωρίς CodeLens/decorations). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Glob pattern για την εξαγωγή του schema από τη διαδρομή. Χρησιμοποιήστε το `{schema}` ως placeholder. Στη λειτουργία `schema`, οι κατάλογοι κάτω από τη βάση του pattern (π.χ. `db/*`) ορίζουν τα schemas που ερωτώνται στη βάση. |
| `utplsql.discovery.source` | `auto` | Πηγή του δέντρου στη λειτουργία `schema`: το `auto` χρησιμοποιεί το API της βάσης (`ut_runner.get_suites_info`) και καταφεύγει σε `ALL_SOURCE`/αρχεία όταν δεν είναι διαθέσιμο· το `database` απαιτεί το API· το `file` απενεργοποιεί την ανακάλυψη μέσω βάσης. |
| `utplsql.refreshDebounceMs` | `300` | Debounce (ms) για συγχώνευση συμβάντων του watcher αρχείων `.pks`/`.pkb` πριν από την ανανέωση του Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Εμφανίζει τα σφάλματα μεταγλώττισης PL/SQL από τη βάση δεδομένων (`ALL_ERRORS`) ως υπογραμμίσεις στον editor και στο Problems Panel (πηγή "utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Εμφανίζει διαγνωστικά ρυθμίσεων (σύνδεση, grants, έκδοση) και **ακεραιότητα εγκατάστασης utPLSQL** (άκυρα αντικείμενα στο schema UT3, με quick-fix "Recompile UT3") με ενέργειες quick-fix. |
| `utplsql.showTagsInTree` | `false` | Προσθέτει τις `%tags` κάθε suite/test ως επίθημα `[tag1, tag2]` στην ετικέτα του Test Explorer. |
| `utplsql.autoRun` | `off` | Αυτόματη εκτέλεση κατά την αποθήκευση (λειτουργία watch): `off` ή `onSave` (επανεκτελεί τα suites του αποθηκευμένου `.pks`). |
| `utplsql.autoRunDelayMs` | `500` | Καθυστέρηση (ms) ανά αρχείο για την αυτόματη εκτέλεση· γρήγορες αποθηκεύσεις του ίδιου αρχείου προκαλούν μία εκτέλεση. |
| `utplsql.autoRunQueue` | `skip` | Τι γίνεται όταν η αυτόματη εκτέλεση ενεργοποιηθεί κατά τη διάρκεια εκτέλεσης: `skip` αγνοεί, `replace` επαναπρογραμματίζει. |
| `utplsql.profiles` | `[]` | Αποθηκευμένα profiles σύνδεσης Oracle (όνομα, σύνδεση και παρακάμψεις των `sourcePath`/`coverageOwner`/κ.λπ.) για εναλλαγή μεταξύ περιβαλλόντων. **Οι κωδικοί πρόσβασης τηρούνται στο keychain του λειτουργικού συστήματος (VS Code SecretStorage), όχι στις ρυθμίσεις** — το πεδίο `connection` αποθηκεύει μόνο `user@//host:port/service`. Τα παλαιότερα profiles με ενσωματωμένο κωδικό πρόσβασης μεταφέρονται αυτόματα κατά την πρώτη χρήση. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID του ενεργού profile (`utplsql.profiles`). Όταν ορίζεται, υπερισχύει του `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Παρακολουθεί τα views που εκτελέστηκαν μέσω `V$SQL` (boolean coverage). Απαιτεί `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Ενεργοποιεί την αποσφαλμάτωση PL/SQL tests (`DBMS_DEBUG`). Απαιτεί `node-oracledb` + grants. Μεταγλωττίστε το πακέτο-στόχο με πληροφορίες debug (`PLSQL_OPTIMIZE_LEVEL <= 1`) και δώστε `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Κάνει παύση σε PL/SQL exceptions κατά την αποσφαλμάτωση. |
| `utplsql.debugger.timeoutSeconds` | `300` | Χρονικό όριο (δευτ.) της συνόδου αποσφαλμάτωσης. |
| `utplsql.debugger.compileOnDebug` | `false` | Μεταγλωττίζει το αντικείμενο με πληροφορίες αποσφαλμάτωσης (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) πριν από την έναρξη της συνεδρίας αποσφαλμάτωσης. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Γλώσσα των μηνυμάτων του runtime. Το `auto` ακολουθεί το VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb· διαφορετικά en). Καλύπτει τις **26 τοπικές ρυθμίσεις**. |

Παράδειγμα (`.vscode/settings.json` του project):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

Και, πριν ανοίξετε το VSCode (ή στο προφίλ του PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Για συνεργάτες

Δημιουργήστε ένα αρχείο `.env` στη ρίζα του project (gitignored) με τις μεταβλητές
περιβάλλοντος που χρησιμοποιούν τα integration tests:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Χρήση

1. Ανοίξτε το PL/SQL project (με τον κώδικα και τα test packages).
2. Μεταγλωττίστε τον κώδικα και τα tests στη βάση (Oracle extension / SQLcl).
3. Ανοίξτε την προβολή **Testing** → εμφανίζονται τα suites.
4. Εκτελέστε:
   - Μέσω **CodeLens** — ▶ κουμπιά Run/Run with Coverage πάνω από κάθε `%suite` και `%test` στον editor.
   - Μέσω του **gutter** δίπλα σε κάθε test/suite, ή
   - Μέσω των **συντομεύσεων πληκτρολογίου** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File, κ.λπ.), ή
   - Το κουμπί **Run Tests** της προβολής Test Explorer, ή
   - **Δεξί κλικ** σε φάκελο/αρχείο → *utPLSQL: Run tests…* (με ή χωρίς coverage).
5. Μετά την εκτέλεση, δείτε:
   - **Inline decorations** (✓/✗/⚠) στον editor δίπλα στις σημάνσεις των tests.
   - **Status Bar** με πλήθος επιτυχιών/αποτυχιών και συνολική διάρκεια.
   - **Test Explorer** με αναλυτικά αποτελέσματα.
6. Για κάλυψη, χρησιμοποιήστε το profile **Run with Coverage** (ή το στοιχείο μενού "with coverage").
7. Για γρήγορη επανάληψη εκτελέσεων:
   - `Ctrl+Shift+U L` — **Rerun Last** (επαναλαμβάνει την τελευταία εκτέλεση, με ή χωρίς coverage).
   - `Ctrl+Shift+U U` — **Run at Cursor** (εκτελεί το `%test`/`%suite` κάτω από τον κέρσορα).
   - `Ctrl+Shift+U X` — **Run Failed Only** (εκτελεί μόνο τα tests που απέτυχαν).
8. **Για Oracle direct (streaming):** δεν χρειάζεται τίποτα να εγκατασταθεί — το VSIX περιλαμβάνει ήδη τον thin driver `oracledb`.
9. Για διαγνωστικά, χρησιμοποιήστε το `utPLSQL: Show information` στην palette — δείχνει εκδόσεις API/DB με επιλογή αντιγραφής.
10. **utPLSQL: Select additional reporter...** — QuickPick με τους reporters που είναι διαθέσιμοι στη βάση.
11. **utPLSQL: Cancel run** — σταματά την τρέχουσα εκτέλεση (`Escape` κατά την εκτέλεση).
12. **utPLSQL: Refresh tests** — επιβάλλει εκ νέου εύρεση των `.pks`.

> 💡 **Όταν γράφετε tests:** ο parser βασίζεται σε tokens — αρκεί να υπάρχουν το `%suite`
> και η δήλωση `create package` στο αρχείο, και κάθε `%test` να ακολουθείται από το
> `PROCEDURE` του. Δεν υπάρχει απαίτηση κενής γραμμής.

### Υποστηριζόμενες σημάνσεις (v0.10.0+)

Εκτός από τα `%suite` και `%test`, η εύρεση κατανοεί:

| Σημείωση | Επίπτωση στο Test Explorer |
|---|---|
| `-- %disabled` | Suite ή test **δεν εμφανίζεται** στο δέντρο (παραλείπεται στην εύρεση) |
| `-- %throws(-20001)` | Σημαδεύει ότι το test αναμένει την εξαίρεση 20001 (metadata `expectedError`) |
| `-- %tags(fast, critical)` | Tags του test· φιλτράρετε την εκτέλεση με τη ρύθμιση `utplsql.tags` (π.χ. `fast & !integration`) |
| `-- %displayname(Name)` | Προσαρμοσμένο όνομα που εμφανίζεται αντί για την περιγραφή του `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Σημαδεύει το suite με lifecycle hooks (metadata) |

Οι σημάνσεις δεν κάνουν διάκριση πεζών/κεφαλαίων. Στην κεφαλίδα του suite (μεταξύ `%suite` και του
πρώτου `%test`) ισχύουν για το suite· μετά το `%test`, ισχύουν για το test.

## Εντολές

Όλες οι εντολές της επέκτασης (palette `Ctrl+Shift+P`, πρόθεμα `utPLSQL:`):

| Εντολή | Περιγραφή | Συντόμευση UI |
|---|---|---|
| `utPLSQL: Run all tests` | Εκτελεί όλα τα suites στο workspace | ▶ κουμπί στην προβολή Testing |
| `utPLSQL: Run tests in this file` | Εκτελεί τα suites του ενεργού `.pks`/`.pkb` | Δεξί κλικ → αρχείο |
| `utPLSQL: Run tests in this file with coverage` | Ίδιο, με profile coverage | Δεξί κλικ → αρχείο |
| `utPLSQL: Run tests in this folder` | Εκτελεί τα suites του επιλεγμένου φακέλου | Δεξί κλικ → φάκελος |
| `utPLSQL: Run tests in this folder with coverage` | Ίδιο, με profile coverage | Δεξί κλικ → φάκελος |
| `utPLSQL: Refresh tests` | Επιβάλλει εκ νέου εύρεση των `.pks` | — |
| `utPLSQL: Cancel run` | Σταματά την τρέχουσα εκτέλεση | — |
| `utPLSQL: Show utPLSQL info` | Εκδόσεις API/DB με επιλογή αντιγραφής | — |
| `utPLSQL: Select additional reporter...` | QuickPick με τους reporters της βάσης | — |
| `utPLSQL: Clear session connection` | Αφαιρεί τη σύνδεση από την cache της συνόδου | — |
| `utPLSQL: Rerun Last` | Επαναλαμβάνει την τελευταία εκτέλεση | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Εκτελεί το test κάτω από τον κέρσορα | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Εκτελεί ξανά μόνο τα tests που απέτυχαν | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Εκτελεί πλήρη επικύρωση ρυθμίσεων (σύνδεση, εγκατάσταση UT3) και εμφανίζει τα αποτελέσματα | — |
| `utPLSQL: Configure connection` | Ανοίγει τις ρυθμίσεις στο `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Αντιγράφει το SQL των grants στο πρόχειρο | — |
| `utPLSQL: Show Test Explorer` | Εστιάζει στην προβολή Testing | — |
| `utPLSQL: Switch connection profile...` | Αλλάζει το ενεργό profile σύνδεσης (QuickPick) | Κλικ στη status bar (με ενεργό profile) |
| `utPLSQL: New connection profile...` | Οδηγός για δημιουργία και ενεργοποίηση profile | — |
| `utPLSQL: Manage connection profiles` | Ανοίγει τις ρυθμίσεις στο `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Εισάγει συνδέσεις από το SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Ξεκινά σύνοδο αποσφαλμάτωσης του test στο ενεργό αρχείο | — |
| `utPLSQL: Αναδημιουργία προσωρινής μνήμης σχολίων` | Αναδημιουργεί την προσωρινή μνήμη σχολίων του utPLSQL στη βάση και ανανεώνει το δέντρο | — |
| `utPLSQL: Αποσφαλμάτωση τεστ στον κέρσορα` | Ξεκινά συνεδρία αποσφαλμάτωσης του `%test`/`%suite` κάτω από τον δρομέα | — |
| `utPLSQL: Αποσφαλμάτωση αποτυχημένων τεστ` | Ξεκινά συνεδρία αποσφαλμάτωσης των δοκιμών που απέτυχαν στην τελευταία εκτέλεση (QuickPick αν είναι πολλές) | — |
| `utPLSQL: Αποσφαλμάτωση τελευταίας εκτέλεσης` | Ξεκινά συνεδρία αποσφαλμάτωσης της τελευταίας εκτέλεσης | — |
| `utPLSQL: Μεταγλώττιση για αποσφαλμάτωση` | Μεταγλωττίζει το αντικείμενο του επιλεγμένου αρχείου/φακέλου με πληροφορίες αποσφαλμάτωσης | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Ορισμός κωδικού πορτοφολιού` | Ορίζει/καθαρίζει τον κωδικό wallet του ενεργού προφίλ (SecretStorage) | — |
| `utPLSQL: Εκτέλεση με reporter (εξαγωγή)` | Εκτελεί την επιλογή με επιλεγμένο reporter και γράφει την έξοδο σε Output/αρχείο (δεν αλλάζει τα αποτελέσματα) | Test Explorer → menu do item |
| `utPLSQL: Δημιουργία σουίτας δοκιμών…` | δημιουργεί `ut_<πακέτο>.pks` με ένα `%test` ανά ρουτίνα από `.pks`/`.pkb` ή αντικείμενο βάσης δεδομένων, με τις επιλογές `utplsql.generate.*` | — |
| `utPLSQL: Εκτέλεση σχετικών δοκιμών` | σε ένα αρχείο παραγωγής `.pks`/`.pkb`/`.sql` εκτελεί τις σουίτες κατά τη σύμβαση `ut_<αντικείμενο>` | — |
| `utPLSQL: Εναλλαγή κάλυψης` | Εναλλάσσει τη λειτουργία κάλυψης της συνεδρίας (κλικ στη γραμμή κατάστασης). | — |
| `utPLSQL: Εκτέλεση δοκιμών ανά tag...` | Εκτελεί τις suites/δοκιμές που ταιριάζουν με τα επιλεγμένα tags (`!tag` εξαιρεί). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) **δεν** είναι εντολή palette — είναι
> ένα εσωτερικό quick-fix του διαγνωστικού "utPLSQL Setup" (άκυρα αντικείμενα στο
> schema του utPLSQL).

## Συντομεύσεις πληκτρολογίου

Όλες οι συντομεύσεις χρησιμοποιούν το πρόθεμα `Ctrl+Shift+U` (`Cmd+Shift+U` στο Mac):

| Συντόμευση | Εντολή |
|---|---|
| `Ctrl+Shift+U R` | Εκτέλεση όλων των tests |
| `Ctrl+Shift+U T` | Εκτέλεση tests στο αρχείο |
| `Ctrl+Shift+U Shift+T` | Εκτέλεση tests στο αρχείο με coverage |
| `Ctrl+Shift+U F` | Ανανέωση tests |
| `Ctrl+Shift+U I` | Εμφάνιση πληροφοριών utPLSQL |
| `Ctrl+Shift+U C` | Εκκαθάριση σύνδεσης συνόδου |
| `Ctrl+Shift+U L` | Επανάληψη τελευταίας εκτέλεσης |
| `Ctrl+Shift+U U` | Εκτέλεση στον κέρσορα |
| `Ctrl+Shift+U X` | Εκτέλεση μόνο αποτυχημένων |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Εκτέλεση σχετικών δοκιμών |
| `Ctrl+Shift+U D` | Αποσφαλμάτωση τεστ στον κέρσορα |
| `Ctrl+Shift+U Shift+D` | Αποσφαλμάτωση αποτυχημένων τεστ |
| `Escape` | Ακύρωση εκτέλεσης |

## Κάλυψη

- Οι γραμμές που **εκτελέστηκαν** γίνονται πράσινες στο gutter· οι γραμμές που **δεν εκτελέστηκαν** γίνονται κόκκινες.
- Η καρτέλα **Test Coverage** δείχνει το **ποσοστό ανά αρχείο/φάκελο**.



## Reporters

Η επέκταση περιλαμβάνει πάντα **δύο** προεπιλεγμένους reporters:
`ut_documentation_reporter` (stdout) και
`ut_junit_reporter` (αποτελέσματα → Test Explorer). Ο
`ut_coverage_cobertura_reporter` προστίθεται **μόνο όταν εκτελείται με coverage**.

**Δυναμική επικύρωση** — πριν εκτελέσει με coverage, η επέκταση ερωτά
τη βάση μέσω του `TABLE(ut_runner.get_reporters_list())`. Αν το
`UT_COVERAGE_COBERTURA_REPORTER` δεν υπάρχει στη βάση (π.χ. παλιό
utPLSQL), το coverage παραλείπεται με προειδοποίηση στην έξοδο. Η εκτέλεση
των tests δεν μπλοκάρεται ποτέ.

**Επιπλέον σταθεροί reporters** — ρύθμιση `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Οι προεπιλεγμένοι reporters αφαιρούνται αυτόματα ως διπλότυπα, ακόμη κι αν
αναφέρονται εδώ.

**Πτητικός reporter συνεδρίας** — η εντολή **Επιλογή επιπλέον reporter...** ανοίγει QuickPick με τη λίστα της βάσης· ο επιλεγμένος reporter αποθηκεύεται στη συνεδρία και **εφαρμόζεται στην επόμενη εκτέλεση**.

## Απαιτήσεις βάσης δεδομένων

**Coverage** (πάντα) — ενεργοποιεί τον profiler:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Χωρίς αυτό, τα tests εκτελούνται αλλά το coverage βγαίνει **κενό**.

**Εύρεση tests σε ΑΛΛΑ schemas** (utPLSQL **shared** εγκατάσταση, π.χ. owner `UT3`):
για να δει και να αναλύσει το framework τα tests των schemas εφαρμογών, ο owner του utPLSQL
χρειάζεται να **διαβάζει το λεξικό** αυτών των schemas:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **Μόνο το `SELECT ANY DICTIONARY` ΔΕΝ αρκεί** — χρειάζονται **άμεσα** grants σε αυτά τα views
  (λόγω του `dbms_assert.sql_object_name` σε definer context).
- Πρέπει επίσης να εγκατασταθεί το **DDL trigger** του utPLSQL (κρατά ενημερωμένη την cache των σημάνσεων).
- Επαλήθευση (ως owner): `SELECT ut_metadata.get_source_view_name FROM dual;` πρέπει να επιστρέφει `dba_source`.

> Σε **per-schema** εγκαταστάσεις (utPLSQL στο ίδιο schema με τα tests), αυτά τα cross-schema grants **δεν**
> χρειάζονται — το framework διαβάζει τον δικό του κώδικα.

## Γνωστοί περιορισμοί

- Η αντιστοίχιση αποτέλεσμα→test γίνεται με όνομα package + όνομα/περιγραφή test·
  οι ίδιες περιγραφές σε διαφορετικά packages μπορούν να δημιουργήσουν αμφισημία (το ευρετήριο
  περιορίζεται ανά package για να την ελαχιστοποιεί).
- Η εύρεση διαβάζει τα `.pks` (specs)· κρατήστε τις σημάνσεις `%suite`/`%test` στο spec.

## Αντιμετώπιση προβλημάτων

| Σύμπτωμα | Πιθανή αιτία | Λύση |
|---|---|---|
| Κενό coverage | Λείπει το `GRANT EXECUTE ON DBMS_PROFILER` | Εκτελέστε τα grants στις [Απαιτήσεις βάσης δεδομένων](#απαιτήσεις-βάσης-δεδομένων) ή χρησιμοποιήστε το `utPLSQL: Copy coverage grants to clipboard` |
| Κενό coverage | Το Oracle 12.2+ απαιτεί επιπλέον grants | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Σφάλμα μεταγλώττισης χωρίς ένδειξη | Κώδικας με συντακτικό σφάλμα PL/SQL | Διατηρήστε ενεργοποιημένο το `utplsql.compilationDiagnostics.enabled` (προεπιλογή)· τα σφάλματα από το `ALL_ERRORS` εμφανίζονται στο Problems Panel μετά από μια εκτέλεση |
| Σφάλμα σύνδεσης | Κακοσχηματισμένη συμβολοσειρά ή μη προσβάσιμη βάση | Χρησιμοποιήστε το `utPLSQL: Validate setup` |
| Το `%suite` δεν αναγνωρίζεται | Λείπει το `%suite`/`create package` στο αρχείο ή `%test` χωρίς `PROCEDURE` | Ελέγξτε το spec· εκτελέστε το `utPLSQL: Refresh tests` |
| Το CodeLens δεν εμφανίζεται | `editor.codeLens` απενεργοποιημένο ή σύγκρουση | Ενεργοποιήστε το `"editor.codeLens": true`· ελέγξτε το `utplsql.codeLens.enabled` |
| Οι συντομεύσεις δεν λειτουργούν | Σύγκρουση με άλλη επέκταση ή συντόμευση του VSCode | Πηγαίνετε σε File → Preferences → Keyboard Shortcuts και αναζητήστε το `utplsql` για να το επαναπροσδιορίσετε |
| Χρειάζονται διαγνωστικά | Δεν είναι σαφές τι κάνει εσωτερικά η επέκταση | Ορίστε `UTPLSQL_DEBUG=1` πριν την εκκίνηση του VSCode για προαιρετικά αρχεία καταγραφής διαγνωστικών (πλαίσιο αποτυχιών σύνδεσης/ανακάλυψης/coverage) στην κονσόλα του Extension Host |

## Σημείωση

Αυτό είναι ένα ανεξάρτητο κοινοτικό έργο. Δεν συνδέεται, δεν υποστηρίζεται ούτε χρηματοδοτείται από την ομάδα του πλαισίου utPLSQL ή την Oracle Corporation. Τα utPLSQL και Oracle είναι εμπορικά σήματα των αντίστοιχων κατόχων τους.

## Υποστήριξη

Αν αυτή η επέκταση σας βοηθά, μπορείτε να υποστηρίξετε τη συντήρησή της με έναν καφέ — εντελώς προαιρετικά. ☕

[☕ Κέρασέ με έναν καφέ](https://buymeacoffee.com/gilclebera)

## Άδεια χρήσης

MIT © Gil Cleber Barboza

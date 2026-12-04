---
tipo: readme
status: ativo
locale: hu
titulo: "README (hu)"
publicar: README.hu.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · **Magyar** · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Futtasd és debugold az **utPLSQL** (Oracle PL/SQL) teszteket közvetlenül a VS Code-ban — natív **Test Explorer**, vizuális lefedettség, PL/SQL hibakereső és **közvetlen Oracle-végrehajtás** `node-oracledb`-vel. **26 nyelven** érhető el; **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer és futtatás

- 🧪 **Natív Test Explorer** — a suite-ok és tesztek megjelennek a tesztnézetben; futtathatók teszt, suite, fájl vagy mappa szinten.
- 🔍 **CodeLens** — Run/Run with Coverage gombok a `%suite` és `%test` fölött a szerkesztőben, anélkül hogy elhagynád a kódod.
- 🧬 **PL/SQL nyelvi identitás** — a felderítés, a CodeLens és a díszítések tiszteletben tartják a `utplsql.discovery.languageIds` beállítást (alapértelmezés: `plsql`, `sql`, `oracle-sql`) és a `files.associations` beállítást; a `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` és egyéni kiterjesztések is működnek.
- ✂️ **Snippets** — `ut-` snippetek a utPLSQL annotációkhoz (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) és a fő `ut.expect` matcherekhez, `sql` és `plsql` nyelveken.
- ⌨️ **Billentyűparancsok** — `Ctrl+Shift+U` előtag + billentyű a fő parancsokhoz (R = Run All, T = Run File, L = Rerun Last stb.).
- 🖱️ **Helyi menü** — kattints jobb gombbal egy **mappára** vagy egy **`.pks`/`.pkb`** fájlra (az Explorerben vagy a szerkesztőben) a tesztek futtatásához.
- 🔁 **Okos újrafuttatás** — Rerun Last, Run at Cursor, Run Failed Only egyetlen billentyűparanccsal.
- 🧩 **Séma-tudatos fa** — a tesztek szervezése Séma > Package > Suite > Teszt szerint a Test Explorerben.
- 🏷️ **Tagek és véletlen sorrend** — szűrd a teszteket `utplsql.tags`-szel (pl. `fast & !integration`) vagy a `utPLSQL: Run Tests by Tag...` paranccsal (többszörös kijelölésű QuickPick; a `!tag` kizár), és futtasd véletlen sorrendben reprodukálható seeddel (`utplsql.run.randomOrder`).
- 🧭 **Tag-alapú fa** — rendezd a Test Explorert **Tag > Suite > Test** szerkezetbe a `utplsql.organization = tag` beállítással (a több taggel rendelkező suite minden tag alatt megjelenik), és jelenítsd meg a `[tag1, tag2]` címkéket a `utplsql.showTagsInTree` beállítással.
- 🏗️ **Tesztcsomag-váz** — `ut_<csomag>.pks` fájlt hoz létre rutinonként egy `%test`-tel `.pks`/`.pkb` fájlból vagy adatbázis-objektumból, a `utplsql.generate.*` beállításokkal.
- ⏱️ **Időtartam és megőrzés** — az utolsó futás eredménye (állapot, üzenet és tesztenkénti idő) megmarad a munkaterület újramegnyitása után is; opcionálisan `(1.2s)`-et ír a tesztek címkéjére (`utplsql.showTestDuration`).
- 🔗 **Kapcsolódó tesztek** — éles `.pks`/`.pkb`/`.sql` fájlban a `ut_<objektum>` konvenció szerinti csomagokat futtatja (`Ctrl+Shift+U Shift+R`).
- ♻️ **Automatikus futtatás mentéskor** — futtasd újra a mentett `.pks` suite-jait a `utplsql.autoRun = onSave` beállítással, fájlonkénti debounce-szal (`utplsql.autoRunDelayMs`) és várólista-szabályzattal, ha épp fut egy futtatás (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **DB-first felfedezés** — építsd a fát a `ut_runner.get_suites_info` alapján, és építsd újra a megjegyzés-gyorsítótárat a palettáról.
- 🌳 **Lusta tesztek fája** — `schema` módban a package-ek/suite-ok/tesztek kibontáskor, igény szerint töltődnek, így a nagy sémák azonnal megnyílnak.
- 📁 **Multi-root munkaterület** — minden munkaterület-mappa saját suite-okkal rendelkezik, független felderítéssel, futtatással és lefedettséggel.
- 🚀 **Közvetlen Oracle (node-oracledb segítségével)** — valós idejű adatfolyam, nem kell megvárni a köteg végét.
- 📜 **SQL szkriptek** — az aktuális szkript, egy Explorer-fájl vagy egy teljes mappa futtatása az aktív kapcsolati profilon (charset-helyes, `DBMS_OUTPUT` és `stopOnError` támogatással).

### Lefedettség

- 📊 **Vizuális lefedettség** — színes jelölések a sorok mellett (lefedett/nem lefedett) és fájlonkénti százalék a **Coverage** lapon.
- 📈 **Utasítás- és nézetlefedettség** — a Coverage lap `% of statements` (PROCEDURE/FUNCTION) arányt mutat fájlonként, és a `V$SQL`-lal végrehajtott nézeteket is követi.
- 🎯 **Lefedettségi hatókör** — objektumok és séma/objektum regexek (`utplsql.coverage.*`) bevonása/kizárása a framework zajának eltávolításához és dinamikusan elért objektumok hozzáadásához.
- 🗂️ **Virtuális adatbázis-forrás** — helyi fájl nélkül a *jump to failure* és a lefedettség egy csak olvasható dokumentumot nyit meg az `ALL_SOURCE`-ból (`utplsql-source:/…`).
- 🧾 **HTML lefedettségi jelentés** — a `utplsql.coverage.htmlReport` beállítással a futás a `test-results/coverage.html` fájlba ír, és **Megnyitás böngészőben** / **Mentés fájlba…** lehetőséget kínál a Test Explorer blokkolása nélkül.

### Hibakereső

- 🐛 **PL/SQL-hibakeresés** — töréspontok és lépésenkénti hibakeresés a utPLSQL-tesztekhez `DBMS_DEBUG` segítségével (natív Debug Adapter); keress hibát **a kurzornál**, a **sikertelen** teszteknél vagy a **legutóbbi futtatásnál** a palettáról (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Kapcsolatok és biztonság

- 🔌 **Kapcsolati profilok** — több környezet (DEV/TEST/PROD) mentése és váltása köztük profil-specifikus beállításokkal, az állapotsorból vagy a parancspalettáról.
- 🔐 **TNS thin módban + wallet** — a `utplsql.connections.tnsAdminPath` feloldja a `tnsnames.ora` aliasokat a thin driverben (fallback: SQL Developer/`TNS_ADMIN`); a profil `walletLocation` mezője és a `utPLSQL: Set wallet password` a wallet jelszavát a SecretStorage-ban tartja; A wallet titka a profil `connection` értékéhez van kötve; ennek módosítása eldobja a tárolt jelszót (a régi titkok az első olvasáskor migrálódnak).
- ⚡ **Növekményes újraindexelés** — file módban a watcher URI-nként debounce-ol, és csak a változott suite-ot indexeli újra; a tag/schema és a nagy sorozatok full refresh-re esnek vissza (PRD-103).
- 🧹 **Hibernált pool tisztítása** — a `utplsql.oraclePoolCloseAfterRun` lezárja a tétlen Oracle pool kapcsolatokat az utolsó run/coverage/export/discovery után; kapcsold ki, ha melegen akarod tartani a poolt.
- 🪶 **Könnyű aktiválás** — a kiterjesztés csak PL/SQL workspace-eknél aktiválódik; a setup ellenőrzés lusta, memoizált, és aktiváláskor soha nem nyit Oracle-t.
- 🔎 **Trace és teljesítmény** — opt-in `utplsql.trace` és `utplsql.perf.enabled`/`perf.reportFile` méri a discovery, tree build, run, polling és XML parsing fázisokat; alapból ki, és soha nem naplóz credentialt.
- 🔒 **Kapcsolatok biztonsági megerősítése** — a kapcsolati beállítások `machine`-scopedok, a bővítmény le van tiltva nem megbízható munkaterületeken, és a profil jelszava a kapcsolathoz van kötve.
- 🔧 **Beállítás-diagnosztika** — proaktív ellenőrzés: kapcsolat, jogosultságok és verzió, gyorsjavítással.

### Riportok

- 🧾 **Run with Reporter (Export)** — a kijelölést bármely adatbázis-reporterrel futtatja, és a kimenetet az Outputba vagy fájlba írja (`utplsql.reporter.*`), a Test Explorer eredményeinek megváltoztatása nélkül.

### UX és diagnosztika

- ✅ **Beágyazott dekorációk** — ✓/✗/⚠ ikonok a szerkesztőben a futtatás után, hibaleírással ellátott tooltippel és áttekintő csúszkával (overview ruler).
- 🔬 **Inline elvárt × tényleges diff** — állítási hibáknál a Test Explorer a VS Code **natív diff** nézetét mutatja a reporter üzenetéből kinyert *Expected*/*Actual* értékekkel.
- 📌 **Állapotsor** — mutató a sikeres/sikertelen tesztek számával, időtartammal és valós idejű előrehaladással; kattints a **lefedettség-kapcsolóra** a munkamenet lefedettségi módjának váltásához (`utPLSQL: Toggle Coverage`).
- 🎯 **Ugrás a hibához** — közvetlen navigáció a hibát kiváltó állítás sorához (a natív „Go to Error" segítségével).
- 🧱 **Fordítási diagnosztika** — minden futtatás után a PL/SQL fordítási hibák (`ALL_ERRORS`) megjelennek a Problems Panelben a `utPLSQL Compilation` forrás alatt (`utplsql.compilationDiagnostics.enabled` beállítás).
- ⏳ **Folyamat és megszakítás** — a hosszú futások előrehaladási értesítést mutatnak számlálóval és *Cancel* gombbal (plusz opcionális `utplsql.timeoutMinutes`).
- 🌍 **i18n — 26 nyelv** — a `utplsql.language` követi a VSCode-ot (26 területi beállítás: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Telepítés

A bővítmény kétféleképpen telepíthető:

1. **A Marketplace-ről:** Keress rá a **utPLSQL Test Runner** kifejezésre a VSCode bővítmények paneljén (`Ctrl+Shift+X`), és kattints az **Install** gombra.
2. **Kézzel (.vsix):** Töltsd le a kívánt verzió `.vsix` fájlját, és telepítsd a VSCode-ban:
   * **Parancssorból:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Felületről:** Nyisd meg a Bővítmények panelt (`Ctrl+Shift+X`), kattints a három pontra `...` (jobb felső sarok), és válaszd az **Install from VSIX...** lehetőséget.

## Követelmények

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** telepítve az Oracle adatbázisban.
- Csak az adatbázis kell — a VSIX már tartalmazza a thin `oracledb` illesztőt (Instant Client nélkül).

**Oracle / utPLSQL kompatibilitás:**

| Oracle | utPLSQL | Megjegyzések |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Ajánlott; charset `AL32UTF8`. |
| 12.2 | csak v3.1.x | A v3.2.x nem fordul (`PLS-00222`). A kép `WE8DEC`-je elveszíti a nem ábrázolható karaktereket (pl. `€`); a thin illesztő figyelmen kívül hagyja a `NLS_LANG`-ot. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |
- **VSCode 1.125+** (Node 24).

A bővítmény csupán a „grafikus kliens" — a teszteket ténylegesen az adatbázis futtatja közvetlenül a node-oracledb-n keresztül.

## Kapcsolat

A bővítménynek Oracle kapcsolati sztringre van szüksége a tesztek futtatásához. A feloldás sorrendje a következő:

1. **Aktív kapcsolati profil** — `utplsql.activeProfile` az `utplsql.profiles` egyik profiljára mutat (felülír mindent, ami alatta következik).
2. **`utplsql.connection` beállítás** — a projekt/felhasználó `settings.json` állományából olvasva.
3. **`UTPLSQL_CONN` környezeti változó** — a VSCode elindítása előtt beállítva.
4. **Munkamenet-gyorsítótár** — ha a felhasználó már beírta a kapcsolatot a promptban.
5. **Megkérdezi a felhasználót** — és csak az aktuális munkamenetben őrzi meg.

A kapcsolati profilok (`utplsql.profiles`) környezetenként felülírhatják a `sourcePath`, `coverageOwner` stb. értékeket is — lásd `utplsql.activeProfile` a konfigurációs táblázatban.

⚠️ **Biztonsági javaslat:** a kapcsolati sztring jelszót tartalmaz. **NE** használd a
`utplsql.connection` beállítást megosztott környezetekben (a settings.json verziókezelés alatt
állhat, vagy mások számára látható). Ehelyett **a `UTPLSQL_CONN` környezeti változót használd**:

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

Ha sem a beállítás, sem a környezeti változó nincs definiálva, a bővítmény megkérdezi a
kapcsolatot, és azt csak a memóriában őrzi meg a munkamenet során — a
**utPLSQL: Clear session connection** paranccsal (parancspaletta) törölhető.

**Elfogadott formátumok:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS-alias**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Megerősített beállítások:** a kapcsolati beállítások **`machine`-scoped**; a bővítmény **le van tiltva nem megbízható munkaterületeken**; a profil jelszava **a kapcsolatához van kötve**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Működés

Nincsenek ideiglenes fájlok, nem kell megvárni a köteg végét. Az eredmények a
Test Explorerben **ahogy az egyes tesztek befejeződnek** jelennek meg.

A bővítmény közvetlenül Oracle-on keresztül csatlakozik, beolvassa a riportokat (JUnit + Coverage), és lefordítja azokat a VSCode natív API-jaira.

## Konfiguráció

| Beállítás | Alapértelmezés | Leírás |
|---|---|---|
| `utplsql.connection` | `""` | Oracle-kapcsolat. **Hagyd üresen**, és használd a `UTPLSQL_CONN` környezeti változót, hogy ne tárold a jelszót. Ha mindkettő üres, a bővítmény megkérdezi (csak a munkamenetben őrzi meg). |
| `utplsql.sourcePath` | `install` | Az éles kód mappája (a lefedettség fájlokhoz rendeléséhez). |
| `utplsql.includePatterns` | `["**/*.pks"]` | A `%suite`/`%test` tartalmú specifikációk felderítésére szolgáló globok. Ha a tesztjeid `.sql` fájlokban vannak, használd a `["**/*.sql"]` értéket. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | A felderítés, CodeLens és díszítések során PL/SQL-ként kezelt nyelvi azonosítók. A kiterjesztések a telepített kiterjesztésekből és a `files.associations`-ból származnak; használja a `["plsql"]` értéket a `.sql` vizsgálatának elkerüléséhez. |
| `utplsql.discovery.retryAttempts` | `2` | További próbálkozások átmeneti adatbázis-felderítési hibákhoz (hálózat/timeout). 0 kikapcsolja; a hitelesítési/engedélyhibák soha nem ismétlődnek. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | Az Oracle metaadatok (`get_suites_info`, riporterek és utPLSQL séma-előtag) memóriabeli gyorsítótárának TTL-je másodpercben. 0 kikapcsolja a gyorsítótárat. |
| `utplsql.generate.testPackagePrefix` | `ut_` | A létrehozott tesztcsomag nevének előtagja. |
| `utplsql.generate.testPackageSuffix` | `""` | A létrehozott tesztcsomag nevének utótagja. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | Az éles csomag rutinonként létrehozott `%test` száma. |
| `utplsql.generate.generateComments` | `true` | `-- TODO` megjegyzést fűz minden létrehozott `%test`-hez. |
| `utplsql.showTestDuration` | `false` | A legutóbbi futás idejét fűzi a tesztek címkéjéhez (pl. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | A lefedett objektumok séma-tulajdonosa. Üres = a kapcsolati felhasználó (nagybetűvel). |
| `utplsql.coverage.schemes` | `[]` | Lefedett sémák (`a_coverage_schemes`). Üres = a kapcsolati felhasználó (vagy `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | A lefedésbe felveendő objektumok `OWNER.NAME` formában (pl. `["APP.MY_PKG"]`). Csak dinamikusan elért objektumokhoz hasznos. |
| `utplsql.coverage.excludeObjects` | `[]` | A lefedésből kizárandó objektumok `OWNER.NAME` formában (pl. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | A lefedésbe felveendő sémák regexe (pl. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | A lefedésbe felveendő objektumok regexe. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | A lefedésből kizárandó sémák regexe. |
| `utplsql.coverage.excludeObjectExpr` | `""` | A lefedésből kizárandó objektumok regexe (pl. `^UT_` az utPLSQL frameworkhöz). |
| `utplsql.coverage.htmlReport` | `false` | A HTML lefedettségi jelentést a `test-results/coverage.html` fájlba írja, és a futás után **Megnyitás böngészőben** / **Mentés fájlba…** lehetőséget kínál (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Időtúllépés percben a tesztek futtatásához. |
| `utplsql.dbmsOutput` | `false` | Engedélyezi a `DBMS_OUTPUT` használatát a teszt-munkamenetben. Hasznos hibakereséshez. |
| `utplsql.additionalReporters` | `[]` | További riporterek, amelyek minden futtatáskor bekerülnek (pl. `["ut_coverage_html_reporter"]`). Az alapértelmezettek (documentation, junit) mindig szerepelnek, és nem kell felsorolni őket. |
| `utplsql.reporter.clientCharacterSet` | `""` | Kliens karakterkészlet (`a_client_character_set`) a **Run with Reporter (Export)** művelethez. Üres = a reporter alapértéke. |
| `utplsql.reporter.colorConsole` | `false` | ANSI színt (`a_color_console`) engedélyez a szöveges konzol reportereknél az exportban. |
| `utplsql.tags` | `""` | utPLSQL tagkifejezés a futtatandó tesztek szűréséhez (pl. `fast & !integration`). Üres = mindet futtatja. |
| `utplsql.run.randomOrder` | `false` | Véletlen sorrendben futtatja a teszteket, hogy felfedje a köztük lévő sorrendfüggőségeket. |
| `utplsql.run.randomOrderSeed` | `0` | A véletlen sorrend seedje. `0` = az adatbázis választja (nem reprodukálható); > 0 ugyanazt a sorrendet állítja elő. |
| `utplsql.codeLens.enabled` | `true` | Run/Run with Coverage CodeLens-gombokat jelenít meg a `%suite` és `%test` fölött. |
| `utplsql.statusBar.enabled` | `true` | A tesztek állapotát jelző mutatót jelenít meg az állapotsorban. |
| `utplsql.decorations.enabled` | `true` | Sikeres/sikertelen dekorációkat jelenít meg a `%suite` és `%test` sorokon a futtatás után. |
| `utplsql.oraclePoolMin` | `2` | Az Oracle futtatókészlet (node-oracledb) által fenntartott minimális kapcsolatok száma. |
| `utplsql.oraclePoolMax` | `10` | Az Oracle futtatókészlet (node-oracledb) maximális kapcsolatszáma. |
| `utplsql.oraclePoolIncrement` | `1` | Az Oracle futtatókészlet (node-oracledb) bővítésének lépésköze. |
| `utplsql.oraclePoolPingInterval` | `60` | Az üresjárati készletkapcsolatok állapotellenőrzései közötti másodpercek száma (node-oracledb). `0` = ping minden kivételkor. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Illesztőprogram-mód: `thin` (tiszta JavaScript, natív kliens nélkül) vagy `thick` (az Oracle Instant Clientet használja). A `thick` módot csak NNE-t (Native Network Encryption) igénylő adatbázisokhoz használja; `utplsql.oracleClientLibDir` és az ablak újratöltése szükséges. |
| `utplsql.oracleClientLibDir` | `""` | Az Oracle Instant Client könyvtára. Kötelező, ha az `utplsql.oracleClientMode` értéke `thick` (pl. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| A hibakeresés nem áll meg a törésponton | Csomag hibakeresési info nélkül, vagy hiányzó hibakeresési jogosultságok | Fordítsd `PLSQL_OPTIMIZE_LEVEL <= 1` értékkel (vagy `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`), és adj `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG` jogosultságot. A `test_*.pkb` töréspontok nem biztos, hogy megállnak (az utPLSQL dinamikus SQL-lel futtatja a teszteket); a tesztelt kódba tedd őket. |
| `utplsql.oracleClientConfigDir` | `""` | Oracle konfigurációs könyvtár (TNS_ADMIN) a `sqlnet.ora`/`tnsnames.ora` fájlokkal. Opcionális; csak a thick mód használja. |
| `utplsql.connections.tnsAdminPath` | `""` | `tnsnames.ora` könyvtár a **TNS álnevek feloldásához a thin illesztőben**. Sorrend: ez a beállítás → `sqldeveloper.connections.tnsConfiguration.path` user/machine értéke → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Fa-szervezés: `file` (elérési út szerint), `schema` (Séma > Package > Suite > Teszt) vagy `tag` (Tag > Suite > Test). `schema` módban a suite-ok az adatbázisból is felderítésre kerülnek (`ut_runner.get_suites_info`, `ALL_OBJECTS`/`ALL_SOURCE` visszaeséssel), ha a `.pks` fájlok nincsenek a munkaterületen — virtuális URI-vel `utplsql-db:/` (végrehajtás és ugrás a hibához működik; CodeLens/dekorációk nélkül). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Glob-minta a séma kinyeréséhez az elérési útból. Helyőrzőként a `{schema}` használható. `schema` módban a minta alapja alatti könyvtárak (pl. `db/*`) határozzák meg az adatbázisban lekérdezett sémákat. |
| `utplsql.discovery.source` | `auto` | A fastábla forrása `schema` módban: az `auto` az adatbázis API-t (`ut_runner.get_suites_info`) használja, és elérhetetlenség esetén `ALL_SOURCE`/fájlokra vált; a `database` megköveteli az API-t; a `file` kikapcsolja az adatbázis-felfedezést. |
| `utplsql.refreshDebounceMs` | `300` | Debounce (ms) a `.pks`/`.pkb` fájlfigyelő eseményeinek összevonásához a Test Explorer frissítése előtt. |
| `utplsql.compilationDiagnostics.enabled` | `true` | A PL/SQL fordítási hibákat az adatbázisból (`ALL_ERRORS`) aláhúzásként jeleníti meg a szerkesztőben és a Problems panelben (forrás: „utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Konfigurációs diagnosztikát (kapcsolat, jogosultságok, verzió) és **utPLSQL-telepítési integritást** (érvénytelen objektumok az UT3 sémában, „Recompile UT3" gyorsjavítással) jelenít meg gyorsjavítási műveletekkel. |
| `utplsql.showTagsInTree` | `false` | A `%tags` címkéket `[tag1, tag2]` utótagként fűzi a Test Explorer feliratához minden csomagnál/tesztnél. |
| `utplsql.autoRun` | `off` | Automatikus futtatás mentéskor (watch mód): `off` vagy `onSave` (újrafuttatja a mentett `.pks` suite-jait). |
| `utplsql.autoRunDelayMs` | `500` | Késleltetés (ms) fájlonként az automatikus futtatásnál; egy fájl gyors mentései egyetlen futtatást váltanak ki. |
| `utplsql.autoRunQueue` | `skip` | Mi történjen, ha az automatikus futtatás futás közben indul: `skip` figyelmen kívül hagyja, `replace` újraütemezi. |
| `utplsql.profiles` | `[]` | Mentett Oracle kapcsolati profilok (név, kapcsolat és `sourcePath`/`coverageOwner`/stb. felülírások) a környezetek közötti váltáshoz. **A jelszavak az operációs rendszer kulcstartójában (VS Code SecretStorage) tárolódnak, nem a beállításokban** — a `connection` mező csak a `user@//host:port/service` értéket tárolja. A beágyazott jelszót tartalmazó örökölt profilok az első használatkor automatikusan áttelepítésre kerülnek. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | Az aktív profil azonosítója (`utplsql.profiles`). Ha be van állítva, felülírja a `utplsql.connection` értékét. |
| `utplsql.sqlCoverageEnabled` | `false` | A `V$SQL`-on keresztül végrehajtott nézeteket követi nyomon (boolean lefedettség). `GRANT SELECT ON V$SQL` jogosultságot igényel. |
| `utplsql.debugger.enabled` | `true` | Engedélyezi a PL/SQL-tesztek hibakeresését (`DBMS_DEBUG`). `node-oracledb` + jogosultságok szükségesek. Fordítsd a célcsomagot hibakeresési infóval (`PLSQL_OPTIMIZE_LEVEL <= 1`), és adj `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG` jogosultságot. |
| `utplsql.debugger.stopOnException` | `true` | Megáll a PL/SQL-kivételeknél a hibakeresés során. |
| `utplsql.debugger.timeoutSeconds` | `300` | A hibakeresési munkamenet időtúllépése (másodperc). |
| `utplsql.debugger.compileOnDebug` | `false` | A hibakeresési munkamenet indítása előtt lefordítja az objektumot hibakeresési információkkal (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`). |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | A futásidejű üzenetek nyelve. `auto` esetén a VSCode-ot követi (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; egyébként en). A **26 területi beállítást** fedi le. |

Példa (projekt `.vscode/settings.json`):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

És a VSCode megnyitása előtt (vagy a PowerShell-profilban):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Közreműködőknek

Hozz létre egy `.env` fájlt a projekt gyökerében (gitignored) az integrációs tesztek
által használt környezeti változókkal:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Használat

1. Nyisd meg a PL/SQL projektet (a kódot és a tesztcsomagokat tartalmazót).
2. Fordítsd le a kódot és a teszteket az adatbázisban (Oracle-bővítmény / SQLcl).
3. Nyisd meg a **Testing** nézetet → megjelennek a suite-ok.
4. Futtatás:
   - **CodeLens** segítségével — ▶ Run/Run with Coverage gombok az egyes `%suite` és `%test` fölött a szerkesztőben.
   - az egyes tesztek/suite-ok melletti **sávból** (gutter), vagy
   - a **billentyűparancsokkal** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File stb.), vagy
   - a Test Explorer nézet **Run Tests** gombjával, vagy
   - **jobb gombbal** egy mappára/fájlra kattintva → *utPLSQL: Run tests…* (lefedettséggel vagy anélkül).
5. A futtatás után lásd:
   - **Beágyazott dekorációk** (✓/✗/⚠) a szerkesztőben a tesztannotációk mellett.
   - **Állapotsor** a sikeres/sikertelen tesztek számával és a teljes időtartammal.
   - **Test Explorer** részletes eredményekkel.
6. Lefedettséghez használd a **Run with Coverage** profilt (vagy a „with coverage" menüpontot).
7. Gyors ismétléshez:
   - `Ctrl+Shift+U L` — **Rerun Last** (megismétli az utolsó futtatást, lefedettséggel vagy anélkül).
   - `Ctrl+Shift+U U` — **Run at Cursor** (a kurzor alatti `%test`/`%suite` futtatása).
   - `Ctrl+Shift+U X` — **Run Failed Only** (csak a sikertelen teszteket futtatja).
8. **Közvetlen Oracle (adatfolyam) esetén:** nincs mit telepíteni — a VSIX már tartalmazza a thin `oracledb` illesztőt.
9. Diagnosztikához használd a palettán a `utPLSQL: Show information` parancsot — API/DB-verziókat mutat másolási lehetőséggel.
10. **utPLSQL: Select additional reporter...** — QuickPick az adatbázisban elérhető riporterekkel.
11. **utPLSQL: Cancel run** — leállítja a futó végrehajtást (`Escape` a futtatás alatt).
12. **utPLSQL: Refresh tests** — a `.pks` fájlok újrafelfedezését kényszeríti ki.

> 💡 **Tipp tesztíráskor:** a feldolgozó (parser) token-vezérelt — elég, ha a fájlban van
> `%suite` és a `create package` deklaráció, és minden `%test` után ott van a hozzá tartozó
> `PROCEDURE`. Nincs üres sorra vonatkozó követelmény.

### Támogatott annotációk (v0.10.0+)

A felderítés a `%suite` és `%test` mellett ezeket is érti:

| Annotáció | Hatás a Test Explorerben |
|---|---|
| `-- %disabled` | A suite vagy teszt **nem jelenik meg** a fában (kihagyva a felderítés során) |
| `-- %throws(-20001)` | Jelzi, hogy a teszt a -20001 kivételt várja (`expectedError` metaadat) |
| `-- %tags(fast, critical)` | Teszttagek; a futtatás szűrése a `utplsql.tags` beállítással (pl. `fast & !integration`) |
| `-- %displayname(Name)` | A `%test` leírása helyett megjelenített egyedi név |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Lifecycle-horgokkal jelöli meg a suite-ot (metaadat) |

Az annotációk nem kis- és nagybetű-érzékenyek. A suite fejlécében (a `%suite` és az
első `%test` között) a suite-ra vonatkoznak; a `%test` után a tesztre vonatkoznak.

## Parancsok

A bővítmény összes parancsa (paletta `Ctrl+Shift+P`, előtag `utPLSQL:`):

| Parancs | Leírás | UI-parancsikon |
|---|---|---|
| `utPLSQL: Run all tests` | A munkaterület összes suite-át futtatja | ▶ gomb a Testing nézetben |
| `utPLSQL: Run tests in this file` | Az aktív `.pks`/`.pkb` suite-jait futtatja | Jobb gomb → fájl |
| `utPLSQL: Run tests in this file with coverage` | Ugyanaz, lefedettségi profillal | Jobb gomb → fájl |
| `utPLSQL: Run tests in this folder` | A kiválasztott mappa suite-jait futtatja | Jobb gomb → mappa |
| `utPLSQL: Run tests in this folder with coverage` | Ugyanaz, lefedettségi profillal | Jobb gomb → mappa |
| `utPLSQL: Refresh tests` | A `.pks` fájlok újrafelfedezését kényszeríti ki | — |
| `utPLSQL: Cancel run` | Leállítja a futó végrehajtást | — |
| `utPLSQL: Show utPLSQL info` | API/DB-verziók másolási lehetőséggel | — |
| `utPLSQL: Select additional reporter...` | QuickPick az adatbázis riportereivel | — |
| `utPLSQL: Clear session connection` | Eltávolítja a kapcsolatot a munkamenet-gyorsítótárból | — |
| `utPLSQL: Rerun Last` | Megismétli az utolsó futtatást | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | A kurzor alatti tesztet futtatja | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Csak a sikertelen teszteket futtatja újra | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Teljes beállítás-ellenőrzést futtat (kapcsolat, UT3-telepítés), és megmutatja az eredményt | — |
| `utPLSQL: Configure connection` | Megnyitja a beállításokat a `utplsql.connection` értéknél | — |
| `utPLSQL: Copy coverage grants to clipboard` | A jogosultságok SQL-jét a vágólapra másolja | — |
| `utPLSQL: Show Test Explorer` | A Testing nézetre fókuszál | — |
| `utPLSQL: Switch connection profile...` | Vált az aktív kapcsolati profilra (QuickPick) | Kattintás az állapotsorra (aktív profillal) |
| `utPLSQL: New connection profile...` | Varázsló profil létrehozásához és aktiválásához | — |
| `utPLSQL: Manage connection profiles` | Megnyitja a beállításokat a `utplsql.profiles` értéknél | — |
| `utPLSQL: Import connections from SQL Developer` | Kapcsolatok importálása az SQL Developerből (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Hibakeresési munkamenetet indít az aktív fájlban lévő tesztre | — |
| `utPLSQL: Megjegyzés-gyorsítótár újraépítése` | Újraépíti az utPLSQL megjegyzés-gyorsítótárat az adatbázisban, és frissíti a fát | — |
| `utPLSQL: Teszt hibakeresése a kurzornál` | Debug-munkamenetet indít a kurzor alatti `%test`/`%suite` számára | — |
| `utPLSQL: Sikertelen tesztek hibakeresése` | Debug-munkamenetet indít a legutóbbi futásban megbukott tesztekhez (több esetén QuickPick) | — |
| `utPLSQL: Utolsó futtatás hibakeresése` | Debug-munkamenetet indít a legutóbbi futáshoz | — |
| `utPLSQL: Fordítás hibakereséshez` | A kijelölt fájl/mappa objektumát hibakeresési információkkal fordítja le | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Tárca jelszó beállítása` | Beállítja/törli az aktív profil tárca jelszavát (SecretStorage) | — |
| `utPLSQL: Futtatás reporterrel (export)` | A kijelölést a választott reporterrel futtatja, és Output/fájlba írja (nem módosítja az eredményeket) | Test Explorer → menu do item |
| `utPLSQL: Tesztcsomag létrehozása…` | `ut_<csomag>.pks` fájlt hoz létre rutinonként egy `%test`-tel `.pks`/`.pkb` fájlból vagy adatbázis-objektumból, a `utplsql.generate.*` beállításokkal | — |
| `utPLSQL: Kapcsolódó tesztek futtatása` | éles `.pks`/`.pkb`/`.sql` fájlban a `ut_<objektum>` konvenció szerinti csomagokat futtatja | — |
| `utPLSQL: Lefedettség váltása` | A munkamenet lefedettségi módját váltja (kattintson az állapotsorra). | — |
| `utPLSQL: Tesztek futtatása tag szerint...` | A kiválasztott tageknek megfelelő suite-okat/teszteket futtatja (`!tag` kizár). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) **nem** palettaparancs — ez a
> „utPLSQL Setup" diagnosztika belső gyorsjavítása (érvénytelen objektumok a
> utPLSQL sémában).

## Billentyűparancsok

Minden parancsikon a `Ctrl+Shift+U` előtagot használja (`Cmd+Shift+U` Macen):

| Parancsikon | Parancs |
|---|---|
| `Ctrl+Shift+U R` | Az összes teszt futtatása |
| `Ctrl+Shift+U T` | A fájl tesztjeinek futtatása |
| `Ctrl+Shift+U Shift+T` | A fájl tesztjeinek futtatása lefedettséggel |
| `Ctrl+Shift+U F` | Tesztek frissítése |
| `Ctrl+Shift+U I` | utPLSQL-információ megjelenítése |
| `Ctrl+Shift+U C` | Munkamenet-kapcsolat törlése |
| `Ctrl+Shift+U L` | Az utolsó futtatás megismétlése |
| `Ctrl+Shift+U U` | Futtatás a kurzornál |
| `Ctrl+Shift+U X` | Csak a sikertelenek futtatása |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Kapcsolódó tesztek futtatása |
| `Ctrl+Shift+U D` | Teszt hibakeresése a kurzornál |
| `Ctrl+Shift+U Shift+D` | Sikertelen tesztek hibakeresése |
| `Escape` | Végrehajtás megszakítása |

## Lefedettség

- A **végrehajtott** sorok zöldre váltanak a sávban (gutter); a **nem végrehajtott** sorok pirosra váltanak.
- A **Test Coverage** lap a **fájlonkénti/mappánkénti százalékot** mutatja.



## Riporterek

A bővítmény mindig **két** alapértelmezett riportert tartalmaz:
`ut_documentation_reporter` (stdout) és
`ut_junit_reporter` (eredmények → Test Explorer). A
`ut_coverage_cobertura_reporter` **csak lefedettséggel történő futtatáskor** kerül hozzáadásra.

**Dinamikus ellenőrzés** — a lefedettséggel történő futtatás előtt a bővítmény lekérdezi
az adatbázist a `TABLE(ut_runner.get_reporters_list())` paranccsal. Ha a
`UT_COVERAGE_COBERTURA_REPORTER` nem létezik az adatbázisban (pl. elavult
utPLSQL), a lefedettség figyelmeztetéssel kimarad a kimenetben. A tesztek futtatása
soha nem blokkolódik.

**További rögzített riporterek** — `utplsql.additionalReporters` beállítás:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Az alapértelmezett riporterek automatikusan deduplikálódnak, még akkor is, ha
itt fel vannak sorolva.

**Illékony munkamenet-reporter** — a **További riporter kiválasztása...** parancs QuickPicket nyit az adatbázis listájával; a választott reporter a munkamenetben marad és **a következő futásnál alkalmazódik**.

## Adatbázis-követelmények

**Lefedettség** (mindig) — engedélyezi a profilt:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Enélkül a tesztek futnak, de a lefedettség **üres** lesz.

**Tesztfelderítés MÁS sémákban** (utPLSQL **megosztott** telepítése, pl. `UT3` tulajdonos):
ahhoz, hogy a keretrendszer lássa és feldolgozza az alkalmazássémák tesztjeit, a utPLSQL-tulajdonosnak
**olvasnia kell azok sémáinak adatszótárát**:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **A `SELECT ANY DICTIONARY` önmagában NEM elég** — **közvetlen** jogosultságok kellenek azokon a nézeteken
  (a `dbms_assert.sql_object_name` miatt definer-kontextusban).
- A utPLSQL **DDL-triggerét** is telepíteni kell (naprakészen tartja az annotáció-gyorsítótárat).
- Ellenőrzés (tulajdonosként): a `SELECT ut_metadata.get_source_view_name FROM dual;` parancsnak `dba_source` értéket kell visszaadnia.

> **Sémánkénti** telepítéseknél (a utPLSQL ugyanabban a sémában van, mint a tesztek) ezekre a
> sémák közötti jogosultságokra **nincs** szükség — a keretrendszer a saját forrását olvassa.

## Ismert korlátok

- Az eredmény→teszt hozzárendelés csomagnév + tesztnév/leírás alapján történik;
  az azonos leírások különböző csomagokban kétértelműséget okozhatnak (az index
  csomagonként hatóköri, hogy ezt minimalizálja).
- A felderítés a `.pks` fájlokat (specifikációkat) olvassa; tartsd a `%suite`/`%test` annotációkat a specifikációban.

## Hibaelhárítás

| Tünet | Valószínű ok | Megoldás |
|---|---|---|
| Üres lefedettség | Hiányzó `GRANT EXECUTE ON DBMS_PROFILER` | Futtasd a jogosultságokat az [Adatbázis-követelmények](#adatbázis-követelmények) rész szerint, vagy használd a `utPLSQL: Copy coverage grants to clipboard` parancsot |
| Üres lefedettség | Az Oracle 12.2+ további jogosultságokat igényel | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Fordítási hiba minden jelzés nélkül | PL/SQL szintaktikai hibát tartalmazó kód | Tartsd bekapcsolva a `utplsql.compilationDiagnostics.enabled` beállítást (alapértelmezett); az `ALL_ERRORS` hibái egy futtatás után megjelennek a Problems panelben |
| Kapcsolati hiba | Hibás sztring vagy elérhetetlen adatbázis | Használd a `utPLSQL: Validate setup` parancsot |
| A `%suite` nem kerül felismerésre | Hiányzó `%suite`/`create package` a fájlban, vagy `%test` `PROCEDURE` nélkül | Ellenőrizd a specifikációt; futtasd a `utPLSQL: Refresh tests` parancsot |
| A CodeLens nem jelenik meg | `editor.codeLens` kikapcsolva vagy ütközés | Kapcsold be a `"editor.codeLens": true` értéket; ellenőrizd a `utplsql.codeLens.enabled` beállítást |
| A billentyűparancsok nem működnek | Ütközés másik bővítménnyel vagy VSCode-parancsikonnal | Menj a Fájl → Beállítások → Billentyűparancsok menübe, és keress rá a `utplsql` kifejezésre az újradefiniáláshoz |
| Diagnosztikára van szükség | Nem világos, mit tesz a bővítmény belsőleg | Állítsd be a `UTPLSQL_DEBUG=1` értéket a VSCode indítása előtt az opcionális diagnosztikai naplókhoz (kapcsolati/felderítési/lefedettségi hibák kontextusa) az Extension Host konzoljában |

## Jogi nyilatkozat

Ez egy független közösségi projekt. Nem áll kapcsolatban a utPLSQL keretrendszer csapatával és az Oracle Corporationnel, azok nem támogatják és nem szponzorálják. A utPLSQL és az Oracle a megfelelő tulajdonosok védjegyei.

## Támogatás

Ha ez a kiegészítő segít neked, egy kávéval támogathatod a karbantartását — teljesen opcionális. ☕

[☕ Hívj meg egy kávéra](https://buymeacoffee.com/gilclebera)

## Licenc

MIT © Gil Cleber Barboza

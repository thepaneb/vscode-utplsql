---
tipo: readme
status: ativo
locale: id
titulo: "README (id)"
publicar: README.id.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · **Bahasa Indonesia** · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Jalankan dan debug pengujian **utPLSQL** (Oracle PL/SQL) langsung di VS Code — **Test Explorer** native, cakupan visual, debugger PL/SQL, dan eksekusi **langsung Oracle** via `node-oracledb`. Tersedia dalam **26 bahasa**; memerlukan **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer dan eksekusi

- 🧪 **Test Explorer asli** — suite dan pengujian muncul di tampilan testing; jalankan per pengujian, suite, file, atau folder.
- 🔍 **CodeLens** — tombol Run/Run with Coverage di atas `%suite` dan `%test` di editor, tanpa meninggalkan kode Anda.
- 🧬 **Identitas bahasa PL/SQL** — penemuan, CodeLens, dan dekorasi menghormati `utplsql.discovery.languageIds` (default `plsql`, `sql`, `oracle-sql`) dan `files.associations`; `.pls`, `.plb`, `.tps`, `.tpb`, `.vw`, dan ekstensi kustom juga berfungsi.
- ✂️ **Snippet** — snippet `ut-` untuk anotasi utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) dan matcher `ut.expect` utama, tersedia di `sql` dan `plsql`.
- ⌨️ **Pintasan keyboard** — prefiks `Ctrl+Shift+U` + tombol untuk perintah utama (R = Run All, T = Run File, L = Rerun Last, dll.).
- 🖱️ **Menu konteks** — klik kanan pada **folder** atau file **`.pks`/`.pkb`** (di Explorer atau di editor) untuk menjalankan pengujian.
- 🔁 **Smart Re-run** — Rerun Last, Run at Cursor, Run Failed Only dengan satu pintasan.
- 🧩 **Pohon sadar-schema** — atur pengujian berdasarkan Schema > Package > Suite > Test di Test Explorer.
- 🏷️ **Tag dan urutan acak** — filter pengujian dengan `utplsql.tags` (mis. `fast & !integration`) atau perintah `utPLSQL: Run Tests by Tag...` (QuickPick pilih-banyak; `!tag` mengecualikan) dan jalankan dalam urutan acak dengan seed yang dapat direproduksi (`utplsql.run.randomOrder`).
- 🧭 **Pohon berbasis tag** — atur Test Explorer sebagai **Tag > Suite > Test** dengan `utplsql.organization = tag` (suite dengan beberapa tag muncul di bawah setiap tag) dan tampilkan `[tag1, tag2]` pada label dengan `utplsql.showTagsInTree`.
- 🏗️ **Kerangka rangkaian pengujian** — menghasilkan `ut_<paket>.pks` dengan satu `%test` per rutin dari `.pks`/`.pkb` atau objek basis data, dengan opsi `utplsql.generate.*`.
- ⏱️ **Durasi dan persistensi** — hasil eksekusi terakhir (status, pesan, dan durasi per pengujian) bertahan setelah workspace dibuka ulang; secara opsional menampilkan `(1.2s)` pada label pengujian (`utplsql.showTestDuration`).
- 🔗 **Pengujian terkait** — pada `.pks`/`.pkb`/`.sql` produksi, menjalankan rangkaian sesuai konvensi `ut_<objek>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Jalankan otomatis saat menyimpan** — jalankan ulang suite dari `.pks` yang disimpan dengan `utplsql.autoRun = onSave`, dengan debounce per file (`utplsql.autoRunDelayMs`) dan kebijakan antrean saat ada eksekusi berjalan (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **Penemuan DB-first** — bangun pohon dari `ut_runner.get_suites_info` dan bangun ulang cache anotasi dari palet.
- 🌳 **Pohon tes malas (lazy)** — dalam mode `schema`, package/suite/tes diurai saat diperluas, sehingga skema besar terbuka seketika.
- 📁 **Workspace multi-root** — setiap folder workspace memiliki suite sendiri, dengan penemuan, eksekusi, dan cakupan yang independen.
- 🚀 **Oracle langsung (via node-oracledb)** — streaming waktu nyata, tanpa menunggu batch selesai.
- 📜 **Skrip SQL** — jalankan skrip saat ini, file dari Explorer, atau seluruh folder pada profil koneksi aktif (mengikuti charset, dengan `DBMS_OUTPUT` dan `stopOnError`).

### Cakupan

- 📊 **Cakupan visual** — gutter berwarna per baris (tercakup/tidak tercakup) dan persentase per file di tab **Coverage**.
- 📈 **Cakupan pernyataan dan view** — tab Coverage menampilkan `% pernyataan` (PROCEDURE/FUNCTION) per file dan melacak view yang dieksekusi melalui `V$SQL`.
- 🎯 **Lingkup cakupan** — sertakan/kecualikan objek dan regex schema/objek (`utplsql.coverage.*`) untuk menghilangkan noise framework dan menambahkan objek yang dijangkau secara dinamis.
- 🗂️ **Sumber basis data virtual** — tanpa file lokal, *jump to failure* dan cakupan membuka dokumen hanya-baca dari `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **Laporan HTML cakupan** — dengan `utplsql.coverage.htmlReport`, run menulis `test-results/coverage.html` dan menawarkan **Buka di browser** / **Simpan ke file…** tanpa memblokir Test Explorer.

### Debugger

- 🐛 **Debug PL/SQL** — breakpoint dan debugging langkah demi langkah untuk pengujian utPLSQL melalui `DBMS_DEBUG` (Debug Adapter asli); debug **di kursor**, pengujian yang **gagal**, atau **eksekusi terakhir** dari palet (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Koneksi dan keamanan

- 🔌 **Profil koneksi** — simpan dan beralih antar beberapa lingkungan (DEV/TEST/PROD) dengan pengaturan per profil, melalui bilah status atau palet perintah.
- 🔐 **TNS di thin + wallet** — `utplsql.connections.tnsAdminPath` menyelesaikan alias `tnsnames.ora` di driver thin (fallback ke SQL Developer/`TNS_ADMIN`); `walletLocation` profil dan `utPLSQL: Set wallet password` menyimpan sandi wallet di SecretStorage; Rahasia wallet terikat ke `connection` profil; mengubahnya membuang kata sandi tersimpan (rahasia lama dimigrasikan saat pertama dibaca).
- ⚡ **Reindex bertahap** — dalam mode file, watcher melakukan debounce per URI dan hanya mengindeks ulang suite yang berubah; tag/schema dan burst jatuh ke full refresh (PRD-103).
- 🧹 **Pembersihan pool idle** — `utplsql.oraclePoolCloseAfterRun` menutup koneksi pool Oracle yang idle setelah run/coverage/export/discovery terakhir; nonaktifkan untuk menjaga pool tetap hangat.
- 🪶 **Aktivasi ringan** — ekstensi hanya aktif untuk workspace PL/SQL; validasi setup bersifat lazy, memoized, dan tidak pernah membuka Oracle saat aktivasi.
- 🔎 **Trace dan performa** — `utplsql.trace` dan `utplsql.perf.enabled`/`perf.reportFile` (opt-in) mengukur discovery, tree build, run, polling, dan XML parsing; nonaktif secara default dan tidak pernah mencatat kredensial.
- 🔒 **Pengerasan keamanan koneksi** — setelan koneksi kini `machine`-scoped, ekstensi dinonaktifkan di workspace yang tidak tepercaya, dan sandi profil terikat pada koneksi.
- 🔧 **Diagnostik pengaturan** — validasi proaktif terhadap koneksi, grant, dan versi dengan quick-fix.

### Laporan

- 🧾 **Run with Reporter (Export)** — menjalankan pilihan dengan reporter basis data mana pun dan menulis keluaran ke Output atau file (`utplsql.reporter.*`), tanpa mengubah hasil di Test Explorer.

### UX dan diagnostik

- ✅ **Dekorasi inline** — ikon ✓/✗/⚠ di editor setelah eksekusi, dengan tooltip kegagalan dan overview ruler.
- 🔬 **Diff inline ekspektasi × aktual** — saat assertion gagal, Test Explorer menampilkan **diff asli** VS Code dengan nilai *Expected*/*Actual* yang diekstrak dari pesan reporter.
- 📌 **Status Bar** — indikator dengan jumlah lolos/gagal, durasi, dan progres waktu nyata; klik **toggle cakupan** untuk beralih mode cakupan sesi (`utPLSQL: Toggle Coverage`).
- 🎯 **Langsung ke kegagalan** — navigasi langsung ke baris asersi yang gagal (melalui "Go to Error" asli).
- 🧱 **Diagnostik kompilasi** — setelah setiap eksekusi, kesalahan kompilasi PL/SQL (`ALL_ERRORS`) muncul di Problems Panel dengan source `utPLSQL Compilation` (setelan `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Progres dan pembatalan** — eksekusi panjang menampilkan notifikasi progres dengan jumlah dan tombol *Cancel* (plus `utplsql.timeoutMinutes` opsional).
- 🌍 **i18n — 26 bahasa** — `utplsql.language` mengikuti VSCode (26 locale: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Instalasi

Ekstensi dapat diinstal dengan dua cara:

1. **Dari Marketplace:** cari **utPLSQL Test Runner** di panel ekstensi VSCode (`Ctrl+Shift+X`) lalu klik **Install**.
2. **Manual (.vsix):** unduh file `.vsix` dari versi yang diinginkan lalu instal di VSCode:
   * **Melalui Baris Perintah:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Melalui Antarmuka:** buka panel Ekstensi (`Ctrl+Shift+X`), klik tiga titik `...` (pojok kanan atas) lalu pilih **Install from VSIX...**.

## Persyaratan

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** terinstal di database Oracle.
- Hanya perlu database — VSIX sudah menyertakan driver tipis `oracledb` (tanpa Instant Client).

**Kompatibilitas Oracle / utPLSQL:**

| Oracle | utPLSQL | Catatan |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Disarankan; charset `AL32UTF8`. |
| 12.2 | hanya v3.1.x | v3.2.x tidak dapat dikompilasi (`PLS-00222`). `WE8DEC` pada image kehilangan karakter yang tidak dapat direpresentasikan (mis. `€`); driver tipis mengabaikan `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |
- **VSCode 1.125+** (Node 24).

Ekstensi hanyalah "klien grafis" — yang menjalankan pengujian adalah database langsung via node-oracledb.

## Koneksi

Ekstensi membutuhkan string koneksi Oracle untuk menjalankan pengujian. Resolusi mengikuti urutan berikut:

1. **Profil koneksi aktif** — `utplsql.activeProfile` yang menunjuk ke profil di `utplsql.profiles` (menimpa semua yang di bawah).
2. **Pengaturan `utplsql.connection`** — dibaca dari `settings.json` proyek/pengguna.
3. **Variabel lingkungan `UTPLSQL_CONN`** — diatur sebelum membuka VSCode.
4. **Cache sesi** — jika pengguna sudah mengetik koneksi melalui prompt.
5. **Prompt kepada pengguna** — bertanya dan menyimpannya hanya di sesi saat ini.

Profil koneksi (`utplsql.profiles`) juga dapat menimpa `sourcePath`, `coverageOwner` dll. per lingkungan — lihat `utplsql.activeProfile` di tabel konfigurasi.

⚠️ **Rekomendasi keamanan:** string koneksi berisi kata sandi. **JANGAN** gunakan
pengaturan `utplsql.connection` di lingkungan bersama (settings.json dapat dikelola versinya
atau terlihat oleh orang lain). Sebagai gantinya, **gunakan variabel lingkungan `UTPLSQL_CONN`**:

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

Jika pengaturan maupun variabel lingkungan tidak ditentukan, ekstensi akan bertanya tentang
koneksi dan menyimpannya hanya di memori selama sesi — gunakan perintah
**utPLSQL: Clear session connection** (palet perintah) untuk menghapusnya.

**Format yang diterima:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS alias**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Setelan yang diperketat:** setelan koneksi bersifat **`machine`-scoped**; ekstensi **dinonaktifkan di workspace yang tidak tepercaya**; kata sandi profil **terikat pada koneksinya**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Cara kerja

Tanpa file sementara, tanpa menunggu batch. Hasil muncul di
Test Explorer **begitu setiap pengujian selesai**.

Ekstensi terhubung langsung ke Oracle, membaca laporan (JUnit + Coverage) lalu menerjemahkannya ke API asli VSCode.

## Konfigurasi

| Pengaturan | Default | Deskripsi |
|---|---|---|
| `utplsql.connection` | `""` | Koneksi Oracle. **Biarkan kosong** dan gunakan variabel lingkungan `UTPLSQL_CONN` untuk menghindari penyimpanan kata sandi. Jika keduanya kosong, ekstensi akan bertanya (hanya menyimpannya di sesi). |
| `utplsql.sourcePath` | `install` | Folder kode produksi (untuk memetakan coverage ke file). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Glob untuk menemukan spec dengan `%suite`/`%test`. Jika pengujian Anda di `.sql`, gunakan `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Language ID yang diperlakukan sebagai PL/SQL dalam penemuan, CodeLens, dan dekorasi. Ekstensi diambil dari ekstensi terpasang dan `files.associations`; gunakan `["plsql"]` agar tidak memindai `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Percobaan tambahan untuk kegagalan penemuan database sementara (jaringan/timeout). 0 menonaktifkan; kesalahan autentikasi/izin tidak pernah diulang. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL dalam detik untuk cache memori metadata Oracle (`get_suites_info`, reporter, dan awalan skema utPLSQL). 0 menonaktifkan cache. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Prefiks nama paket pengujian yang dihasilkan. |
| `utplsql.generate.testPackageSuffix` | `""` | Sufiks nama paket pengujian yang dihasilkan. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` yang dihasilkan per rutin paket produksi. |
| `utplsql.generate.generateComments` | `true` | Menambahkan `-- TODO` pada setiap `%test` yang dihasilkan. |
| `utplsql.showTestDuration` | `false` | Menambahkan durasi eksekusi terakhir ke label pengujian (mis. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Pemilik schema dari objek yang dicakup. Kosong = memakai user koneksi (huruf besar). |
| `utplsql.coverage.schemes` | `[]` | Schema yang dicakup (`a_coverage_schemes`). Kosong = user koneksi (atau `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Objek yang disertakan dalam cakupan, sebagai `OWNER.NAME` (mis. `["APP.MY_PKG"]`). Berguna untuk objek yang hanya dijangkau secara dinamis. |
| `utplsql.coverage.excludeObjects` | `[]` | Objek yang dikecualikan dari cakupan, sebagai `OWNER.NAME` (mis. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex schema yang disertakan dalam cakupan (mis. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex objek yang disertakan dalam cakupan. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex schema yang dikecualikan dari cakupan. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex objek yang dikecualikan dari cakupan (mis. `^UT_` untuk framework utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Menulis laporan HTML cakupan ke `test-results/coverage.html` dan menawarkan **Buka di browser** / **Simpan ke file…** setelah run (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Batas waktu (timeout) dalam menit untuk eksekusi pengujian. |
| `utplsql.dbmsOutput` | `false` | Mengaktifkan `DBMS_OUTPUT` di sesi pengujian. Berguna untuk debugging. |
| `utplsql.additionalReporters` | `[]` | Reporter tambahan yang disertakan pada setiap eksekusi (mis. `["ut_coverage_html_reporter"]`). Default (documentation, junit) selalu disertakan dan tidak perlu didaftarkan. |
| `utplsql.reporter.clientCharacterSet` | `""` | Charset klien (`a_client_character_set`) untuk **Run with Reporter (Export)**. Kosong = default reporter. |
| `utplsql.reporter.colorConsole` | `false` | Mengaktifkan warna ANSI (`a_color_console`) untuk reporter konsol teks saat ekspor. |
| `utplsql.tags` | `""` | Ekspresi tag utPLSQL untuk memfilter pengujian mana yang dijalankan (mis. `fast & !integration`). Kosong menjalankan semua. |
| `utplsql.run.randomOrder` | `false` | Menjalankan pengujian dalam urutan acak untuk mengungkap dependensi urutan di antara pengujian. |
| `utplsql.run.randomOrderSeed` | `0` | Seed urutan acak. `0` = dipilih basis data (tidak dapat direproduksi); > 0 mereproduksi urutan yang sama. |
| `utplsql.codeLens.enabled` | `true` | Menampilkan tombol CodeLens Run/Run with Coverage di atas `%suite` dan `%test`. |
| `utplsql.statusBar.enabled` | `true` | Menampilkan indikator status pengujian di bilah status. |
| `utplsql.decorations.enabled` | `true` | Menampilkan dekorasi lolos/gagal pada baris `%suite` dan `%test` setelah eksekusi. |
| `utplsql.oraclePoolMin` | `2` | Jumlah minimum koneksi yang disimpan di pool runner Oracle (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Jumlah maksimum koneksi di pool runner Oracle (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Kenaikan saat memperluas pool runner Oracle (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Detik antara pemeriksaan kesehatan koneksi idle di pool (node-oracledb). `0` = ping pada setiap checkout. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Mode driver: `thin` (JavaScript murni, tanpa klien native) atau `thick` (memakai Oracle Instant Client). Gunakan `thick` hanya untuk database yang memerlukan NNE (Native Network Encryption); perlu `utplsql.oracleClientLibDir` dan memuat ulang jendela. |
| `utplsql.oracleClientLibDir` | `""` | Direktori Oracle Instant Client. Wajib saat `utplsql.oracleClientMode` bernilai `thick` (mis. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Debug tidak berhenti di breakpoint | Paket tanpa info debug atau grant debug tidak ada | Kompilasi dengan `PLSQL_OPTIMIZE_LEVEL <= 1` (atau `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) dan berikan `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. Breakpoint di `test_*.pkb` mungkin tidak berhenti (utPLSQL menjalankan test via SQL dinamis); pasang di kode yang diuji. |
| `utplsql.oracleClientConfigDir` | `""` | Direktori konfigurasi Oracle (TNS_ADMIN) berisi `sqlnet.ora`/`tnsnames.ora`. Opsional; hanya dipakai oleh mode thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Direktori dengan `tnsnames.ora` untuk **menyelesaikan alias TNS di driver thin**. Urutan: setelan ini → nilai user/machine `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Organisasi pohon: `file` (berdasarkan path), `schema` (Schema > Package > Suite > Test) atau `tag` (Tag > Suite > Test). Pada mode `schema`, suite juga ditemukan dari database (`ut_runner.get_suites_info`, dengan fallback ke `ALL_OBJECTS`/`ALL_SOURCE`) ketika file `.pks` tidak ada di workspace — URI virtual `utplsql-db:/` (eksekusi dan lompat ke kegagalan berfungsi; tanpa CodeLens/dekorasi). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Pola glob untuk mengekstrak schema dari path. Gunakan `{schema}` sebagai placeholder. Pada mode `schema`, direktori di bawah basis pola (mis. `db/*`) menentukan schema yang ditanyakan di database. |
| `utplsql.discovery.source` | `auto` | Sumber pohon pengujian pada mode `schema`: `auto` memakai API basis data (`ut_runner.get_suites_info`) dan beralih ke `ALL_SOURCE`/file bila tidak tersedia; `database` mewajibkan API; `file` menonaktifkan penemuan via basis data. |
| `utplsql.refreshDebounceMs` | `300` | Debounce (ms) untuk menggabungkan peristiwa watcher file `.pks`/`.pkb` sebelum menyegarkan Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Menampilkan error kompilasi PL/SQL dari database (`ALL_ERRORS`) sebagai garis bawah di editor dan di Problems Panel (sumber "utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Menampilkan diagnostik konfigurasi (koneksi, grant, versi) serta **integritas instalasi utPLSQL** (objek tidak valid di schema UT3, dengan quick-fix "Recompile UT3") beserta aksi quick-fix. |
| `utplsql.showTagsInTree` | `false` | Menambahkan `%tags` setiap suite/tes sebagai sufiks `[tag1, tag2]` pada label Test Explorer. |
| `utplsql.autoRun` | `off` | Jalankan otomatis saat menyimpan (mode watch): `off` atau `onSave` (menjalankan ulang suite dari `.pks` yang disimpan). |
| `utplsql.autoRunDelayMs` | `500` | Tunda (ms) per file untuk jalankan otomatis; penyimpanan cepat file yang sama memicu satu eksekusi. |
| `utplsql.autoRunQueue` | `skip` | Apa yang dilakukan saat jalankan otomatis dipicu selama eksekusi: `skip` mengabaikan, `replace` menjadwalkan ulang. |
| `utplsql.profiles` | `[]` | Profil koneksi Oracle yang tersimpan (nama, koneksi, dan penimpaan `sourcePath`/`coverageOwner`/dll.) untuk berpindah antar lingkungan. **Kata sandi disimpan di keychain OS (VS Code SecretStorage), bukan di pengaturan** — kolom `connection` hanya menyimpan `user@//host:port/service`. Profil lama dengan kata sandi inline dimigrasikan secara otomatis saat pertama kali digunakan. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID profil aktif (`utplsql.profiles`). Jika diatur, menimpa `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Melacak view yang dieksekusi melalui `V$SQL` (coverage boolean). Memerlukan `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Mengaktifkan debugging pengujian PL/SQL (`DBMS_DEBUG`). Memerlukan `node-oracledb` + grant. Kompilasi paket target dengan info debug (`PLSQL_OPTIMIZE_LEVEL <= 1`) dan berikan `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Berhenti pada exception PL/SQL saat debugging. |
| `utplsql.debugger.timeoutSeconds` | `300` | Waktu tunggu (detik) dari sesi debug. |
| `utplsql.debugger.compileOnDebug` | `false` | Mengompilasi objek dengan informasi debug (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) sebelum memulai sesi debug. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Bahasa pesan runtime. `auto` mengikuti VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; selain itu en). Mencakup **26 locale**. |

Contoh (`.vscode/settings.json` proyek):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

Dan, sebelum membuka VSCode (atau di profil PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Untuk kontributor

Buat file `.env` di root proyek (gitignored) berisi variabel
lingkungan yang dipakai oleh pengujian integrasi:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Penggunaan

1. Buka proyek PL/SQL (berisi paket kode dan pengujian).
2. Kompilasi kode dan pengujian di database (ekstensi Oracle / SQLcl).
3. Buka tampilan **Testing** → suite akan muncul.
4. Jalankan:
   - Melalui **CodeLens** — tombol ▶ Run/Run with Coverage di atas setiap `%suite` dan `%test` di editor.
   - Melalui **gutter** di samping setiap pengujian/suite, atau
   - Melalui **pintasan keyboard** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File, dll.), atau
   - Tombol **Run Tests** pada tampilan Test Explorer, atau
   - **Klik kanan** pada folder/file → *utPLSQL: Run tests…* (dengan atau tanpa coverage).
5. Setelah eksekusi, lihat:
   - **Dekorasi inline** (✓/✗/⚠) di editor di samping anotasi pengujian.
   - **Status Bar** dengan jumlah lolos/gagal dan total durasi.
   - **Test Explorer** dengan hasil yang terperinci.
6. Untuk coverage, gunakan profil **Run with Coverage** (atau item menu "with coverage").
7. Untuk mengulang eksekusi dengan cepat:
   - `Ctrl+Shift+U L` — **Rerun Last** (mengulang eksekusi terakhir, dengan atau tanpa coverage).
   - `Ctrl+Shift+U U` — **Run at Cursor** (menjalankan `%test`/`%suite` di bawah kursor).
   - `Ctrl+Shift+U X` — **Run Failed Only** (hanya menjalankan pengujian yang gagal).
8. **Untuk Oracle langsung (streaming):** tidak perlu menginstal apa pun — VSIX sudah menyertakan driver tipis `oracledb`.
9. Untuk diagnostik, gunakan `utPLSQL: Show information` di palet — menampilkan versi API/DB dengan opsi salin.
10. **utPLSQL: Select additional reporter...** — QuickPick berisi reporter yang tersedia di database.
11. **utPLSQL: Cancel run** — menghentikan eksekusi yang berjalan (`Escape` selama eksekusi).
12. **utPLSQL: Refresh tests** — memaksa penemuan ulang `.pks`.

> 💡 **Saat menulis pengujian:** parser berbasis token — cukup sediakan `%suite`
> dan deklarasi `create package` di file, serta setiap `%test` diikuti
> `PROCEDURE`-nya. Tidak ada syarat baris kosong.

### Anotasi yang didukung (v0.10.0+)

Selain `%suite` dan `%test`, discovery juga memahami:

| Anotasi | Efek pada Test Explorer |
|---|---|
| `-- %disabled` | Suite atau pengujian **tidak muncul** di pohon (dilewati saat discovery) |
| `-- %throws(-20001)` | Menandai bahwa pengujian mengharapkan exception 20001 (metadata `expectedError`) |
| `-- %tags(fast, critical)` | Tag pengujian; filter eksekusi dengan setelan `utplsql.tags` (mis. `fast & !integration`) |
| `-- %displayname(Name)` | Nama kustom yang ditampilkan menggantikan deskripsi `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Menandai suite dengan lifecycle hooks (metadata) |

Anotasi tidak peka huruf besar/kecil. Di header suite (antara `%suite` dan
`%test` pertama) anotasi berlaku untuk suite; setelah `%test`, berlaku untuk pengujian.

## Perintah

Semua perintah ekstensi (palet `Ctrl+Shift+P`, prefiks `utPLSQL:`):

| Perintah | Deskripsi | Pintasan UI |
|---|---|---|
| `utPLSQL: Run all tests` | Menjalankan semua suite di workspace | tombol ▶ di tampilan Testing |
| `utPLSQL: Run tests in this file` | Menjalankan suite dari `.pks`/`.pkb` yang aktif | Klik kanan → file |
| `utPLSQL: Run tests in this file with coverage` | Sama, dengan profil coverage | Klik kanan → file |
| `utPLSQL: Run tests in this folder` | Menjalankan suite dari folder yang dipilih | Klik kanan → folder |
| `utPLSQL: Run tests in this folder with coverage` | Sama, dengan profil coverage | Klik kanan → folder |
| `utPLSQL: Refresh tests` | Memaksa penemuan ulang `.pks` | — |
| `utPLSQL: Cancel run` | Menghentikan eksekusi yang berjalan | — |
| `utPLSQL: Show utPLSQL info` | Versi API/DB dengan opsi salin | — |
| `utPLSQL: Select additional reporter...` | QuickPick berisi reporter database | — |
| `utPLSQL: Clear session connection` | Menghapus koneksi dari cache sesi | — |
| `utPLSQL: Rerun Last` | Mengulang eksekusi terakhir | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Menjalankan pengujian di bawah kursor | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Menjalankan ulang hanya pengujian yang gagal | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Menjalankan validasi pengaturan lengkap (koneksi, instalasi UT3) dan menampilkan hasilnya | — |
| `utPLSQL: Configure connection` | Membuka pengaturan di `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Menyalin SQL grant ke clipboard | — |
| `utPLSQL: Show Test Explorer` | Memfokuskan tampilan Testing | — |
| `utPLSQL: Switch connection profile...` | Mengganti profil koneksi aktif (QuickPick) | Klik pada bilah status (dengan profil aktif) |
| `utPLSQL: New connection profile...` | Wizard untuk membuat dan mengaktifkan profil | — |
| `utPLSQL: Manage connection profiles` | Membuka pengaturan di `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Mengimpor koneksi dari SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Memulai sesi debug untuk pengujian di bawah file aktif | — |
| `utPLSQL: Debug tes di kursor` | Memulai sesi debug `%test`/`%suite` di bawah kursor | — |
| `utPLSQL: Debug tes yang gagal` | Memulai sesi debug pengujian yang gagal pada eksekusi terakhir (QuickPick jika banyak) | — |
| `utPLSQL: Debug eksekusi terakhir` | Memulai sesi debug eksekusi terakhir | — |
| `utPLSQL: Kompilasi untuk debug` | Mengompilasi objek file/folder yang dipilih dengan informasi debug | — |
| `utPLSQL: Bangun ulang cache anotasi` | Membangun ulang cache anotasi utPLSQL di basis data dan menyegarkan pohon | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Atur kata sandi wallet` | Mengatur/menghapus kata sandi wallet profil aktif (SecretStorage) | — |
| `utPLSQL: Jalankan dengan reporter (ekspor)` | Menjalankan pilihan dengan reporter terpilih dan menulis output ke Output/file (tidak mengubah hasil) | Test Explorer → menu do item |
| `utPLSQL: Buat rangkaian pengujian…` | menghasilkan `ut_<paket>.pks` dengan satu `%test` per rutin dari `.pks`/`.pkb` atau objek basis data, dengan opsi `utplsql.generate.*` | — |
| `utPLSQL: Jalankan pengujian terkait` | pada `.pks`/`.pkb`/`.sql` produksi, menjalankan rangkaian sesuai konvensi `ut_<objek>` | — |
| `utPLSQL: Alihkan cakupan` | Mengalihkan mode cakupan sesi (klik item status bar). | — |
| `utPLSQL: Jalankan tes berdasarkan tag...` | Menjalankan suite/tes yang cocok dengan tag terpilih (`!tag` mengecualikan). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) **bukan** perintah palet — ini adalah
> quick-fix internal dari diagnostik "utPLSQL Setup" (objek tidak valid di
> schema utPLSQL).

## Pintasan keyboard

Semua pintasan memakai prefiks `Ctrl+Shift+U` (`Cmd+Shift+U` di Mac):

| Pintasan | Perintah |
|---|---|
| `Ctrl+Shift+U R` | Menjalankan semua pengujian |
| `Ctrl+Shift+U T` | Menjalankan pengujian di file |
| `Ctrl+Shift+U Shift+T` | Menjalankan pengujian di file dengan coverage |
| `Ctrl+Shift+U F` | Refresh pengujian |
| `Ctrl+Shift+U I` | Menampilkan informasi utPLSQL |
| `Ctrl+Shift+U C` | Menghapus koneksi sesi |
| `Ctrl+Shift+U L` | Rerun last |
| `Ctrl+Shift+U U` | Run at cursor |
| `Ctrl+Shift+U X` | Run failed only |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Jalankan pengujian terkait |
| `Ctrl+Shift+U D` | Debug tes di kursor |
| `Ctrl+Shift+U Shift+D` | Debug tes yang gagal |
| `Escape` | Membatalkan eksekusi |

## Cakupan

- Baris yang **dieksekusi** menjadi hijau di gutter; baris yang **tidak dieksekusi** menjadi merah.
- Tab **Test Coverage** menampilkan **persentase per file/folder**.



## Reporter

Ekstensi selalu menyertakan **dua** reporter default:
`ut_documentation_reporter` (stdout) dan
`ut_junit_reporter` (hasil → Test Explorer). `ut_coverage_cobertura_reporter`
ditambahkan **hanya saat menjalankan dengan coverage**.

**Validasi dinamis** — sebelum menjalankan dengan coverage, ekstensi menanyakan
database melalui `TABLE(ut_runner.get_reporters_list())`. Jika
`UT_COVERAGE_COBERTURA_REPORTER` tidak ada di database (mis. utPLSQL
usang), coverage dilewati dengan peringatan di output. Eksekusi pengujian
tidak pernah terblokir.

**Reporter tambahan tetap** — pengaturan `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Reporter default otomatis di-deduplikasi, meskipun
didaftarkan di sini.

**Reporter volatil per sesi** — perintah **Pilih reporter tambahan...** membuka QuickPick dengan daftar dari basis data; reporter terpilih disimpan di sesi dan **diterapkan pada run berikutnya**.

## Persyaratan basis data

**Coverage** (selalu) — mengaktifkan profiler:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Tanpa ini, pengujian tetap berjalan tetapi coverage keluar **kosong**.

**Discovery pengujian di schema LAIN** (instalasi utPLSQL **shared**, mis. pemilik `UT3`):
agar framework dapat melihat dan mengurai pengujian dari schema aplikasi, pemilik utPLSQL perlu
**membaca kamus (dictionary)** dari schema tersebut:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` saja TIDAK cukup** — diperlukan grant **langsung** pada view tersebut
  (karena `dbms_assert.sql_object_name` dalam konteks definer).
- Trigger **DDL** utPLSQL juga harus diinstal (menjaga cache anotasi tetap mutakhir).
- Verifikasi (sebagai pemilik): `SELECT ut_metadata.get_source_view_name FROM dual;` harus mengembalikan `dba_source`.

> Pada instalasi **per-schema** (utPLSQL di schema yang sama dengan pengujian), grant lintas-schema tersebut **tidak**
> diperlukan — framework membaca sumbernya sendiri.

## Keterbatasan yang diketahui

- Pemetaan hasil→pengujian dilakukan berdasarkan nama package + nama/deskripsi pengujian;
  deskripsi yang identik di package berbeda dapat menimbulkan ambiguitas (indeks
  dibatasi per package untuk meminimalkan hal ini).
- Discovery membaca `.pks` (spec); simpan anotasi `%suite`/`%test` di spec.

## Pemecahan masalah

| Gejala | Kemungkinan penyebab | Solusi |
|---|---|---|
| Coverage kosong | `GRANT EXECUTE ON DBMS_PROFILER` tidak ada | Jalankan grant di [Persyaratan basis data](#persyaratan-basis-data) atau gunakan `utPLSQL: Copy coverage grants to clipboard` |
| Coverage kosong | Oracle 12.2+ memerlukan grant tambahan | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Error kompilasi tanpa keterangan | Kode dengan error sintaks PL/SQL | Biarkan `utplsql.compilationDiagnostics.enabled` tetap aktif (default); error dari `ALL_ERRORS` muncul di Problems Panel setelah dijalankan |
| Error koneksi | String tidak valid atau DB tidak dapat dijangkau | Gunakan `utPLSQL: Validate setup` |
| `%suite` tidak dikenali | Tidak ada `%suite`/`create package` di file, atau `%test` tanpa `PROCEDURE` | Periksa spec; jalankan `utPLSQL: Refresh tests` |
| CodeLens tidak muncul | `editor.codeLens` nonaktif atau konflik | Aktifkan `"editor.codeLens": true`; periksa `utplsql.codeLens.enabled` |
| Pintasan tidak berfungsi | Konflik dengan ekstensi lain atau pintasan VSCode | Buka File → Preferences → Keyboard Shortcuts dan cari `utplsql` untuk mendefinisikan ulang |
| Perlu diagnostik | Tidak jelas apa yang dilakukan ekstensi secara internal | Setel `UTPLSQL_DEBUG=1` sebelum meluncurkan VSCode untuk log diagnostik opt-in (konteks kegagalan koneksi/penemuan/coverage) di konsol Extension Host |

## Penafian

Ini adalah proyek komunitas yang independen. Proyek ini tidak berafiliasi, didukung, atau disponsori oleh tim framework utPLSQL maupun Oracle Corporation. utPLSQL dan Oracle adalah merek dagang dari pemiliknya masing-masing.

## Dukungan

Jika ekstensi ini membantu Anda, Anda dapat mendukung pemeliharaannya dengan secangkir kopi — sepenuhnya opsional. ☕

[☕ Traktir saya kopi](https://buymeacoffee.com/gilclebera)

## Lisensi

MIT © Gil Cleber Barboza

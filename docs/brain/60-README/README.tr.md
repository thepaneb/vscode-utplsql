---
tipo: readme
status: ativo
locale: tr
titulo: "README (tr)"
publicar: README.tr.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · **Türkçe** · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

**utPLSQL** (Oracle PL/SQL) testlerini doğrudan VS Code'da çalıştırın ve hata ayıklayın — yerel **Test Explorer**, görsel kapsam, PL/SQL hata ayıklayıcı ve `node-oracledb` ile **doğrudan Oracle yürütme**. **26 dilde**; **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer ve çalıştırma

- 🧪 **Doğal Test Explorer** — paketler ve testler test görünümünde görünür; teste, pakete, dosyaya veya klasöre göre çalıştırın.
- 🔍 **CodeLens** — editörde `%suite` ve `%test` üzerinde Run/Run with Coverage düğmeleri; kodunuzdan ayrılmadan.
- 🧬 **PL/SQL dil kimliği** — keşif, CodeLens ve süslemeler `utplsql.discovery.languageIds` (varsayılan `plsql`, `sql`, `oracle-sql`) ve `files.associations` ayarlarına uyar; `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` ve özel uzantılar da çalışır.
- ✂️ **Snippet'ler** — utPLSQL annotation'ları (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) ve ana `ut.expect` matcher'ları için `ut-` snippet'leri; `sql` ve `plsql` içinde kullanılabilir.
- ⌨️ **Klavye kısayolları** — ana komutlar için `Ctrl+Shift+U` öneki + tuş (R = Tümünü Çalıştır, T = Dosyayı Çalıştır, L = Sonuncuyu Yeniden Çalıştır, vb.).
- 🖱️ **Bağlam menüsü** — bir **klasöre** veya **`.pks`/`.pkb`** dosyasına (Explorer'da ya da editörde) sağ tıklayarak testleri çalıştırın.
- 🔁 **Akıllı Yeniden Çalıştır** — tek bir kısayolla Sonuncuyu Yeniden Çalıştır, İmleçte Çalıştır, Yalnızca Başarısızları Çalıştır.
- 🧩 **Şema farkındalıklı ağaç** — testleri Test Explorer'da Schema > Package > Suite > Test olarak düzenleyin.
- 🏷️ **Etiketler ve rastgele sıra** — testleri `utplsql.tags` (örn. `fast & !integration`) veya `utPLSQL: Run Tests by Tag...` komutuyla filtreleyin (çoklu seçimli QuickPick; `!tag` hariç tutar) ve yeniden üretilebilir seed ile rastgele sırada çalıştırın (`utplsql.run.randomOrder`).
- 🧭 **Etikete göre ağaç** — Test Explorer'ı `utplsql.organization = tag` ile **Tag > Suite > Test** olarak düzenleyin (birden çok etiketi olan bir suite her etiket altında görünür) ve `utplsql.showTagsInTree` ile etiketlerde `[tag1, tag2]` gösterin.
- 🏗️ **Test paketi iskeleti** — bir `.pks`/`.pkb` veya veritabanı nesnesinden, her rutin için bir `%test` içeren `ut_<paket>.pks` üretir (`utplsql.generate.*` seçenekleri).
- ⏱️ **Süre ve kalıcılık** — son çalıştırmanın sonucu (durum, mesaj ve test başına süre) çalışma alanı yeniden açıldığında korunur; isteğe bağlı olarak test etiketlerinde `(1.2s)` gösterir (`utplsql.showTestDuration`).
- 🔗 **İlgili testler** — üretim `.pks`/`.pkb`/`.sql` dosyasında `ut_<nesne>` kuralına göre paketleri çalıştırır (`Ctrl+Shift+U Shift+R`).
- ♻️ **Kaydetmede otomatik çalıştırma** — kaydedilen `.pks` dosyasının suitelerini `utplsql.autoRun = onSave` ile yeniden çalıştırın; dosya başına debounce (`utplsql.autoRunDelayMs`) ve çalışma sürerken kuyruk politikası (`utplsql.autoRunQueue`: `skip`/`replace`) ile.
- 🗄️ **DB-first keşif** — ağacı `ut_runner.get_suites_info`'dan oluşturun ve açıklama önbelleğini paletten yeniden oluşturun.
- 🌳 **Tembel test ağacı** — `schema` modunda paketler/suiteler/testler genişletildiğinde isteğe bağlı çözülür; büyük şemalar anında açılır.
- 📁 **Çok köklü çalışma alanı** — her çalışma alanı klasörü kendi suitelerine sahiptir; keşif, çalıştırma ve kapsam bağımsızdır.
- 🚀 **Oracle doğrudan (node-oracledb üzerinden)** — toplu işin bitmesini beklemeden gerçek zamanlı akış.
- 📜 **SQL betikleri** — geçerli betiği, Explorer dosyasını veya tüm klasörü etkin bağlantı profilinde çalıştırın (charset'e duyarlı, `DBMS_OUTPUT` ve `stopOnError` ile).

### Kapsam

- 📊 **Görsel kapsam (coverage)** — satır başına renkli kenar çubuğu (kapsanan/kapsanmayan) ve **Coverage** sekmesinde dosya başına yüzde.
- 📈 **İfade ve görünüm kapsamı** — Coverage sekmesi dosya başına `% of statements` (PROCEDURE/FUNCTION) gösterir ve `V$SQL` üzerinden çalıştırılan görünümleri izler.
- 🎯 **Kapsam aralığı** — framework gürültüsünü kaldırmak ve dinamik erişilen nesneleri eklemek için nesneleri ve şema/nesne regex'lerini (`utplsql.coverage.*`) dahil/hariç tutun.
- 🗂️ **Sanal veritabanı kaynağı** — yerel dosya yoksa *jump to failure* ve kapsam, `ALL_SOURCE`’dan çözülen salt okunur bir belge açar (`utplsql-source:/…`).
- 🧾 **HTML kapsam raporu** — `utplsql.coverage.htmlReport` ile çalıştırma `test-results/coverage.html` dosyasını yazar ve Test Explorer'ı engellemeden **Tarayıcıda aç** / **Dosyaya kaydet…** seçeneklerini sunar.

### Hata ayıklayıcı

- 🐛 **PL/SQL Hata Ayıklama** — `DBMS_DEBUG` üzerinden utPLSQL testlerinde kesme noktaları ve adım adım hata ayıklama (doğal Debug Adapter); paletten **imleçte**, **başarısız** testleri veya **son çalıştırmayı** hata ayıklayın (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Bağlantılar ve güvenlik

- 🔌 **Bağlantı profilleri** — status bar veya komut paleti aracılığıyla profil başına ayarlarla birden fazla ortam (DEV/TEST/PROD) arasında kaydedin ve geçiş yapın.
- 🔐 **Thin’de TNS + wallet** — `utplsql.connections.tnsAdminPath`, thin sürücüde `tnsnames.ora` takma adlarını çözer (SQL Developer/`TNS_ADMIN`’e fallback); profildeki `walletLocation` ve `utPLSQL: Set wallet password` wallet parolasını SecretStorage’da tutar; Wallet sırrı profilin `connection` değerine bağlıdır; değiştirilmesi kayıtlı parolayı siler (eski sırlar ilk okumada taşınır).
- ⚡ **Artımlı yeniden indeksleme** — file modunda watcher URI başına debounce yapar ve yalnızca değişen suite’i yeniden indeksler; tag/schema ve yoğun değişiklikler full refresh’e düşer (PRD-103).
- 🧹 **Boşta pool temizliği** — `utplsql.oraclePoolCloseAfterRun`, son run/coverage/export/discovery sonrası boştaki Oracle pool bağlantılarını kapatır; pool’u sıcak tutmak için kapatın.
- 🪶 **Hafif aktivasyon** — uzantı yalnızca PL/SQL workspace’lerinde etkinleşir; setup doğrulaması lazy, memoized ve aktivasyon sırasında Oracle açmaz.
- 🔎 **Trace ve performans** — opt-in `utplsql.trace` ve `utplsql.perf.enabled`/`perf.reportFile`; discovery, tree build, run, polling ve XML parsing’i ölçer; varsayılan kapalı ve asla kimlik bilgisi loglamaz.
- 🔒 **Bağlantı güvenliği sıkılaştırması** — bağlantı ayarları `machine`-scoped oldu, uzantı güvenilmeyen çalışma alanlarında devre dışı ve profil parolası bağlantıya bağlı.
- 🔧 **Kurulum tanılama** — bağlantı, yetkiler ve sürümün hızlı düzeltmeyle (quick-fix) proaktif doğrulaması.

### Raporlar

- 🧾 **Run with Reporter (Export)** — seçimi herhangi bir veritabanı reporter’ı ile çalıştırır ve çıktıyı Output’a veya dosyaya yazar (`utplsql.reporter.*`); Test Explorer sonuçlarını değiştirmez.

### UX ve tanılama

- ✅ **Satır içi süslemeler** — çalıştırmadan sonra editörde ✓/✗/⚠ simgeleri; hata ipucu ve genel bakış cetveli ile.
- 🔬 **Satır içi beklenen × gerçek diff** — iddia hatalarında Test Explorer, reporter mesajından çıkarılan *Expected*/*Actual* değerleriyle VS Code'un **doğal diff** görünümünü gösterir.
- 📌 **Durum çubuğu** — geçti/kaldı sayısı, süre ve gerçek zamanlı ilerleme gösteren gösterge; oturum kapsam modunu değiştirmek için **kapsam anahtarına** tıklayın (`utPLSQL: Toggle Coverage`).
- 🎯 **Hataya atlama** — başarısız olan iddianın satırına doğrudan gezinme (doğal "Go to Error" ile).
- 🧱 **Derleme tanılamaları** — her çalıştırmadan sonra PL/SQL derleme hataları (`ALL_ERRORS`) `utPLSQL Compilation` kaynağı altında Problems Panel’de görünür (`utplsql.compilationDiagnostics.enabled` ayarı).
- ⏳ **İlerleme ve iptal** — uzun çalıştırmalar sayaçlı bir ilerleme bildirimi ve *Cancel* düğmesi gösterir (ayrıca isteğe bağlı `utplsql.timeoutMinutes`).
- 🌍 **i18n — 26 dil** — `utplsql.language` VSCode'u takip eder (26 yerel ayar: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Kurulum

Uzantı iki şekilde kurulabilir:

1. **Marketplace'ten:** VSCode uzantı panelinde (`Ctrl+Shift+X`) **utPLSQL Test Runner** arayın ve **Install**'e tıklayın.
2. **Manuel (.vsix):** İstediğiniz sürümün `.vsix` dosyasını indirin ve VSCode'a kurun:
   * **Komut satırı üzerinden:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Arayüz üzerinden:** Uzantılar panelini açın (`Ctrl+Shift+X`), sağ üst köşedeki üç noktaya `...` tıklayın ve **Install from VSIX...** seçeneğini seçin.

## Gereksinimler

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** Oracle veritabanına kurulu.
- Veritabanı dışında hiçbir şey gerekmez — VSIX ince `oracledb` sürücüsünü zaten içerir (Instant Client gerekmez).

**Oracle / utPLSQL uyumluluğu:**

| Oracle | utPLSQL | Notlar |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Önerilir; charset `AL32UTF8`. |
| 12.2 | yalnızca v3.1.x | v3.2.x derlenmez (`PLS-00222`). İmajın `WE8DEC`'i gösterilemeyen karakterleri kaybeder (örn. `€`); ince sürücü `NLS_LANG`'i yok sayar. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |
- **VSCode 1.125+** (Node 24).

Uzantı yalnızca "grafik istemcidir" — testleri çalıştıran veritabanıdır: node-oracledb doğrudan bağlantısı üzerinden.

## Bağlantı

Uzantının testleri çalıştırmak için bir Oracle bağlantı dizesine ihtiyacı vardır. Çözüm şu sırayı izler:

1. **Etkin bağlantı profili** — `utplsql.profiles` içindeki bir profili gösteren `utplsql.activeProfile` (aşağıdakilerin hepsini geçersiz kılar).
2. **`utplsql.connection` ayarı** — proje/kullanıcı `settings.json`'dan okunur.
3. **`UTPLSQL_CONN` ortam değişkeni** — VSCode'u açmadan önce ayarlanır.
4. **Oturum önbelleği** — kullanıcı bağlantıyı zaten istem üzerinden yazmışsa.
5. **Kullanıcıya sor** — sorar ve yalnızca geçerli oturumda tutar.

Bağlantı profilleri (`utplsql.profiles`) ortam başına `sourcePath`, `coverageOwner` vb. değerlerini de geçersiz kılabilir — yapılandırma tablosundaki `utplsql.activeProfile` bölümüne bakın.

⚠️ **Güvenlik önerisi:** bağlantı dizesi bir parola içerir. Paylaşılan ortamlarda **`utplsql.connection` ayarını KULLANMAYIN** (settings.json sürümlenebilir veya başkaları tarafından görülebilir).
Bunun yerine **`UTPLSQL_CONN` ortam değişkenini kullanın**:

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

Ne ayar ne de ortam değişkeni tanımlıysa, uzantı bağlantıyı sorar ve yalnızca
oturum sırasında bellekte tutar — temizlemek için
**utPLSQL: Clear session connection** komutunu (komut paleti) kullanın.

**Kabul edilen biçimler:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS takma adı**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Sıkılaştırılmış ayarlar:** bağlantı ayarları **`machine` kapsamlıdır**; uzantı **güvenilmeyen çalışma alanlarında devre dışıdır**; profil parolası **bağlantısına bağlıdır**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Nasıl çalışır

Uzantı, node-oracledb üzerinden Oracle veritabanına doğrudan bağlanarak testleri çalıştırır.

Geçici dosya yok, toplu işin bitmesi beklenmez. Sonuçlar Test Explorer'da
**her test bittiğinde** görünür.

## Yapılandırma

| Ayar | Varsayılan | Açıklama |
|---|---|---|
| `utplsql.connection` | `""` | Oracle bağlantısı. **Boş bırakın** ve parolayı saklamamak için `UTPLSQL_CONN` ortam değişkenini kullanın. İkisi de boşsa, uzantı sorar (yalnızca oturumda tutar). |
| `utplsql.sourcePath` | `install` | Üretim kodunun klasörü (kapsamı dosyalara eşlemek için). |
| `utplsql.includePatterns` | `["**/*.pks"]` | `%suite`/`%test` içeren şemaları keşfetmek için glob'lar. Testleriniz `.sql` içindeyse `["**/*.sql"]` kullanın. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Keşif, CodeLens ve süslemelerde PL/SQL olarak kabul edilen dil kimlikleri. Uzantılar yüklü uzantılardan ve `files.associations` üzerinden çözülür; `.sql` taranmasını önlemek için `["plsql"]` kullanın. |
| `utplsql.discovery.retryAttempts` | `2` | Geçici veritabanı keşif hataları (ağ/zaman aşımı) için ek denemeler. 0 devre dışı bırakır; kimlik doğrulama/yetki hataları asla yinelenmez. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | Oracle meta verileri (`get_suites_info`, raporlayıcılar ve utPLSQL şema öneki) için bellek içi önbelleğin TTL değeri (saniye). 0 önbelleği kapatır. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Oluşturulan test paketi adının öneki. |
| `utplsql.generate.testPackageSuffix` | `""` | Oluşturulan test paketi adının soneki. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | Üretim paketindeki her rutin için oluşturulan `%test` sayısı. |
| `utplsql.generate.generateComments` | `true` | Oluşturulan her `%test` için `-- TODO` ekler. |
| `utplsql.showTestDuration` | `false` | Son çalıştırmanın süresini test etiketlerine ekler (örn. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Kapsanan nesnelerin şema sahibi. Boş = bağlantı kullanıcısını kullanır (büyük harfle). |
| `utplsql.coverage.schemes` | `[]` | Kapsanan şemalar (`a_coverage_schemes`). Boş = bağlantı kullanıcısı (veya `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Kapsama dahil edilecek nesneler, `OWNER.NAME` biçiminde (örn. `["APP.MY_PKG"]`). Yalnızca dinamik olarak erişilen nesneler için kullanışlıdır. |
| `utplsql.coverage.excludeObjects` | `[]` | Kapsamdan hariç tutulacak nesneler, `OWNER.NAME` biçiminde (örn. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Kapsama dahil edilecek şemaların regex'i (örn. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Kapsama dahil edilecek nesnelerin regex'i. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Kapsamdan hariç tutulacak şemaların regex'i. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Kapsamdan hariç tutulacak nesnelerin regex'i (örn. utPLSQL çatısı için `^UT_`). |
| `utplsql.coverage.htmlReport` | `false` | Kapsam HTML raporunu `test-results/coverage.html` dosyasına yazar ve çalıştırmadan sonra **Tarayıcıda aç** / **Dosyaya kaydet…** seçeneklerini sunar (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Çalıştırma zaman aşımı (dakika). |
| `utplsql.dbmsOutput` | `false` | Test oturumunda `DBMS_OUTPUT`'u etkinleştirir. |
| `utplsql.additionalReporters` | `[]` | Her çalıştırmada eklenecek ek raporlayıcılar (örn. `["ut_coverage_html_reporter"]`). Varsayılanlar (documentation, junit) her zaman dahildir ve listelenmeleri gerekmez. |
| `utplsql.reporter.clientCharacterSet` | `""` | **Run with Reporter (Export)** için istemci karakter kümesi (`a_client_character_set`). Boş = reporter varsayılanı. |
| `utplsql.reporter.colorConsole` | `false` | Dışa aktarmada metinsel konsol reporter için ANSI rengini (`a_color_console`) etkinleştirir. |
| `utplsql.tags` | `""` | Hangi testlerin çalışacağını filtreleyen utPLSQL etiket ifadesi (örn. `fast & !integration`). Boş ise tümü çalışır. |
| `utplsql.run.randomOrder` | `false` | Testleri aralarındaki sıra bağımlılıklarını ortaya çıkarmak için rastgele sırayla çalıştırır. |
| `utplsql.run.randomOrderSeed` | `0` | Rastgele sıranın seed değeri. `0` = veritabanı seçer (yeniden üretilemez); > 0 aynı sırayı üretir. |
| `utplsql.codeLens.enabled` | `true` | `%suite` ve `%test` üzerinde Run/Run with Coverage CodeLens düğmelerini gösterir. |
| `utplsql.statusBar.enabled` | `true` | Durum çubuğunda test durum göstergesini gösterir. |
| `utplsql.decorations.enabled` | `true` | Çalıştırmadan sonra `%suite` ve `%test` satırlarında geçti/kaldı süslemelerini gösterir. |
| `utplsql.oraclePoolMin` | `2` | Oracle runner havuzunda tutulan minimum bağlantı sayısı (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Oracle runner havuzundaki maksimum bağlantı sayısı (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Oracle runner havuzunu genişletirken artış miktarı (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Boştaki havuz bağlantılarının sağlık kontrolleri arasındaki saniye (node-oracledb). `0` = her kullanımda ping. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Sürücü modu: `thin` (saf JavaScript, yerel istemci yok) veya `thick` (Oracle Instant Client kullanır). `thick` modunu yalnızca NNE (Native Network Encryption) gerektiren veritabanları için kullanın; `utplsql.oracleClientLibDir` ve pencerenin yeniden yüklenmesini gerektirir. |
| `utplsql.oracleClientLibDir` | `""` | Oracle Instant Client dizini. `utplsql.oracleClientMode` `thick` olduğunda zorunludur (örn. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Hata ayıklama kesme noktasında durmuyor | Paket hata ayıklama bilgisi olmadan derlenmiş veya hata ayıklama yetkileri eksik | `PLSQL_OPTIMIZE_LEVEL <= 1` ile derleyin (veya `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) ve `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG` verin. `test_*.pkb` içindeki kesme noktaları isabet etmeyebilir (utPLSQL testleri dinamik SQL ile çalıştırır); bunları test edilen koda koyun. |
| `utplsql.oracleClientConfigDir` | `""` | `sqlnet.ora`/`tnsnames.ora` içeren Oracle yapılandırma dizini (TNS_ADMIN). İsteğe bağlıdır; yalnızca thick modda kullanılır. |
| `utplsql.connections.tnsAdminPath` | `""` | **Thin sürücüde TNS takma adlarını çözmek** için `tnsnames.ora` dizini. Sıra: bu ayar → `sqldeveloper.connections.tnsConfiguration.path` user/machine değeri → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Ağaç düzeni: `file` (yola göre), `schema` (Schema > Package > Suite > Test) veya `tag` (Tag > Suite > Test). `schema` modunda, `.pks` dosyaları çalışma alanında yoksa paketler de veritabanından (`ut_runner.get_suites_info`, `ALL_OBJECTS`/`ALL_SOURCE` yedeğiyle) keşfedilir — sanal URI `utplsql-db:/` ile (çalıştırma ve hataya atlama çalışır; CodeLens/süsleme yok). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Şemayı yoldan çıkarmak için glob deseni. Yer tutucu olarak `{schema}` kullanın. `schema` modunda desen tabanının altındaki dizinler (örn. `db/*`) veritabanında sorgulanan şemaları tanımlar. |
| `utplsql.discovery.source` | `auto` | `schema` modunda test ağacının kaynağı: `auto` veritabanı API'sini (`ut_runner.get_suites_info`) kullanır ve kullanılamadığında `ALL_SOURCE`/dosyalara döner; `database` API'yi zorunlu kılar; `file` veritabanı keşfini kapatır. |
| `utplsql.refreshDebounceMs` | `300` | Test Explorer'ı yenilemeden önce `.pks`/`.pkb` dosya izleyici olaylarını birleştirmek için debounce (ms). |
| `utplsql.compilationDiagnostics.enabled` | `true` | Veritabanındaki PL/SQL derleme hatalarını (`ALL_ERRORS`) editörde ve Problems Panel'inde (source "utPLSQL Compilation") alt çizgi olarak gösterir. |
| `utplsql.setupDiagnostics.enabled` | `true` | Yapılandırma tanılamalarını (bağlantı, yetkiler, sürüm) ve **utPLSQL kurulum bütünlüğünü** (UT3 şemasındaki geçersiz nesneler, "Recompile UT3" hızlı düzeltmesiyle) hızlı düzeltme eylemleriyle gösterir. |
| `utplsql.showTagsInTree` | `false` | Her suite/testin `%tags` etiketlerini Test Explorer etiketine `[tag1, tag2]` soneki olarak ekler. |
| `utplsql.autoRun` | `off` | Kaydetmede otomatik çalıştırma (watch modu): `off` veya `onSave` (kaydedilen `.pks` paketlerini yeniden çalıştırır). |
| `utplsql.autoRunDelayMs` | `500` | Otomatik çalıştırmada dosya başına gecikme (ms); aynı dosyanın hızlı kayıtları tek çalıştırma tetikler. |
| `utplsql.autoRunQueue` | `skip` | Çalıştırma sırasında otomatik çalıştırma tetiklendiğinde: `skip` yok sayar, `replace` yeniden planlar. |
| `utplsql.profiles` | `[]` | Ortamlar arasında geçiş yapmak için kaydedilen Oracle bağlantı profilleri (ad, bağlantı ve `sourcePath`/`coverageOwner`/vb. geçersiz kılmaları). **Parolalar settings'te değil, işletim sistemi anahtarlığında (VS Code SecretStorage) saklanır** — `connection` alanı yalnızca `user@//host:port/service` değerini saklar. Satır içi parola içeren eski profiller ilk kullanımda otomatik olarak taşınır. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | Etkin profilin kimliği (`utplsql.profiles`). Ayarlandığında `utplsql.connection`'ı geçersiz kılar. |
| `utplsql.sqlCoverageEnabled` | `false` | `V$SQL` üzerinden çalıştırılan görünümleri izler (boolean kapsam). `GRANT SELECT ON V$SQL` gerektirir. |
| `utplsql.debugger.enabled` | `true` | PL/SQL test hata ayıklamayı etkinleştirir (`DBMS_DEBUG`). `node-oracledb` + yetkiler gerektirir. Hedef paketi hata ayıklama bilgisiyle derleyin (`PLSQL_OPTIMIZE_LEVEL <= 1`) ve `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG` verin. |
| `utplsql.debugger.stopOnException` | `true` | Hata ayıklama sırasında PL/SQL istisnalarında durur. |
| `utplsql.debugger.timeoutSeconds` | `300` | Hata ayıklama oturumunun zaman aşımı (s). |
| `utplsql.debugger.compileOnDebug` | `false` | Hata ayıklama oturumunu başlatmadan önce nesneyi hata ayıklama bilgileriyle derler (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`). |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Çalışma zamanı mesajlarının dili. `auto`, VSCode'u takip eder (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; aksi halde en). **26 yerel ayarı** kapsar. |

Örnek (proje `.vscode/settings.json`):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

Ve VSCode'u açmadan önce (veya PowerShell profilinizde):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Katkıda bulunanlar için

Entegrasyon testlerinin kullandığı ortam değişkenleriyle proje kökünde
(gitignored) bir `.env` dosyası oluşturun:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Kullanım

1. PL/SQL projesini açın (kod ve test paketleriyle).
2. Kodu ve testleri veritabanında derleyin (Oracle uzantısı / SQLcl).
3. **Testing** görünümünü açın → paketler görünür.
4. Çalıştırın:
   - **CodeLens** üzerinden — editörde her `%suite` ve `%test` üzerinde ▶ Run/Run with Coverage düğmeleri.
   - Her test/paketin yanındaki **kenar boşluğu** (gutter) üzerinden, veya
   - **klavye kısayolları** üzerinden (`Ctrl+Shift+U R` = Tümünü Çalıştır, `Ctrl+Shift+U T` = Dosyayı Çalıştır, vb.), veya
   - Test Explorer görünümünün **Run Tests** düğmesi, veya
   - Bir klasöre/dosyaya **sağ tıklayın** → *utPLSQL: Run tests…* (kapsamla veya kapsamsız).
5. Çalıştırmadan sonra şunları görürsünüz:
   - Test ek açıklamalarının yanında editörde **satır içi süslemeler** (✓/✗/⚠).
   - Geçti/kaldı sayısı ve toplam süre içeren **durum çubuğu**.
   - Ayrıntılı sonuçlarla **Test Explorer**.
6. Kapsam için **Run with Coverage** profilini (veya "kapsamla" menü öğesini) kullanın.
7. Çalıştırmaları hızlıca tekrarlamak için:
   - `Ctrl+Shift+U L` — **Sonuncuyu Yeniden Çalıştır** (son çalıştırmayı kapsamla veya kapsamsız tekrarlar).
   - `Ctrl+Shift+U U` — **İmleçte Çalıştır** (imlecin altındaki `%test`/`%suite`'i çalıştırır).
   - `Ctrl+Shift+U X` — **Yalnızca Başarısızları Çalıştır** (yalnızca başarısız olan testleri çalıştırır).
8. **Oracle doğrudan (akış) için:** kurulacak bir şey yok — VSIX ince `oracledb` sürücüsünü zaten içerir.
9. Tanılama için palette `utPLSQL: Show information` kullanın — kopyalama seçeneğiyle sürüm bilgilerini gösterir.
10. **utPLSQL: Select additional reporter...** — veritabanında bulunan raporlayıcılarla QuickPick.
11. **utPLSQL: Cancel run** — çalışan çalıştırmayı durdurur (çalıştırma sırasında `Escape`).
12. **utPLSQL: Refresh tests** — `.pks` dosyalarının yeniden keşfini zorlar.

> 💡 **Test yazarken:** ayrıştırıcı belirteç (token) güdümlüdür — dosyada `%suite`
> ve `create package` bildirimi yeterlidir; her `%test` kendi
> `PROCEDURE`'ıyla birlikte. Boş satır şartı yoktur.

### Desteklenen ek açıklamalar (v0.10.0+)

`%suite` ve `%test` dışında, keşif şunları da anlar:

| Ek açıklama | Test Explorer üzerindeki etkisi |
|---|---|
| `-- %disabled` | Paket veya test ağaçta **görünmez** (keşifte atlanır) |
| `-- %throws(-20001)` | Testin 20001 istisnasını beklediğini işaretler (`expectedError` meta verisi) |
| `-- %tags(fast, critical)` | Test etiketleri; çalıştırmayı `utplsql.tags` ayarıyla filtreleyin (örn. `fast & !integration`) |
| `-- %displayname(Name)` | `%test` açıklaması yerine gösterilen özel ad |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Paketi yaşam döngüsü kancalarıyla işaretler (meta veri) |

Ek açıklamalar büyük/küçük harfe duyarsızdır. Paket başlığında (`%suite` ile
ilk `%test` arasında) pakete uygulanır; `%test`'ten sonra teste uygulanır.

## Komutlar

Tüm uzantı komutları (palet `Ctrl+Shift+P` öneki `utPLSQL:`):

| Komut | Açıklama | UI kısayolu |
|---|---|---|
| `utPLSQL: Run all tests` | Çalışma alanındaki tüm paketleri çalıştırır | Testing görünümündeki ▶ düğmesi |
| `utPLSQL: Run tests in this file` | Etkin `.pks`/`.pkb` dosyasının paketlerini çalıştırır | Sağ tık → dosya |
| `utPLSQL: Run tests in this file with coverage` | Aynısı, kapsam profiliyle | Sağ tık → dosya |
| `utPLSQL: Run tests in this folder` | Seçili klasörün paketlerini çalıştırır | Sağ tık → klasör |
| `utPLSQL: Run tests in this folder with coverage` | Aynısı, kapsam profiliyle | Sağ tık → klasör |
| `utPLSQL: Refresh tests` | `.pks` dosyalarının yeniden keşfini zorlar | — |
| `utPLSQL: Cancel run` | Çalışan çalıştırmayı durdurur | — |
| `utPLSQL: Show utPLSQL info` | Kopyalama seçeneğiyle sürüm bilgileri | — |
| `utPLSQL: Select additional reporter...` | Veritabanı raporlayıcılarıyla QuickPick | — |
| `utPLSQL: Clear session connection` | Bağlantıyı oturum önbelleğinden kaldırır | — |
| `utPLSQL: Rerun Last` | Son çalıştırmayı tekrarlar | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | İmlecin altındaki testi çalıştırır | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Yalnızca başarısız testleri yeniden çalıştırır | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Tam kurulum doğrulaması yapar (bağlantı, UT3 kurulumu) ve sonuçları gösterir | — |
| `utPLSQL: Configure connection` | Ayarları `utplsql.connection` konumunda açar | — |
| `utPLSQL: Copy coverage grants to clipboard` | Yetki SQL'ini panoya kopyalar | — |
| `utPLSQL: Show Test Explorer` | Testing görünümüne odaklanır | — |
| `utPLSQL: Switch connection profile...` | Etkin bağlantı profilini değiştirir (QuickPick) | Durum çubuğuna tıklayın (etkin profille) |
| `utPLSQL: New connection profile...` | Bir profil oluşturmak ve etkinleştirmek için sihirbaz | — |
| `utPLSQL: Manage connection profiles` | Ayarları `utplsql.profiles` konumunda açar | — |
| `utPLSQL: Import connections from SQL Developer` | SQL Developer'dan bağlantıları içe aktarır (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Etkin dosyanın altındaki testin hata ayıklama oturumunu başlatır | — |
| `utPLSQL: Açıklama önbelleğini yeniden oluştur` | utPLSQL açıklama önbelleğini veritabanında yeniden oluşturur ve ağacı yeniler | — |
| `utPLSQL: İmleçteki testi hata ayıkla` | İmleç altındaki `%test`/`%suite` için hata ayıklama oturumu başlatır | — |
| `utPLSQL: Başarısız testleri hata ayıkla` | Son çalıştırmada başarısız olan testler için hata ayıklama oturumu başlatır (birden fazlaysa QuickPick) | — |
| `utPLSQL: Son çalıştırmayı hata ayıkla` | Son çalıştırmanın hata ayıklama oturumunu başlatır | — |
| `utPLSQL: Hata ayıklama için derle` | Seçili dosya/klasör nesnesini hata ayıklama bilgileriyle derler | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Cüzdan parolasını ayarla` | Etkin profilin cüzdan parolasını ayarlar/temizler (SecretStorage) | — |
| `utPLSQL: Reporter ile çalıştır (dışa aktar)` | Seçimi seçilen reporter ile çalıştırır ve çıktıyı Output/dosyaya yazar (sonuçları değiştirmez) | Test Explorer → menu do item |
| `utPLSQL: Test paketi oluştur…` | bir `.pks`/`.pkb` veya veritabanı nesnesinden, her rutin için bir `%test` içeren `ut_<paket>.pks` üretir (`utplsql.generate.*` seçenekleri) | — |
| `utPLSQL: İlgili testleri çalıştır` | üretim `.pks`/`.pkb`/`.sql` dosyasında `ut_<nesne>` kuralına göre paketleri çalıştırır | — |
| `utPLSQL: Kapsamı değiştir` | Oturum kapsam modunu değiştirir (durum çubuğuna tıklayın). | — |
| `utPLSQL: Testleri etikete göre çalıştır...` | Seçilen etiketlerle eşleşen suite/testleri çalıştırır (`!tag` hariç tutar). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) bir **palet komutu değildir** — "utPLSQL Setup"
> tanılamasının iç bir hızlı düzeltmesidir (utPLSQL şemasındaki geçersiz nesneler).

## Klavye kısayolları

Tüm kısayollar `Ctrl+Shift+U` önekini kullanır (Mac'te `Cmd+Shift+U`):

| Kısayol | Komut |
|---|---|
| `Ctrl+Shift+U R` | Tüm testleri çalıştır |
| `Ctrl+Shift+U T` | Dosyadaki testleri çalıştır |
| `Ctrl+Shift+U Shift+T` | Dosyadaki testleri kapsamla çalıştır |
| `Ctrl+Shift+U F` | Testleri yenile |
| `Ctrl+Shift+U I` | utPLSQL bilgisini göster |
| `Ctrl+Shift+U C` | Oturum bağlantısını temizle |
| `Ctrl+Shift+U L` | Sonuncuyu yeniden çalıştır |
| `Ctrl+Shift+U U` | İmleçte çalıştır |
| `Ctrl+Shift+U X` | Yalnızca başarısızları çalıştır |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | İlgili testleri çalıştır |
| `Ctrl+Shift+U D` | İmleçteki testi hata ayıkla |
| `Ctrl+Shift+U Shift+D` | Başarısız testleri hata ayıkla |
| `Escape` | Çalıştırmayı iptal et |

## Kapsam (Coverage)

- **Çalıştırılan** satırlar kenar boşluğunda yeşil olur; **çalıştırılmayan** satırlar kırmızı olur.
- **Test Coverage** sekmesi **dosya/klasör başına yüzdeyi** gösterir.



Uzantı `utplsql.sourcePath` üzerinden kapsamı kaynak dosyalara eşler. `-owner`
bağlantıdan (veya `utplsql.coverageOwner`'dan) türetilir.

## Raporlayıcılar

Uzantı her zaman **iki** varsayılan raporlayıcı içerir:
`ut_documentation_reporter` (stdout) ve
`ut_junit_reporter` (sonuçlar → Test Explorer).
`ut_coverage_cobertura_reporter` ise **yalnızca kapsamla çalıştırıldığında** eklenir.

**Dinamik doğrulama** — kapsamla çalıştırmadan önce, uzantı veritabanını
`TABLE(ut_runner.get_reporters_list())` üzerinden sorgular. Veritabanında
`UT_COVERAGE_COBERTURA_REPORTER` yoksa (örn. eski utPLSQL),
kapsam çıktıda bir uyarıyla atlanır. Test çalıştırması asla
engellenmez.

**Ek sabit raporlayıcılar** — `utplsql.additionalReporters` ayarı:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Varsayılan raporlayıcılar, burada listelense bile otomatik olarak
yinelenmekten (dedupe) çıkarılır.

**Oturuma özel reporter** — **Ek reporter seç...** komutu veritabanı listesiyle bir QuickPick açar; seçilen reporter oturumda saklanır ve **sonraki çalıştırmada uygulanır**.

## Veritabanı gereksinimleri

**Kapsam (coverage)** (her zaman) — profilleyiciyi etkinleştirir:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Bu olmadan testler çalışır ancak kapsam **boş** gelir.

**Diğer şemalarda test keşfi** (utPLSQL **paylaşılan** kurulum, örn. sahibi `UT3`):
framework'ün uygulama şemalarının testlerini görmesi ve ayrıştırması için utPLSQL sahibinin
o şemaların **sözlüğünü okuması** gerekir:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` tek başına YETERLİ DEĞİLDİR** — bu görünümlerde **doğrudan** yetkiler gerekir
  (çünkü definer bağlamında `dbms_assert.sql_object_name`).
- utPLSQL **DDL tetikleyicisi** de kurulmuş olmalıdır (ek açıklama önbelleğini güncel tutar).
- Doğrulama (sahip olarak): `SELECT ut_metadata.get_source_view_name FROM dual;` `dba_source` döndürmelidir.

> **Şema başına** kurulumlarda (utPLSQL testlerle aynı şemada), bu şemalar arası yetkiler **gerekli
> değildir** — framework kendi kaynağını okur.

## Bilinen sınırlamalar

- Sonuç→test eşlemesi paket adı + test adı/açıklamasıyla yapılır;
  farklı paketlerdeki aynı açıklamalar belirsizlik yaratabilir (dizin
  pakete göre kapsamlanarak bu en aza indirilir).
- Keşif `.pks` (şema) dosyalarını okur; `%suite`/`%test` ek açıklamalarını şemada tutun.

## Sorun giderme

| Belirti | Olası neden | Çözüm |
|---|---|---|
| Paketler görünmüyor | Veritabanı bulunamadı | Tanılama için `utPLSQL: Validate setup` çalıştırın |
| Boş kapsam | `GRANT EXECUTE ON DBMS_PROFILER` eksik | [Veritabanı gereksinimleri](#veritabanı-gereksinimleri) içindeki yetkileri çalıştırın veya `utPLSQL: Copy coverage grants to clipboard` kullanın |
| Boş kapsam | Oracle 12.2+ ek yetkiler gerektirir | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Neden belirtilmeyen derleme hatası | PL/SQL sözdizimi hatası olan kod | `utplsql.compilationDiagnostics.enabled` seçeneğini açık tutun (varsayılan); `ALL_ERRORS` kaynaklı hatalar bir çalıştırmadan sonra Problems Panel'inde görünür |
| Bağlantı hatası | Hatalı biçimli dize veya erişilemeyen veritabanı | `utPLSQL: Validate setup` kullanın |
| Çalışırken zaman aşımı | Testler `timeoutMinutes` değerinden uzun sürüyor | `utplsql.timeoutMinutes` değerini artırın |
| `%suite` tanınmıyor | Dosyada `%suite`/`create package` eksik veya `%test` `PROCEDURE` olmadan | Şemayı kontrol edin; `utPLSQL: Refresh tests` çalıştırın |
| CodeLens görünmüyor | `editor.codeLens` devre dışı veya çakışma | `"editor.codeLens": true` ayarlayın; `utplsql.codeLens.enabled` değerini kontrol edin |
| Kısayollar çalışmıyor | Başka bir uzantıyla veya VSCode kısayoluyla çakışma | Dosya → Tercihler → Klavye Kısayolları'na gidin ve yeniden tanımlamak için `utplsql` arayın |
| Tanılama gerekli | Uzantının dahili olarak ne yaptığı belirsiz | Extension Host konsolunda isteğe bağlı tanılama günlükleri (bağlantı/keşif/kapsam hatalarının bağlamı) için VSCode'u başlatmadan önce `UTPLSQL_DEBUG=1` ayarlayın |

## Feragatname

Bu bağımsız bir topluluk projesidir. utPLSQL çerçeve ekibi veya Oracle Corporation ile bağlantılı değildir; onlar tarafından onaylanmaz veya desteklenmez. utPLSQL ve Oracle, ilgili sahiplerinin ticari markalarıdır.

## Destek

Bu uzantı işinize yarıyorsa, bakımını bir kahveyle destekleyebilirsiniz — tamamen isteğe bağlı. ☕

[☕ Bana bir kahve ısmarla](https://buymeacoffee.com/gilclebera)

## Lisans

MIT © Gil Cleber Barboza

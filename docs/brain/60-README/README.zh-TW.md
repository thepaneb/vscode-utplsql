---
tipo: readme
status: ativo
locale: zh-tw
titulo: "README (zh-tw)"
publicar: README.zh-TW.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · **中文(繁體)** · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

在 VS Code 中直接執行與偵錯 **utPLSQL**（Oracle PL/SQL）測試 — 原生 **Test Explorer**、視覺化覆蓋率、PL/SQL 偵錯工具，以及透過 `node-oracledb` 的 **Oracle 直連執行**。支援 **26 種語言**；需要 **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer 與執行

- 🧪 **原生 Test Explorer** — 套件與測試顯示在測試檢視中；可依測試、套件、檔案或資料夾執行。
- 🔍 **CodeLens** — 在編輯器中的 `%suite` 與 `%test` 上提供 Run/Run with Coverage 按鈕，無需離開程式碼。
- 🧬 **PL/SQL 語言識別** — 探索、CodeLens 與裝飾遵循 `utplsql.discovery.languageIds`（預設 `plsql`、`sql`、`oracle-sql`）與 `files.associations`；`.pls`、`.plb`、`.tps`、`.tpb`、`.vw` 及自訂副檔名也可用。
- ✂️ **程式碼片段** — 用於 utPLSQL annotation（`%suite`、`%test`、`%context`、lifecycle、`%tags`/`%throws`）與主要 `ut.expect` matcher 的 `ut-` 片段，可在 `sql` 與 `plsql` 中使用。
- ⌨️ **鍵盤快捷鍵** — `Ctrl+Shift+U` 前綴 + 按鍵用於主要命令（R = Run All、T = Run File、L = Rerun Last 等）。
- 🖱️ **上下文選單** — 在資源管理器或編輯器中，對**資料夾**或 **`.pks`/`.pkb`** 檔案按一下滑鼠右鍵即可執行測試。
- 🔁 **智慧重新執行** — Rerun Last、Run at Cursor、Run Failed Only 只需一個快捷鍵。
- 🧩 **Schema 感知的樹狀結構** — 在 Test Explorer 中依 Schema > Package > Suite > Test 組織測試。
- 🏷️ **標籤與隨機順序** — 使用 `utplsql.tags`（例如 `fast & !integration`）或 `utPLSQL: Run Tests by Tag...` 命令（多選 QuickPick；`!tag` 表示排除）篩選測試，並以可重現的種子隨機順序執行（`utplsql.run.randomOrder`）。
- 🧭 **依標籤的樹狀結構** — 使用 `utplsql.organization = tag` 將 Test Explorer 組織為 **Tag > Suite > Test**（含多個標籤的套件會出現在每個標籤下），並以 `utplsql.showTagsInTree` 在標籤上顯示 `[tag1, tag2]`。
- 🏗️ **測試套件鷹架** — 從 `.pks`/`.pkb` 或資料庫物件產生 `ut_<套件>.pks`，每個例行程式一個 `%test`，並使用 `utplsql.generate.*` 選項。
- ⏱️ **耗時與持久化** — 上次執行結果（狀態、訊息與每個測試的耗時）在重新開啟工作區後仍會保留；可選擇在測試標籤顯示 `(1.2s)`（`utplsql.showTestDuration`）。
- 🔗 **相關測試** — 在生產 `.pks`/`.pkb`/`.sql` 中，依 `ut_<物件>` 慣例執行套件（`Ctrl+Shift+U Shift+R`）。
- ♻️ **儲存時自動執行** — 使用 `utplsql.autoRun = onSave` 重新執行已儲存 `.pks` 的套件，支援每個檔案的防抖（`utplsql.autoRunDelayMs`）以及執行中時的佇列原則（`utplsql.autoRunQueue`：`skip`/`replace`）。
- 🗄️ **資料庫優先探索** — 從 `ut_runner.get_suites_info` 建構樹狀結構，並從命令面板重建註解快取。
- 🌳 **延遲載入的測試樹** — 在 `schema` 模式下，package/suite/test 於展開時按需解析，因此大型 schema 可即時開啟。
- 📁 **多根工作區** — 每個工作區資料夾擁有自己的測試套件，探索、執行與涵蓋率各自獨立。
- 🚀 **Oracle 直連（透過 node-oracledb）** — 即時串流，無需等待批次執行完成。
- 📜 **SQL 指令碼** — 在目前連線設定檔上執行目前指令碼、Explorer 中的檔案或整個資料夾（支援 charset、`DBMS_OUTPUT` 與 `stopOnError`）。

### 覆蓋率

- 📊 **視覺化涵蓋率** — 每一行帶有彩色邊線（已涵蓋/未涵蓋），並在 **Coverage** 分頁中顯示每個檔案的百分比。
- 📈 **陳述式與檢視涵蓋率** — Coverage 分頁顯示每個檔案的陳述式百分比（PROCEDURE/FUNCTION），並透過 `V$SQL` 追蹤執行的檢視。
- 🎯 **涵蓋範圍** — 透過 `utplsql.coverage.*` 包含/排除物件與 schema/物件正則，移除框架雜訊並納入動態到達的物件。
- 🗂️ **虛擬資料庫來源** — 沒有本機檔案時，*jump to failure* 與涵蓋率會開啟從 `ALL_SOURCE` 解析的唯讀文件（`utplsql-source:/…`）。
- 🧾 **HTML 覆蓋率報告** — 設定 `utplsql.coverage.htmlReport` 後，執行會寫入 `test-results/coverage.html`，並提供 **在瀏覽器中開啟** / **儲存至檔案…**，不會阻塞 Test Explorer。

### 偵錯工具

- 🐛 **PL/SQL 除錯** — 透過 `DBMS_DEBUG` 對 utPLSQL 測試進行中斷點與逐步除錯（原生除錯介面卡）；可從命令面板除錯**游標處**、**失敗的**測試或**上次執行**（`utPLSQL: Debug Test at Cursor`、`Debug Failed Tests`、`Debug Last Run`）。

### 連線與安全性

- 🔌 **連線設定檔** — 透過狀態列或命令面板，儲存並切換多個環境（DEV/TEST/PROD），支援依設定檔自訂設定。
- 🔐 **thin 模式下的 TNS + wallet** — `utplsql.connections.tnsAdminPath` 在 thin 驅動中解析 `tnsnames.ora` 別名（回退至 SQL Developer/`TNS_ADMIN`）；設定檔的 `walletLocation` 與 `utPLSQL: Set wallet password` 將 wallet 密碼保存在 SecretStorage。; wallet 密鑰綁定至設定檔的 `connection`；變更連線會捨棄已儲存的密碼（舊格式會在首次讀取時移轉）。
- ⚡ **增量重建索引** — file 模式下 watcher 依 URI 防抖，只重建變更 suite 的索引；tag/schema 與大量變更會回退至 full refresh（PRD-103）。
- 🧹 **閒置 pool 清理** — `utplsql.oraclePoolCloseAfterRun` 在最後一次 run/coverage/export/discovery 後關閉閒置的 Oracle pool 連線；關閉此設定可保持 pool 溫熱。
- 🪶 **輕量啟用** — 擴充功能僅在 PL/SQL 工作區啟用；setup 驗證為惰性、記憶化，啟用時從不開啟 Oracle。
- 🔎 **追蹤與效能** — opt-in 的 `utplsql.trace` 與 `utplsql.perf.enabled`/`perf.reportFile` 量測 discovery、tree build、run、polling 與 XML parsing；預設關閉，且從不記錄憑證。
- 🔒 **連線安全強化** — 連線設定改為 `machine` 範圍，擴充功能在不受信任的工作區中停用，設定檔密碼與連線綁定。
- 🔧 **安裝診斷** — 主動驗證連線、授權與版本，並提供快速修復。

### 報告

- 🧾 **Run with Reporter (Export)** — 以任意資料庫 reporter 執行選取範圍，並將輸出寫入 Output 或檔案（`utplsql.reporter.*`），不改變 Test Explorer 中的結果。

### UX 與診斷

- ✅ **內嵌裝飾** — 執行後在編輯器中顯示 ✓/✗/⚠ 圖示，並帶有失敗提示與概覽標尺。
- 🔬 **內嵌期望 × 實際差異** — 斷言失敗時，Test Explorer 會顯示 VS Code 的**原生 diff**，其中包含從 reporter 訊息擷取的 *Expected*/*Actual* 值。
- 📌 **狀態列** — 顯示通過/失敗數量、持續時間與即時進度的指示器；點擊**涵蓋率切換**可切換工作階段的涵蓋率模式（`utPLSQL: Toggle Coverage`）。
- 🎯 **跳轉至失敗** — 直接導覽到失敗的斷言所在行（透過原生的 "Go to Error"）。
- 🧱 **編譯診斷** — 每次執行後，PL/SQL 編譯錯誤（`ALL_ERRORS`）會以 source `utPLSQL Compilation` 顯示於 Problems Panel（設定 `utplsql.compilationDiagnostics.enabled`）。
- ⏳ **進度與取消** — 長時間執行會顯示含計數的進度通知與 *Cancel* 按鈕（以及選用的 `utplsql.timeoutMinutes`）。
- 🌍 **i18n — 26 種語言** — `utplsql.language` 跟隨 VSCode（26 locales：pt-br、en、en-gb、es、zh-cn、zh-tw、ja、de、fr、it、ko、ru、tr、pl、cs、hu、bg、el、id、ro、sr、th、uk、vi、ar、he）。


## 安裝

可以透過兩種方式安裝擴充功能：

1. **從 Marketplace：** 在 VSCode 擴充功能面板（`Ctrl+Shift+X`）中搜尋 **utPLSQL Test Runner**，然後點擊 **Install**。
2. **手動安裝（.vsix）：** 下載所需版本的 `.vsix` 檔案並在 VSCode 中安裝：
   * **透過命令列：** `code --install-extension vscode-utplsql-<version>.vsix`
   * **透過介面：** 開啟擴充功能面板（`Ctrl+Shift+X`），點擊右上角的三個點 `...`，然後選擇 **Install from VSIX...**。

## 環境需求

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** 已安裝到 Oracle 資料庫中。
- 只需資料庫即可 — VSIX 已包含精簡版 `oracledb` 驅動程式（無需 Instant Client）。

**Oracle / utPLSQL 相容性：**

| Oracle | utPLSQL | 說明 |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | 建議；charset 為 `AL32UTF8`。 |
| 12.2 | 僅 v3.1.x | v3.2.x 無法編譯（`PLS-00222`）。映像的 `WE8DEC` 會遺失無法表示的字元（例如 `€`）；精簡驅動程式會忽略 `NLS_LANG`。 |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |
- **VSCode 1.125+** (Node 24).

擴充功能只是「圖形化用戶端」— 真正執行測試的是資料庫，透過 node-oracledb 直連。

## 連線

擴充功能需要一個 Oracle 連線字串來執行測試。解析順序如下：

1. **啟用的連線設定檔** — `utplsql.activeProfile` 指向 `utplsql.profiles` 中的某個設定檔（會覆蓋以下所有項目）。
2. **`utplsql.connection` 設定** — 從專案/使用者的 `settings.json` 中讀取。
3. **`UTPLSQL_CONN` 環境變數** — 在開啟 VSCode 之前設定。
4. **工作階段快取** — 如果使用者已經透過提示輸入過連線。
5. **提示使用者** — 詢問，並僅在目前工作階段中保留於記憶體。

連線設定檔（`utplsql.profiles`）也可以依環境覆蓋 `sourcePath`、`coverageOwner` 等 — 請參閱設定表中的 `utplsql.activeProfile`。

⚠️ **安全性建議：** 連線字串包含密碼。**請勿**在共用環境中使用
`utplsql.connection` 設定（settings.json 可能會被版本管理或對其他人可見）。
請改用 **`UTPLSQL_CONN` 環境變數**：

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

如果設定與環境變數均未定義，擴充功能會詢問連線，並僅在工作階段期間保留於記憶體 — 使用命令
**utPLSQL: Clear session connection**（命令面板）來清除它。

**接受的格式：**
- **EZ Connect**：`user/pass@//host:1521/service`
- **TNS 別名**：`user/pass@tns_alias`
- **錢包（Oracle Cloud）**：`user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **強化設定：** 連線設定為 **`machine` 範圍**；擴充功能在**不受信任的工作區中停用**；設定檔密碼**繫結至其連線**。 (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## 運作方式

擴充功能透過 node-oracledb 直連 Oracle 資料庫執行測試。

無暫存檔，無需等待批次執行完成。結果會**在每個測試結束時**立即顯示在
Test Explorer 中。

## 設定

| 設定 | 預設值 | 說明 |
|---|---|---|
| `utplsql.connection` | `""` | Oracle 連線。**留空**並使用 `UTPLSQL_CONN` 環境變數，以避免儲存密碼。若兩者皆為空，擴充功能會詢問（僅在工作階段中保留）。 |
| `utplsql.sourcePath` | `install` | 正式程式碼的資料夾（用於將涵蓋率對應到檔案）。 |
| `utplsql.includePatterns` | `["**/*.pks"]` | 用於探索含 `%suite`/`%test` 規格的 glob 模式。若測試位於 `.sql`，請使用 `["**/*.sql"]`。 |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | 在探索、CodeLens 與裝飾中視為 PL/SQL 的語言 ID。副檔名來自已安裝的擴充功能與 `files.associations`；使用 `["plsql"]` 可避免掃描 `.sql`。 |
| `utplsql.discovery.retryAttempts` | `2` | 資料庫探索暫時性故障（網路/逾時）的額外重試次數。0 表示停用；驗證與權限錯誤永不重試。 |
| `utplsql.discovery.cacheTtlSeconds` | `30` | Oracle 中繼資料（`get_suites_info`、報告器與 utPLSQL 結構描述前綴）記憶體快取的 TTL（秒）。0 表示停用快取。 |
| `utplsql.generate.testPackagePrefix` | `ut_` | 產生的測試套件名稱前置字串。 |
| `utplsql.generate.testPackageSuffix` | `""` | 產生的測試套件名稱後置字串。 |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | 生產套件每個例行程式產生的 `%test` 數量。 |
| `utplsql.generate.generateComments` | `true` | 在每個產生的 `%test` 加入 `-- TODO`。 |
| `utplsql.showTestDuration` | `false` | 在測試標籤後附加上次執行的耗時（例如 `(1.2s)`）。 |
| `utplsql.coverageOwner` | `""` | 被涵蓋物件的 schema 擁有者。留空 = 使用連線使用者（大寫）。 |
| `utplsql.coverage.schemes` | `[]` | 涵蓋的 schema（`a_coverage_schemes`）。留空 = 連線使用者（或 `utplsql.coverageOwner`）。 |
| `utplsql.coverage.includeObjects` | `[]` | 要納入涵蓋的物件，格式為 `OWNER.NAME`（例如 `["APP.MY_PKG"]`）。適用於僅透過動態方式到達的物件。 |
| `utplsql.coverage.excludeObjects` | `[]` | 要從涵蓋中排除的物件，格式為 `OWNER.NAME`（例如 `["UT3.UT_COVERAGE"]`）。 |
| `utplsql.coverage.includeSchemaExpr` | `""` | 要納入涵蓋的 schema 正則（例如 `^APP$`）。 |
| `utplsql.coverage.includeObjectExpr` | `""` | 要納入涵蓋的物件正則。 |
| `utplsql.coverage.excludeSchemaExpr` | `""` | 要從涵蓋中排除的 schema 正則。 |
| `utplsql.coverage.excludeObjectExpr` | `""` | 要從涵蓋中排除的物件正則（例如 utPLSQL 框架用 `^UT_`）。 |
| `utplsql.coverage.htmlReport` | `false` | 將覆蓋率 HTML 報告寫入 `test-results/coverage.html`，並在執行後提供 **在瀏覽器中開啟** / **儲存至檔案…**（fire-and-forget）。 |
| `utplsql.timeoutMinutes` | `60` | 執行逾時（分鐘）。 |
| `utplsql.dbmsOutput` | `false` | 在測試工作階段中啟用 `DBMS_OUTPUT`。 |
| `utplsql.additionalReporters` | `[]` | 每次執行都要包含的額外 reporters（例如 `["ut_coverage_html_reporter"]`）。預設（documentation、junit）一律包含，無需列出。 |
| `utplsql.reporter.clientCharacterSet` | `""` | **Run with Reporter (Export)** 的用戶端字元集（`a_client_character_set`）。留空使用 reporter 預設值。 |
| `utplsql.reporter.colorConsole` | `false` | 在匯出中為文字主控台 reporter 啟用 ANSI 色彩（`a_color_console`）。 |
| `utplsql.tags` | `""` | 用於篩選要執行哪些測試的 utPLSQL 標籤運算式（例如 `fast & !integration`）。留空則執行全部。 |
| `utplsql.run.randomOrder` | `false` | 以隨機順序執行測試，以揭示測試之間的順序依賴。 |
| `utplsql.run.randomOrderSeed` | `0` | 隨機順序的種子。`0` = 由資料庫選擇（不可重現）；大於 0 可重現相同順序。 |
| `utplsql.codeLens.enabled` | `true` | 在 `%suite` 與 `%test` 上顯示 Run/Run with Coverage CodeLens 按鈕。 |
| `utplsql.statusBar.enabled` | `true` | 在狀態列中顯示測試狀態指示器。 |
| `utplsql.decorations.enabled` | `true` | 在執行後於 `%suite` 與 `%test` 行上顯示通過/失敗裝飾。 |
| `utplsql.oraclePoolMin` | `2` | Oracle 執行器連線集區（node-oracledb）中保留的最小連線數。 |
| `utplsql.oraclePoolMax` | `10` | Oracle 執行器連線集區（node-oracledb）中的最大連線數。 |
| `utplsql.oraclePoolIncrement` | `1` | 擴充 Oracle 執行器連線集區（node-oracledb）時的增量。 |
| `utplsql.oraclePoolPingInterval` | `60` | 閒置集區連線健康檢查之間的秒數（node-oracledb）。`0` = 每次取出連線時皆 ping。 |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | 驅動程式模式：`thin`（純 JavaScript，不需原生用戶端）或 `thick`（使用 Oracle Instant Client）。僅在需要 NNE（原生網路加密）的資料庫上使用 `thick`；需要 `utplsql.oracleClientLibDir` 並重新載入視窗。 |
| `utplsql.oracleClientLibDir` | `""` | Oracle Instant Client 目錄。當 `utplsql.oracleClientMode` 為 `thick` 時必填（例如 `C:\oracle\instantclient_23_5`）。 Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| 除錯不會在斷點停下 | 套件編譯時沒有除錯資訊，或缺少除錯授權 | 使用 `PLSQL_OPTIMIZE_LEVEL <= 1` 編譯（或 `ALTER PACKAGE ... COMPILE DEBUG`），並授予 `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. `test_*.pkb` 中的中斷點可能不會命中（utPLSQL 透過動態 SQL 執行測試）；請將中斷點設在被測程式碼中。 |
| `utplsql.oracleClientConfigDir` | `""` | 包含 `sqlnet.ora`/`tnsnames.ora` 的 Oracle 設定目錄（TNS_ADMIN）。選用；僅 thick 模式使用。 |
| `utplsql.connections.tnsAdminPath` | `""` | 包含 `tnsnames.ora` 的目錄，用於在 **thin 驅動中解析 TNS 別名**。順序：此設定 → `sqldeveloper.connections.tnsConfiguration.path` 的使用者/機器值 → `TNS_ADMIN`。 |
| `utplsql.organization` | `file` | 樹狀結構組織：`file`（依路徑）、`schema`（Schema > Package > Suite > Test）或 `tag`（Tag > Suite > Test）。在 `schema` 模式時，若工作區中沒有 `.pks` 檔案，也會從資料庫（`ut_runner.get_suites_info`，無法使用時回退至 `ALL_OBJECTS`/`ALL_SOURCE`）探索套件 — 使用虛擬 URI `utplsql-db:/`（可執行並跳轉至失敗；無 CodeLens/裝飾）。 · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | 用於從路徑擷取 schema 的 glob 模式。使用 `{schema}` 作為佔位符。在 `schema` 模式中，模式基礎目錄下方的目錄（例如 `db/*`）定義了要在資料庫中查詢的 schema。 |
| `utplsql.discovery.source` | `auto` | `schema` 模式下測試樹的來源：`auto` 使用資料庫 API（`ut_runner.get_suites_info`），無法使用時回退到 `ALL_SOURCE`/檔案；`database` 要求使用 API；`file` 關閉資料庫探索。 |
| `utplsql.refreshDebounceMs` | `300` | 在重新整理 Test Explorer 之前，合併 `.pks`/`.pkb` 檔案監看事件的防抖時間（毫秒）。 |
| `utplsql.compilationDiagnostics.enabled` | `true` | 將資料庫中的 PL/SQL 編譯錯誤（`ALL_ERRORS`）以編輯器底線形式顯示，並顯示於「問題」面板中（來源 "utPLSQL Compilation"）。 |
| `utplsql.setupDiagnostics.enabled` | `true` | 顯示設定診斷（連線、授權、版本）以及 **utPLSQL 安裝完整性**（UT3 schema 中的無效物件，帶有「Recompile UT3」快速修復）並附上快速修復動作。 |
| `utplsql.showTagsInTree` | `false` | 將每個套件/測試的 `%tags` 作為 `[tag1, tag2]` 後綴新增至 Test Explorer 標籤。 |
| `utplsql.autoRun` | `off` | 儲存時自動執行（watch 模式）：`off` 或 `onSave`（重新執行已儲存 `.pks` 的套件）。 |
| `utplsql.autoRunDelayMs` | `500` | 自動執行的檔案層級防抖（毫秒）；同一檔案的快速儲存只觸發一次執行。 |
| `utplsql.autoRunQueue` | `skip` | 當自動執行在執行期間觸發時：`skip` 忽略，`replace` 重新排程。 |
| `utplsql.profiles` | `[]` | 已儲存的 Oracle 連線設定檔（名稱、連線，以及對 `sourcePath`/`coverageOwner` 等的覆蓋），用於切換環境。**密碼保存在作業系統鑰匙圈（VS Code SecretStorage）中，而非設定中** — `connection` 欄位僅儲存 `user@//host:port/service`。帶有內嵌密碼的舊設定檔會在首次使用時自動遷移。 (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | 作用中設定檔的 ID（`utplsql.profiles`）。設定時，會覆蓋 `utplsql.connection`。 |
| `utplsql.sqlCoverageEnabled` | `false` | 透過 `V$SQL` 追蹤執行的檢視（布林涵蓋率）。需要 `GRANT SELECT ON V$SQL`。 |
| `utplsql.debugger.enabled` | `true` | 啟用 PL/SQL 測試除錯（`DBMS_DEBUG`）。需要 `node-oracledb` + 授權。 使用除錯資訊編譯目標套件（`PLSQL_OPTIMIZE_LEVEL <= 1`），並授予 `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`。 |
| `utplsql.debugger.stopOnException` | `true` | 在除錯期間於 PL/SQL 例外上暫停。 |
| `utplsql.debugger.timeoutSeconds` | `300` | 除錯工作階段的逾時（秒）。 |
| `utplsql.debugger.compileOnDebug` | `false` | 在啟動偵錯工作階段之前，使用偵錯資訊編譯物件（`ALTER … COMPILE DEBUG`）。 |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | 執行時期訊息的語言。`auto` 跟隨 VSCode（pt、zh-tw/zh-hk、zh、es、ja、de、fr、it、ko、ru、tr、pl、cs、hu、bg、el、id、ro、sr、th、uk、vi、ar、he、en-gb；否則為 en）。涵蓋 **26 個地區設定**。 |

範例（專案 `.vscode/settings.json`）：

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

並且，在開啟 VSCode 之前（或於 PowerShell 設定檔中）：

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### 給貢獻者

在專案根目錄（gitignored）建立一個 `.env` 檔案，內含整合測試所使用的環境變數：

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## 使用方式

1. 開啟 PL/SQL 專案（包含程式碼與測試套件）。
2. 在資料庫中編譯程式碼與測試（Oracle 擴充功能 / SQLcl）。
3. 開啟 **Testing** 檢視 → 套件會顯示出來。
4. 執行：
   - 透過 **CodeLens** — 在編輯器中每個 `%suite` 與 `%test` 上提供 ▶ Run/Run with Coverage 按鈕。
   - 透過每個測試/套件旁的**邊線**，或
   - 透過**鍵盤快捷鍵**（`Ctrl+Shift+U R` = Run All、`Ctrl+Shift+U T` = Run File 等），或
   - Test Explorer 檢視的 **Run Tests** 按鈕，或
   - **按一下滑鼠右鍵**資料夾/檔案 → *utPLSQL: Run tests…*（含或不含涵蓋率）。
5. 執行後，檢視：
   - 編輯器中測試註解旁的**內嵌裝飾**（✓/✗/⚠）。
   - 顯示通過/失敗數量與總持續時間的**狀態列**。
   - 顯示詳細結果的 **Test Explorer**。
6. 若要涵蓋率，請使用 **Run with Coverage** 設定檔（或「with coverage」選單項目）。
7. 若要快速重複執行：
   - `Ctrl+Shift+U L` — **Rerun Last**（重複上次的執行，含或不含涵蓋率）。
   - `Ctrl+Shift+U U` — **Run at Cursor**（執行游標下的 `%test`/`%suite`）。
   - `Ctrl+Shift+U X` — **Run Failed Only**（僅執行失敗的測試）。
8. **Oracle 直連（串流）：** 無需安裝任何東西 — VSIX 已包含精簡版 `oracledb` 驅動程式。
9. 若要診斷，請使用命令面板中的 `utPLSQL: Show information` — 顯示版本資訊並附複製選項。
10. **utPLSQL: Select additional reporter...** — QuickPick 列出資料庫中可用的 reporters。
11. **utPLSQL: Cancel run** — 停止正在執行的執行（執行期間按 `Escape`）。
12. **utPLSQL: Refresh tests** — 強制重新探索 `.pks`。

> 💡 **撰寫測試時：** 解析器是以 token 驅動 — 只要檔案中有 `%suite`
> 與 `create package` 宣告，以及每個 `%test` 後接其
> `PROCEDURE` 即可。沒有空白行的要求。

### 支援的註解（v0.10.0+）

除了 `%suite` 與 `%test` 之外，探索也了解：

| 註解 | 對 Test Explorer 的影響 |
|---|---|
| `-- %disabled` | 套件或測試**不會顯示**在樹狀結構中（探索時略過） |
| `-- %throws(-20001)` | 標記該測試預期會丟出例外 20001（`expectedError` 中繼資料） |
| `-- %tags(fast, critical)` | 測試標籤；使用 `utplsql.tags` 設定篩選執行（例如 `fast & !integration`） |
| `-- %displayname(Name)` | 顯示的自訂名稱，取代 `%test` 描述 |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | 以生命週期鉤子（中繼資料）標記套件 |

註解不區分大小寫。在套件標頭（`%suite` 與第一個 `%test` 之間）中，
它們套用於套件；在 `%test` 之後，則套用於測試。

## 命令

所有擴充功能命令（命令面板 `Ctrl+Shift+P` 前綴 `utPLSQL:`）：

| 命令 | 說明 | UI 快捷鍵 |
|---|---|---|
| `utPLSQL: Run all tests` | 執行工作區中的所有套件 | Testing 檢視中的 ▶ 按鈕 |
| `utPLSQL: Run tests in this file` | 執行作用中 `.pks`/`.pkb` 的套件 | 滑鼠右鍵 → 檔案 |
| `utPLSQL: Run tests in this file with coverage` | 同上，但使用涵蓋率設定檔 | 滑鼠右鍵 → 檔案 |
| `utPLSQL: Run tests in this folder` | 執行所選資料夾的套件 | 滑鼠右鍵 → 資料夾 |
| `utPLSQL: Run tests in this folder with coverage` | 同上，但使用涵蓋率設定檔 | 滑鼠右鍵 → 資料夾 |
| `utPLSQL: Refresh tests` | 強制重新探索 `.pks` | — |
| `utPLSQL: Cancel run` | 停止正在執行的執行 | — |
| `utPLSQL: Show utPLSQL info` | 版本資訊並附複製選項 | — |
| `utPLSQL: Select additional reporter...` | 列出資料庫 reporters 的 QuickPick | — |
| `utPLSQL: Clear session connection` | 從工作階段快取中移除連線 | — |
| `utPLSQL: Rerun Last` | 重複上次的執行 | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | 執行游標下的測試 | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | 僅重新執行失敗的測試 | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | 執行完整的安裝驗證（連線、UT3 安裝）並顯示結果 | — |
| `utPLSQL: Configure connection` | 在 `utplsql.connection` 開啟設定 | — |
| `utPLSQL: Copy coverage grants to clipboard` | 將授權 SQL 複製到剪貼簿 | — |
| `utPLSQL: Show Test Explorer` | 聚焦 Testing 檢視 | — |
| `utPLSQL: Switch connection profile...` | 切換作用中的連線設定檔（QuickPick） | 點擊狀態列（有作用中設定檔時） |
| `utPLSQL: New connection profile...` | 建立並啟用設定檔的精靈 | — |
| `utPLSQL: Manage connection profiles` | 在 `utplsql.profiles` 開啟設定 | — |
| `utPLSQL: Import connections from SQL Developer` | 從 SQL Developer（connections.xml）匯入連線 | — |
| `utPLSQL: Debug test (PL/SQL)` | 對作用中檔案下的測試啟動除錯工作階段 | — |
| `utPLSQL: 重建註解快取` | 重建資料庫中的 utPLSQL 註解快取並重新整理樹狀結構 | — |
| `utPLSQL: 在游標處偵錯測試` | 啟動對游標處 `%test`/`%suite` 的偵錯工作階段 | — |
| `utPLSQL: 偵錯失敗的測試` | 啟動對上次執行中失敗測試的偵錯工作階段（多個時顯示 QuickPick） | — |
| `utPLSQL: 偵錯上次執行` | 啟動對上次執行的偵錯工作階段 | — |
| `utPLSQL: 編譯以供偵錯` | 使用偵錯資訊編譯所選檔案/資料夾的物件 | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: 設定錢包密碼` | 設定/清除使用中設定檔的 Oracle Cloud 錢包密碼（SecretStorage） | — |
| `utPLSQL: 使用 reporter 執行（匯出）` | 使用所選 reporter 執行選取並將輸出寫入 Output/檔案（不改變結果） | Test Explorer → menu do item |
| `utPLSQL: 產生測試套件…` | 從 `.pks`/`.pkb` 或資料庫物件產生 `ut_<套件>.pks`，每個例行程式一個 `%test`，並使用 `utplsql.generate.*` 選項。 | — |
| `utPLSQL: 執行相關測試` | 在生產 `.pks`/`.pkb`/`.sql` 中，依 `ut_<物件>` 慣例執行套件（`Ctrl+Shift+U Shift+R`）。 | — |
| `utPLSQL: 切換覆蓋率` | 切換工作階段覆蓋率模式（點擊狀態列項目）。 | — |
| `utPLSQL: 依標籤執行測試...` | 執行符合所選標籤的套件/測試（`!tag` 表示排除）。 | — |

> **Recompile UT3**（`utplsql.recompileUt3`）**不是**命令面板命令 — 它是
> 「utPLSQL Setup」診斷（utPLSQL schema 中的無效物件）的內部快速修復。

## 鍵盤快捷鍵

所有快捷鍵都使用 `Ctrl+Shift+U` 前綴（Mac 上為 `Cmd+Shift+U`）：

| 快捷鍵 | 命令 |
|---|---|
| `Ctrl+Shift+U R` | 執行所有測試 |
| `Ctrl+Shift+U T` | 執行檔案中的測試 |
| `Ctrl+Shift+U Shift+T` | 執行檔案中的測試並含涵蓋率 |
| `Ctrl+Shift+U F` | 重新整理測試 |
| `Ctrl+Shift+U I` | 顯示 utPLSQL 資訊 |
| `Ctrl+Shift+U C` | 清除工作階段連線 |
| `Ctrl+Shift+U L` | 重新執行上次 |
| `Ctrl+Shift+U U` | 在游標處執行 |
| `Ctrl+Shift+U X` | 僅執行失敗 |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | 執行相關測試 |
| `Ctrl+Shift+U D` | 在游標處偵錯測試 |
| `Ctrl+Shift+U Shift+D` | 偵錯失敗的測試 |
| `Escape` | 取消執行 |

## 涵蓋率

- **已執行**的行會在邊線變綠；**未執行**的行會變紅。
- **Test Coverage** 分頁顯示**每個檔案/資料夾的百分比**。



擴充功能透過 `utplsql.sourcePath` 將涵蓋率對應到源檔案。`-owner`
是從連線推導（或從 `utplsql.coverageOwner`）。

## Reporters

擴充功能一律包含**兩個**預設 reporters：
`ut_documentation_reporter`（stdout）與
`ut_junit_reporter`（結果 → Test Explorer）。
`ut_coverage_cobertura_reporter` **僅在執行涵蓋率時**加入。

**動態驗證** — 在使用涵蓋率執行之前，擴充功能會透過
`TABLE(ut_runner.get_reporters_list())` 查詢資料庫。若
`UT_COVERAGE_COBERTURA_REPORTER` 不存在於資料庫（例如 utPLSQL
過舊），涵蓋率會被略過並在輸出中顯示警告。測試執行
永遠不會被阻擋。

**額外的固定 reporters** — 設定 `utplsql.additionalReporters`：
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
預設 reporters 會自動去重，即使在此處列出亦然。

**工作階段專用 reporter** — 命令 **選擇額外 reporter...** 會開啟資料庫清單的 QuickPick；所選 reporter 會保存在工作階段，並在**下次執行時套用**。

## 資料庫需求

**涵蓋率**（一律）— 啟用 profiler：
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
若無此項，測試可執行，但涵蓋率會是**空的**。

**在 OTHER schemas 中探索測試**（utPLSQL **共用**安裝，例如擁有者 `UT3`）：
為了讓框架能看到並解析應用程式 schema 的測試，utPLSQL 擁有者需要
能**讀取**那些 schema 的**字典**：
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **僅 `SELECT ANY DICTIONARY` 是不夠的** — 它需要那些檢視上的**直接**授權
  （因為 `dbms_assert.sql_object_name` 在 definer context 中）。
- 也必須安裝 utPLSQL **DDL 觸發器**（讓註解快取保持最新）。
- 驗證（以擁有者身分）：`SELECT ut_metadata.get_source_view_name FROM dual;` 應回傳 `dba_source`。

> 在**每 schema** 安裝（utPLSQL 與測試位於同一 schema）中，這些跨 schema 授權
> **不需要** — 框架會讀取自己的原始碼。

## 已知限制

- 結果→測試的對應是依套件名稱 + 測試名稱/描述進行；
  不同套件中相同的描述可能造成歧義（索引
  以套件為範圍以盡量減少此情況）。
- 探索會讀取 `.pks`（規格）；請將 `%suite`/`%test` 註解保留在規格中。

## 疑難排解

| 症狀 | 可能原因 | 解決方案 |
|---|---|---|
| 套件不出現 | 找不到資料庫 | 執行 `utPLSQL: Validate setup` 以取得診斷 |
| 涵蓋率為空 | 缺少 `GRANT EXECUTE ON DBMS_PROFILER` | 在 [資料庫需求](#資料庫需求) 中執行授權，或使用 `utPLSQL: Copy coverage grants to clipboard` |
| 涵蓋率為空 | Oracle 12.2+ 需要額外授權 | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| 編譯錯誤但無提示 | 含 PL/SQL 語法錯誤的程式碼 | 保持 `utplsql.compilationDiagnostics.enabled` 開啟（預設）；執行後，來自 `ALL_ERRORS` 的錯誤會顯示於「問題」面板中 |
| 連線錯誤 | 字串格式錯誤或資料庫無法連線 | 使用 `utPLSQL: Validate setup` |
| 執行時逾時 | 測試耗時超過 `timeoutMinutes` | 增加 `utplsql.timeoutMinutes` |
| `%suite` 無法辨識 | 檔案中缺少 `%suite`/`create package`，或 `%test` 沒有 `PROCEDURE` | 檢查規格；執行 `utPLSQL: Refresh tests` |
| CodeLens 不出現 | `editor.codeLens` 已停用或衝突 | 啟用 `"editor.codeLens": true`；檢查 `utplsql.codeLens.enabled` |
| 快捷鍵無作用 | 與其他擴充功能或 VSCode 快捷鍵衝突 | 前往 File → Preferences → Keyboard Shortcuts 並搜尋 `utplsql` 以重新定義 |
| 需要診斷 | 不清楚擴充功能內部正在做什麼 | 在啟動 VSCode 前設定 `UTPLSQL_DEBUG=1`，以在擴充功能主機主控台中啟用選擇性診斷記錄（連線/探索/涵蓋率失敗的脈絡） |

## 免責聲明

這是一個獨立的社群專案，與 utPLSQL 框架團隊或 Oracle Corporation 沒有任何附屬、認可或贊助關係。utPLSQL 和 Oracle 是其各自擁有者的商標。

## 支持

如果這個擴充功能對你有幫助，你可以用一杯咖啡支持它的維護——完全自願。☕

[☕ 請我喝杯咖啡](https://buymeacoffee.com/gilclebera)

## 授權

MIT © Gil Cleber Barboza

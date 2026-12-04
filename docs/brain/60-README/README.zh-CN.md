---
tipo: readme
status: ativo
locale: zh-cn
titulo: "README (zh-cn)"
publicar: README.zh-CN.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · **中文(简体)** · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

在 VS Code 中直接运行和调试 **utPLSQL**（Oracle PL/SQL）测试 — 原生 **Test Explorer**、可视化覆盖率、PL/SQL 调试器，以及通过 `node-oracledb` 的 **Oracle 直连执行**。支持 **26 种语言**；需要 **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer 与执行

- 🧪 **原生 Test Explorer** — 套件和测试出现在测试视图中；可按测试、套件、文件或文件夹运行。
- 🔍 **CodeLens** — 在编辑器中的 `%suite` 和 `%test` 上提供 Run/Run with Coverage 按钮，无需离开代码。
- 🧬 **PL/SQL 语言标识** — 发现、CodeLens 和装饰遵循 `utplsql.discovery.languageIds`（默认 `plsql`、`sql`、`oracle-sql`）和 `files.associations`；`.pls`、`.plb`、`.tps`、`.tpb`、`.vw` 及自定义扩展名也可用。
- ✂️ **代码片段** — 用于 utPLSQL annotation（`%suite`、`%test`、`%context`、lifecycle、`%tags`/`%throws`）和主要 `ut.expect` matcher 的 `ut-` 片段，可在 `sql` 和 `plsql` 中使用。
- ⌨️ **键盘快捷键** — `Ctrl+Shift+U` 前缀 + 按键用于主要命令（R = Run All，T = Run File，L = Rerun Last 等）。
- 🖱️ **上下文菜单** — 右键单击**文件夹**或 **`.pks`/`.pkb`** 文件（在资源管理器中或编辑器中）即可运行测试。
- 🔁 **智能重新运行** — Rerun Last、Run at Cursor、Run Failed Only 只需一个快捷键。
- 🧩 **Schema 感知的树** — 在 Test Explorer 中按 Schema > Package > Suite > Test 组织测试。
- 🏷️ **标签与随机顺序** — 使用 `utplsql.tags`（例如 `fast & !integration`）或 `utPLSQL: Run Tests by Tag...` 命令（多选 QuickPick；`!tag` 表示排除）筛选测试，并以可复现的种子随机顺序运行（`utplsql.run.randomOrder`）。
- 🧭 **基于标签的树** — 使用 `utplsql.organization = tag` 将 Test Explorer 组织为 **Tag > Suite > Test**（带有多个标签的套件会出现在每个标签下），并用 `utplsql.showTagsInTree` 在标签上显示 `[tag1, tag2]`。
- 🏗️ **测试套件脚手架** — 从 `.pks`/`.pkb` 或数据库对象生成 `ut_<包名>.pks`，每个例程一个 `%test`，使用 `utplsql.generate.*` 选项。
- ⏱️ **耗时与持久化** — 上次运行结果（状态、消息和每个测试的耗时）在重新打开工作区后仍然保留；可选地在测试标签上显示 `(1.2s)`（`utplsql.showTestDuration`）。
- 🔗 **相关测试** — 在生产 `.pks`/`.pkb`/`.sql` 中，按 `ut_<对象>` 约定运行套件（`Ctrl+Shift+U Shift+R`）。
- ♻️ **保存时自动运行** — 使用 `utplsql.autoRun = onSave` 重新运行已保存 `.pks` 的套件，支持按文件防抖（`utplsql.autoRunDelayMs`）以及运行进行中的队列策略（`utplsql.autoRunQueue`：`skip`/`replace`）。
- 🗄️ **数据库优先发现** — 从 `ut_runner.get_suites_info` 构建树，并从命令面板重建注释缓存。
- 🌳 **延迟加载的测试树** — 在 `schema` 模式下，package/suite/test 在展开时按需解析，因此大型 schema 可即时打开。
- 📁 **多根工作区** — 每个工作区文件夹拥有自己的测试套件，发现、执行与覆盖率相互独立。
- 🚀 **Oracle 直连（通过 node-oracledb）** — 实时流式传输，无需等待批处理完成。
- 📜 **SQL 脚本** — 在当前连接配置上运行当前脚本、Explorer 中的文件或整个文件夹（支持 charset，`DBMS_OUTPUT` 和 `stopOnError`）。

### 覆盖率

- 📊 **可视化覆盖率** — 每一行带有彩色边线（已覆盖/未覆盖），并在 **Coverage** 选项卡中显示每个文件的百分比。
- 📈 **语句和视图覆盖率** — Coverage 选项卡显示每个文件的语句百分比（PROCEDURE/FUNCTION），并通过 `V$SQL` 跟踪执行的视图。
- 🎯 **覆盖率范围** — 通过 `utplsql.coverage.*` 包含/排除对象和 schema/对象正则，去除框架噪声并纳入动态到达的对象。
- 🗂️ **虚拟数据库源** — 没有本地文件时，*jump to failure* 和覆盖率会打开从 `ALL_SOURCE` 解析的只读文档（`utplsql-source:/…`）。
- 🧾 **HTML 覆盖率报告** — 设置 `utplsql.coverage.htmlReport` 后，运行会写入 `test-results/coverage.html`，并提供 **在浏览器中打开** / **保存到文件…**，不会阻塞 Test Explorer。

### 调试器

- 🐛 **PL/SQL 调试** — 通过 `DBMS_DEBUG` 对 utPLSQL 测试进行断点和单步调试（原生调试适配器）；可从命令面板调试**光标处**、**失败的**测试或**上次运行**（`utPLSQL: Debug Test at Cursor`、`Debug Failed Tests`、`Debug Last Run`）。

### 连接与安全

- 🔌 **连接配置** — 通过状态栏或命令面板，保存并切换多个环境（DEV/TEST/PROD），支持按配置自定义设置。
- 🔐 **thin 模式下的 TNS + wallet** — `utplsql.connections.tnsAdminPath` 在 thin 驱动中解析 `tnsnames.ora` 别名（回退到 SQL Developer/`TNS_ADMIN`）；配置文件的 `walletLocation` 与 `utPLSQL: Set wallet password` 将 wallet 密码保存在 SecretStorage。; wallet 密钥绑定到配置文件的 `connection`；修改连接会丢弃已保存的密码（旧格式会在首次读取时迁移）。
- ⚡ **增量重建索引** — file 模式下 watcher 按 URI 防抖，只重建变更 suite 的索引；tag/schema 和大量变更会回退到 full refresh（PRD-103）。
- 🧹 **空闲 pool 清理** — `utplsql.oraclePoolCloseAfterRun` 在最后一次 run/coverage/export/discovery 后关闭空闲的 Oracle pool 连接；关闭此设置可保持 pool 温热。
- 🪶 **轻量激活** — 扩展仅在 PL/SQL 工作区激活；setup 校验是惰性、记忆化的，激活时从不打开 Oracle。
- 🔎 **跟踪与性能** — opt-in 的 `utplsql.trace` 和 `utplsql.perf.enabled`/`perf.reportFile` 测量 discovery、tree build、run、polling 和 XML parsing；默认关闭，且从不记录凭据。
- 🔒 **连接安全加固** — 连接设置改为 `machine` 作用域，扩展在不受信任的工作区中被禁用，配置文件的密码与连接绑定。
- 🔧 **配置诊断** — 主动验证连接、授权和版本，并提供快速修复。

### 报告

- 🧾 **Run with Reporter (Export)** — 使用任意数据库 reporter 运行所选内容，并将输出写入 Output 或文件（`utplsql.reporter.*`），不改变 Test Explorer 中的结果。

### UX 与诊断

- ✅ **内联装饰** — 执行后在编辑器中显示 ✓/✗/⚠ 图标，并带有失败提示和概览标尺。
- 🔬 **内联期望 × 实际差异** — 断言失败时，Test Explorer 会显示 VS Code 的**原生 diff**，其中包含从 reporter 消息中提取的 *Expected*/*Actual* 值。
- 📌 **状态栏** — 显示通过/失败数量、持续时间和实时进度的指示器；点击**覆盖率切换**可切换会话覆盖率模式（`utPLSQL: Toggle Coverage`）。
- 🎯 **跳转到失败** — 直接导航到失败的断言所在行（通过原生的 "Go to Error"）。
- 🧱 **编译诊断** — 每次运行后，PL/SQL 编译错误（`ALL_ERRORS`）会以 source `utPLSQL Compilation` 显示在 Problems Panel 中（设置 `utplsql.compilationDiagnostics.enabled`）。
- ⏳ **进度与取消** — 长时间运行会显示带计数的进度通知和 *Cancel* 按钮（以及可选的 `utplsql.timeoutMinutes`）。
- 🌍 **i18n — 26 种语言** — `utplsql.language` 跟随 VSCode（26 locales：pt-br、en、en-gb、es、zh-cn、zh-tw、ja、de、fr、it、ko、ru、tr、pl、cs、hu、bg、el、id、ro、sr、th、uk、vi、ar、he）。


## 安装

可以通过两种方式安装该扩展：

1. **从 Marketplace：** 在 VSCode 扩展面板（`Ctrl+Shift+X`）中搜索 **utPLSQL Test Runner**，然后点击 **Install**。
2. **手动安装（.vsix）：** 下载所需版本的 `.vsix` 文件并在 VSCode 中安装：
   * **通过命令行：** `code --install-extension vscode-utplsql-<version>.vsix`
   * **通过界面：** 打开扩展面板（`Ctrl+Shift+X`），点击右上角的三个点 `...`，然后选择 **Install from VSIX...**。

## 环境要求

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** 已安装到 Oracle 数据库中。
- 只需数据库即可 — VSIX 已包含精简版 `oracledb` 驱动（无需 Instant Client）。

**Oracle / utPLSQL 兼容性：**

| Oracle | utPLSQL | 说明 |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | 推荐；charset 为 `AL32UTF8`。 |
| 12.2 | 仅 v3.1.x | v3.2.x 无法编译（`PLS-00222`）。镜像的 `WE8DEC` 会丢失无法表示的字符（例如 `€`）；精简驱动忽略 `NLS_LANG`。 |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |
- **VSCode 1.125+** (Node 24).

扩展只是"图形客户端" — 真正运行测试的是数据库，通过 node-oracledb 直连。

## 连接

扩展需要一个 Oracle 连接字符串来运行测试。解析顺序如下：

1. **激活的连接配置** — `utplsql.activeProfile` 指向 `utplsql.profiles` 中的某个配置（会覆盖以下所有项）。
2. **`utplsql.connection` 设置** — 从项目/用户的 `settings.json` 中读取。
3. **`UTPLSQL_CONN` 环境变量** — 在打开 VSCode 之前设置。
4. **会话缓存** — 如果用户已经通过提示输入了连接。
5. **提示用户** — 询问并在当前会话中仅保留在内存中。

连接配置（`utplsql.profiles`）还可以按环境覆盖 `sourcePath`、`coverageOwner` 等 — 请参阅配置表中的 `utplsql.activeProfile`。

⚠️ **安全建议：** 连接字符串包含密码。**不要**在共享环境中使用
`utplsql.connection` 设置（settings.json 可能会被版本管理或对其他人可见）。
请改用 **`UTPLSQL_CONN` 环境变量**：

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

如果设置和环境变量均未定义，扩展会在会话期间仅保存在内存中 — 使用命令
**utPLSQL: Clear session connection**（命令面板）来清除它。

**支持的格式：**
- **EZ Connect**：`user/pass@//host:1521/service`
- **TNS 别名**：`user/pass@tns_alias`
- **Wallet（Oracle Cloud）**：`user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **加固设置：** 连接设置是 **`machine` 作用域**；扩展在**不受信任的工作区中被禁用**；配置文件密码**绑定到其连接**。 (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## 工作原理

扩展通过 node-oracledb 直连 Oracle 数据库运行测试。

无临时文件，无需等待批处理。结果会在 **每个测试完成时** 出现在
Test Explorer 中。

## 配置

| 设置 | 默认值 | 说明 |
|---|---|---|
| `utplsql.connection` | `""` | Oracle 连接。**留空**并使用 `UTPLSQL_CONN` 环境变量，以避免存储密码。如果两者均为空，扩展会询问（仅在会话中保留）。 |
| `utplsql.sourcePath` | `install` | 生产代码的文件夹（用于将覆盖率映射到文件）。 |
| `utplsql.includePatterns` | `["**/*.pks"]` | 用于发现包含 `%suite`/`%test` 的 spec 的 glob 模式。如果您的测试在 `.sql` 中，请使用 `["**/*.sql"]`。 |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | 在发现、CodeLens 和装饰中视为 PL/SQL 的语言 ID。扩展名来自已安装的扩展和 `files.associations`；使用 `["plsql"]` 可避免扫描 `.sql`。 |
| `utplsql.discovery.retryAttempts` | `2` | 数据库发现瞬时故障（网络/超时）的额外重试次数。0 表示禁用；身份验证和权限错误永不重试。 |
| `utplsql.discovery.cacheTtlSeconds` | `30` | Oracle 元数据（`get_suites_info`、报告器和 utPLSQL 模式前缀）内存缓存的 TTL（秒）。0 表示禁用缓存。 |
| `utplsql.generate.testPackagePrefix` | `ut_` | 生成的测试包名称前缀。 |
| `utplsql.generate.testPackageSuffix` | `""` | 生成的测试包名称后缀。 |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | 生产包的每个例程生成的 `%test` 数量。 |
| `utplsql.generate.generateComments` | `true` | 为每个生成的 `%test` 添加 `-- TODO`。 |
| `utplsql.showTestDuration` | `false` | 在测试标签后附加上次运行的耗时（例如 `(1.2s)`）。 |
| `utplsql.coverageOwner` | `""` | 被覆盖对象的 schema 所有者。留空 = 使用连接用户（大写）。 |
| `utplsql.coverage.schemes` | `[]` | 覆盖的 schema（`a_coverage_schemes`）。留空 = 连接用户（或 `utplsql.coverageOwner`）。 |
| `utplsql.coverage.includeObjects` | `[]` | 要纳入覆盖的对象，格式为 `OWNER.NAME`（例如 `["APP.MY_PKG"]`）。适用于仅通过动态方式到达的对象。 |
| `utplsql.coverage.excludeObjects` | `[]` | 要从覆盖中排除的对象，格式为 `OWNER.NAME`（例如 `["UT3.UT_COVERAGE"]`）。 |
| `utplsql.coverage.includeSchemaExpr` | `""` | 要纳入覆盖的 schema 正则（例如 `^APP$`）。 |
| `utplsql.coverage.includeObjectExpr` | `""` | 要纳入覆盖的对象正则。 |
| `utplsql.coverage.excludeSchemaExpr` | `""` | 要从覆盖中排除的 schema 正则。 |
| `utplsql.coverage.excludeObjectExpr` | `""` | 要从覆盖中排除的对象正则（例如 utPLSQL 框架用 `^UT_`）。 |
| `utplsql.coverage.htmlReport` | `false` | 将覆盖 HTML 报告写入 `test-results/coverage.html`，并在运行后提供 **在浏览器中打开** / **保存到文件…**（fire-and-forget）。 |
| `utplsql.timeoutMinutes` | `60` | 执行超时时间（分钟）。 |
| `utplsql.dbmsOutput` | `false` | 在测试会话中启用 `DBMS_OUTPUT`。 |
| `utplsql.additionalReporters` | `[]` | 每次运行时要包含的额外 reporter（例如 `["ut_coverage_html_reporter"]`）。默认的（documentation、junit）始终包含，无需列出。 |
| `utplsql.reporter.clientCharacterSet` | `""` | **Run with Reporter (Export)** 的客户端字符集（`a_client_character_set`）。留空使用 reporter 默认值。 |
| `utplsql.reporter.colorConsole` | `false` | 在导出中为文本控制台 reporter 启用 ANSI 颜色（`a_color_console`）。 |
| `utplsql.tags` | `""` | 用于筛选运行哪些测试的 utPLSQL 标签表达式（例如 `fast & !integration`）。为空则运行全部。 |
| `utplsql.run.randomOrder` | `false` | 以随机顺序运行测试，以揭示测试之间的顺序依赖。 |
| `utplsql.run.randomOrderSeed` | `0` | 随机顺序的种子。`0` = 由数据库选择（不可复现）；大于 0 可复现相同顺序。 |
| `utplsql.codeLens.enabled` | `true` | 在 `%suite` 和 `%test` 上显示 Run/Run with Coverage CodeLens 按钮。 |
| `utplsql.statusBar.enabled` | `true` | 在状态栏中显示测试状态指示器。 |
| `utplsql.decorations.enabled` | `true` | 执行后在 `%suite` 和 `%test` 行上显示通过/失败装饰。 |
| `utplsql.oraclePoolMin` | `2` | Oracle runner 池（node-oracledb）中保持的最小连接数。 |
| `utplsql.oraclePoolMax` | `10` | Oracle runner 池（node-oracledb）中的最大连接数。 |
| `utplsql.oraclePoolIncrement` | `1` | 扩展 Oracle runner 池（node-oracledb）时的增量。 |
| `utplsql.oraclePoolPingInterval` | `60` | 空闲池连接健康检查之间的秒数（node-oracledb）。`0` = 每次签出时 ping。 |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | 驱动程序模式：`thin`（纯 JavaScript，无需本机客户端）或 `thick`（使用 Oracle Instant Client）。仅在需要 NNE（原生网络加密）的数据库上使用 `thick`；需要 `utplsql.oracleClientLibDir` 并重新加载窗口。 |
| `utplsql.oracleClientLibDir` | `""` | Oracle Instant Client 目录。当 `utplsql.oracleClientMode` 为 `thick` 时必填（例如 `C:\oracle\instantclient_23_5`）。 Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| 调试不在断点处停止 | 包编译时没有调试信息，或缺少调试授权 | 使用 `PLSQL_OPTIMIZE_LEVEL <= 1` 编译（或 `ALTER PACKAGE ... COMPILE DEBUG`），并授予 `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. `test_*.pkb` 中的断点可能不会命中（utPLSQL 通过动态 SQL 运行测试）；请将断点设在被测代码中。 |
| `utplsql.oracleClientConfigDir` | `""` | 包含 `sqlnet.ora`/`tnsnames.ora` 的 Oracle 配置目录（TNS_ADMIN）。可选；仅 thick 模式使用。 |
| `utplsql.connections.tnsAdminPath` | `""` | 包含 `tnsnames.ora` 的目录，用于在 **thin 驱动中解析 TNS 别名**。顺序：此设置 → `sqldeveloper.connections.tnsConfiguration.path` 的用户/机器值 → `TNS_ADMIN`。 |
| `utplsql.organization` | `file` | 树组织方式：`file`（按路径）、`schema`（Schema > Package > Suite > Test）或 `tag`（Tag > Suite > Test）。在 `schema` 模式时，如果工作区中没有 `.pks` 文件，还会从数据库（`ut_runner.get_suites_info`，不可用时回退到 `ALL_OBJECTS`/`ALL_SOURCE`）发现套件 — 使用虚拟 URI `utplsql-db:/`（可执行并跳转到失败；无 CodeLens/装饰）。 · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | 用于从路径中提取 schema 的 glob 模式。使用 `{schema}` 作为占位符。在 `schema` 模式下，模式基准目录（例如 `db/*`）下方的目录定义了在数据库中查询的 schemas。 |
| `utplsql.discovery.source` | `auto` | `schema` 模式下测试树的来源：`auto` 使用数据库 API（`ut_runner.get_suites_info`），不可用时回退到 `ALL_SOURCE`/文件；`database` 要求使用 API；`file` 关闭数据库发现。 |
| `utplsql.refreshDebounceMs` | `300` | 在刷新 Test Explorer 之前，合并 `.pks`/`.pkb` 文件监视器事件的防抖时间（毫秒）。 |
| `utplsql.compilationDiagnostics.enabled` | `true` | 将数据库中的 PL/SQL 编译错误（`ALL_ERRORS`）以编辑器下划线形式显示，并显示在“问题”面板中（来源 "utPLSQL Compilation"）。 |
| `utplsql.setupDiagnostics.enabled` | `true` | 显示配置诊断（连接、授权、版本）以及 **utPLSQL 安装完整性**（UT3 schema 中的无效对象，带有 "Recompile UT3" 快速修复），并带有快速修复操作。 |
| `utplsql.showTagsInTree` | `false` | 将每个套件/测试的 `%tags` 作为 `[tag1, tag2]` 后缀添加到 Test Explorer 标签。 |
| `utplsql.autoRun` | `off` | 保存时自动运行（watch 模式）：`off` 或 `onSave`（重新运行已保存 `.pks` 的套件）。 |
| `utplsql.autoRunDelayMs` | `500` | 自动运行的文件级防抖（毫秒）；同一文件的快速保存只触发一次运行。 |
| `utplsql.autoRunQueue` | `skip` | 当自动运行在运行期间触发时：`skip` 忽略，`replace` 重新安排。 |
| `utplsql.profiles` | `[]` | 已保存的 Oracle 连接配置（名称、连接，以及 `sourcePath`/`coverageOwner` 等的覆盖项），用于在环境之间切换。**密码保存在操作系统钥匙串（VS Code SecretStorage）中，而非设置中** — `connection` 字段仅存储 `user@//host:port/service`。带有内联密码的旧配置会在首次使用时自动迁移。 (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | 活动配置的 ID（`utplsql.profiles`）。设置后，会覆盖 `utplsql.connection`。 |
| `utplsql.sqlCoverageEnabled` | `false` | 通过 `V$SQL` 跟踪执行的视图（布尔覆盖率）。需要 `GRANT SELECT ON V$SQL`。 |
| `utplsql.debugger.enabled` | `true` | 启用 PL/SQL 测试调试（`DBMS_DEBUG`）。需要 `node-oracledb` + 授权。 使用调试信息编译目标包（`PLSQL_OPTIMIZE_LEVEL <= 1`），并授予 `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`。 |
| `utplsql.debugger.stopOnException` | `true` | 调试期间在 PL/SQL 异常时暂停。 |
| `utplsql.debugger.timeoutSeconds` | `300` | 调试会话的超时时间（秒）。 |
| `utplsql.debugger.compileOnDebug` | `false` | 在启动调试会话之前，使用调试信息编译对象（`ALTER … COMPILE DEBUG`）。 |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | 运行时消息的语言。`auto` 跟随 VSCode（pt、zh-tw/zh-hk、zh、es、ja、de、fr、it、ko、ru、tr、pl、cs、hu、bg、el、id、ro、sr、th、uk、vi、ar、he、en-gb；否则为 en）。覆盖 **26 种语言环境**。 |

示例（项目 `.vscode/settings.json`）：

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection 保持为空 -> 使用 UTPLSQL_CONN 环境变量
}
```

并且，在打开 VSCode 之前（或在 PowerShell 配置中）：

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### 给贡献者

在项目根目录（gitignored）创建一个 `.env` 文件，包含集成测试使用的环境变量：

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## 使用方法

1. 打开 PL/SQL 项目（包含代码和测试包）。
2. 在数据库中编译代码和测试（Oracle 扩展 / SQLcl）。
3. 打开 **Testing** 视图 → 套件会出现。
4. 运行：
   - 通过 **CodeLens** — 编辑器中的每个 `%suite` 和 `%test` 上都有 ▶ Run/Run with Coverage 按钮。
   - 通过每个测试/套件旁边的**边线**，或
   - 通过**键盘快捷键**（`Ctrl+Shift+U R` = Run All，`Ctrl+Shift+U T` = Run File 等），或
   - Test Explorer 视图中的 **Run Tests** 按钮，或
   - **右键单击**文件夹/文件 → *utPLSQL: Run tests…*（带或不带覆盖率）。
5. 执行后，查看：
   - 编辑器中测试注释旁边的**内联装饰**（✓/✗/⚠）。
   - 带有通过/失败计数和总耗时的**状态栏**。
   - 带有详细结果的 **Test Explorer**。
6. 对于覆盖率，使用 **Run with Coverage** 配置（或"with coverage"菜单项）。
7. 要快速重复执行：
   - `Ctrl+Shift+U L` — **Rerun Last**（重复上次执行，带或不带覆盖率）。
   - `Ctrl+Shift+U U` — **Run at Cursor**（运行光标下的 `%test`/`%suite`）。
   - `Ctrl+Shift+U X` — **Run Failed Only**（仅运行失败的测试）。
8. **Oracle 直连（流式）：** 无需安装任何东西 — VSIX 已包含精简版 `oracledb` 驱动。
9. 对于诊断，在面板中使用 `utPLSQL: Show information` — 显示版本信息并提供复制选项。
10. **utPLSQL: Select additional reporter...** — 使用数据库中可用的 reporter 进行 QuickPick 选择。
11. **utPLSQL: Cancel run** — 停止正在运行的执行（执行期间按 `Escape`）。
12. **utPLSQL: Refresh tests** — 强制重新发现 `.pks`。

> 💡 **编写测试时：** 解析器是基于 token 的 — 只需在文件中包含 `%suite`
> 和 `create package` 声明，且每个 `%test` 后面跟随其
> `PROCEDURE`。没有空行要求。

### 支持的注解（v0.10.0+）

除了 `%suite` 和 `%test`，发现功能还支持：

| 注解 | 对 Test Explorer 的影响 |
|---|---|
| `-- %disabled` | 套件或测试**不会出现**在树中（发现时跳过） |
| `-- %throws(-20001)` | 标记测试预期抛出异常 20001（`expectedError` 元数据） |
| `-- %tags(fast, critical)` | 测试标签；使用 `utplsql.tags` 设置筛选运行（例如 `fast & !integration`） |
| `-- %displayname(Name)` | 显示的自定义名称，代替 `%test` 的描述 |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | 使用生命周期钩子标记套件（元数据） |

注解不区分大小写。在套件头部（`%suite` 和第一个 `%test` 之间），它们应用于套件；在 `%test` 之后，它们应用于测试。

## 命令

所有扩展命令（面板 `Ctrl+Shift+P`，前缀 `utPLSQL:`）：

| 命令 | 说明 | UI 快捷键 |
|---|---|---|
| `utPLSQL: Run all tests` | 运行工作区中的所有套件 | Testing 视图中的 ▶ 按钮 |
| `utPLSQL: Run tests in this file` | 运行活动 `.pks`/`.pkb` 的套件 | 右键单击 → 文件 |
| `utPLSQL: Run tests in this file with coverage` | 同上，带覆盖率配置 | 右键单击 → 文件 |
| `utPLSQL: Run tests in this folder` | 运行所选文件夹的套件 | 右键单击 → 文件夹 |
| `utPLSQL: Run tests in this folder with coverage` | 同上，带覆盖率配置 | 右键单击 → 文件夹 |
| `utPLSQL: Refresh tests` | 强制重新发现 `.pks` | — |
| `utPLSQL: Cancel run` | 停止正在运行的执行 | — |
| `utPLSQL: Show utPLSQL info` | 版本信息并提供复制选项 | — |
| `utPLSQL: Select additional reporter...` | 使用数据库 reporter 进行 QuickPick 选择 | — |
| `utPLSQL: Clear session connection` | 从会话缓存中移除连接 | — |
| `utPLSQL: Rerun Last` | 重复上次执行 | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | 运行光标下的测试 | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | 仅重新运行失败的测试 | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | 运行完整的配置验证（连接、UT3 安装）并显示结果 | — |
| `utPLSQL: Configure connection` | 打开 `utplsql.connection` 的设置 | — |
| `utPLSQL: Copy coverage grants to clipboard` | 将授权 SQL 复制到剪贴板 | — |
| `utPLSQL: Show Test Explorer` | 聚焦 Testing 视图 | — |
| `utPLSQL: Switch connection profile...` | 切换活动连接配置（QuickPick） | 单击状态栏（有活动配置时） |
| `utPLSQL: New connection profile...` | 创建并激活配置的向导 | — |
| `utPLSQL: Manage connection profiles` | 打开 `utplsql.profiles` 的设置 | — |
| `utPLSQL: Import connections from SQL Developer` | 从 SQL Developer（connections.xml）导入连接 | — |
| `utPLSQL: Debug test (PL/SQL)` | 为活动文件下的测试启动调试会话 | — |
| `utPLSQL: 重建注释缓存` | 重建数据库中的 utPLSQL 注释缓存并刷新树 | — |
| `utPLSQL: 在光标处调试测试` | 启动对光标处 `%test`/`%suite` 的调试会话 | — |
| `utPLSQL: 调试失败的测试` | 启动对上次运行中失败测试的调试会话（多个时弹出 QuickPick） | — |
| `utPLSQL: 调试上次运行` | 启动对上次运行的调试会话 | — |
| `utPLSQL: 编译以进行调试` | 使用调试信息编译所选文件/文件夹的对象 | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: 设置钱包密码` | 设置/清除活动配置的 Oracle Cloud 钱包密码（SecretStorage） | — |
| `utPLSQL: 使用 reporter 运行（导出）` | 使用所选 reporter 运行选择并将输出写入 Output/文件（不改变结果） | Test Explorer → menu do item |
| `utPLSQL: 生成测试套件…` | 从 `.pks`/`.pkb` 或数据库对象生成 `ut_<包名>.pks`，每个例程一个 `%test`，使用 `utplsql.generate.*` 选项。 | — |
| `utPLSQL: 运行相关测试` | 在生产 `.pks`/`.pkb`/`.sql` 中，按 `ut_<对象>` 约定运行套件（`Ctrl+Shift+U Shift+R`）。 | — |
| `utPLSQL: 切换覆盖率` | 切换会话覆盖率模式（点击状态栏项）。 | — |
| `utPLSQL: 按标签运行测试...` | 运行与所选标签匹配的套件/测试（`!tag` 表示排除）。 | — |

> **Recompile UT3**（`utplsql.recompileUt3`）**不是**面板命令 — 它是
> "utPLSQL Setup" 诊断（utPLSQL schema 中的无效对象）的内部快速修复。

## 快捷键

所有快捷键都使用 `Ctrl+Shift+U` 前缀（Mac 上为 `Cmd+Shift+U`）：

| 快捷键 | 命令 |
|---|---|
| `Ctrl+Shift+U R` | 运行所有测试 |
| `Ctrl+Shift+U T` | 运行文件中的测试 |
| `Ctrl+Shift+U Shift+T` | 运行文件中的测试（带覆盖率） |
| `Ctrl+Shift+U F` | 刷新测试 |
| `Ctrl+Shift+U I` | 显示 utPLSQL 信息 |
| `Ctrl+Shift+U C` | 清除会话连接 |
| `Ctrl+Shift+U L` | 重复上次 |
| `Ctrl+Shift+U U` | 在光标处运行 |
| `Ctrl+Shift+U X` | 仅运行失败的测试 |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | 运行相关测试 |
| `Ctrl+Shift+U D` | 在光标处调试测试 |
| `Ctrl+Shift+U Shift+D` | 调试失败的测试 |
| `Escape` | 取消执行 |

## 覆盖率

- **已执行**的行在边线中变为绿色；**未执行**的行变为红色。
- **Test Coverage** 选项卡显示**每个文件/文件夹的百分比**。



扩展通过 `utplsql.sourcePath` 映射覆盖率到源文件。`-owner`
由连接推导（或来自 `utplsql.coverageOwner`）。

## Reporters

扩展始终包含**两个**默认 reporter：
`ut_documentation_reporter`（stdout）和
`ut_junit_reporter`（结果 → Test Explorer）。
`ut_coverage_cobertura_reporter` 仅在带覆盖率运行时添加。

**动态验证** — 在运行覆盖率之前，扩展通过 `TABLE(ut_runner.get_reporters_list())` 查询
数据库。如果数据库中没有 `UT_COVERAGE_COBERTURA_REPORTER`（例如过时的
utPLSQL），覆盖率会被跳过并在输出中显示警告。测试执行
永远不会被阻止。

**额外的固定 reporters** — 设置 `utplsql.additionalReporters`：
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
默认 reporter 会自动去重，即使在这里列出
也会被去重。

**会话内临时 reporter** — 命令 **选择附加 reporter...** 会打开数据库列表的 QuickPick；所选 reporter 保存在会话中，并在**下次运行时应用**。

## 数据库要求

**覆盖率**（始终）— 启用剖析器：
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
没有这些，测试可以运行，但覆盖率会是**空的**。

**在其他 schemas 中发现测试**（utPLSQL **共享**安装，例如所有者 `UT3`）：
为了让框架看到并解析应用 schemas 的测试，utPLSQL 所有者需要
**读取这些 schemas 的字典**：
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **单独的 `SELECT ANY DICTIONARY` 是不够的** — 它需要在这些视图上具有**直接**授权
  （因为在定义者上下文中使用了 `dbms_assert.sql_object_name`）。
- 还必须安装 utPLSQL **DDL 触发器**（保持注解缓存最新）。
- 验证（以所有者身份）：`SELECT ut_metadata.get_source_view_name FROM dual;` 应返回 `dba_source`。

> 在**按 schema 安装**（utPLSQL 与测试在同一 schema 中）时，这些跨 schema 授权**不需要**
> — 框架会读取自己的源。

## 已知限制

- 结果→测试的映射是通过包名 + 测试名/描述完成的；
  不同包中的相同描述可能会造成歧义（索引按包
  限定范围以尽量减少这种情况）。
- 发现功能读取 `.pks`（specs）；请将 `%suite`/`%test` 注解保留在 spec 中。

## 故障排除

| 症状 | 可能的原因 | 解决方案 |
|---|---|---|
| 套件不显示 | 未找到数据库 | 运行 `utPLSQL: Validate setup` 进行诊断 |
| 覆盖率空 | 缺少 `GRANT EXECUTE ON DBMS_PROFILER` | 在 [数据库要求](#数据库要求) 中运行授权，或使用 `utPLSQL: Copy coverage grants to clipboard` |
| 覆盖率空 | Oracle 12.2+ 需要额外授权 | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| 编译错误无提示 | 代码有 PL/SQL 语法错误 | 保持 `utplsql.compilationDiagnostics.enabled` 开启（默认）；运行后，来自 `ALL_ERRORS` 的错误会显示在“问题”面板中 |
| 连接错误 | 字符串格式错误或数据库不可达 | 使用 `utPLSQL: Validate setup` |
| 运行超时 | 测试耗时超过 `timeoutMinutes` | 增加 `utplsql.timeoutMinutes` |
| `%suite` 未识别 | 文件中缺少 `%suite`/`create package`，或 `%test` 没有 `PROCEDURE` | 检查 spec；运行 `utPLSQL: Refresh tests` |
| CodeLens 不显示 | `editor.codeLens` 被禁用或有冲突 | 启用 `"editor.codeLens": true`；检查 `utplsql.codeLens.enabled` |
| 快捷键不工作 | 与另一个扩展或 VSCode 快捷键冲突 | 转到 File → Preferences → Keyboard Shortcuts，搜索 `utplsql` 重新定义 |
| 需要诊断 | 不清楚扩展内部正在做什么 | 在启动 VSCode 前设置 `UTPLSQL_DEBUG=1`，以在扩展主机控制台中启用可选诊断日志（连接/发现/覆盖率失败的上下文） |

## 免责声明

这是一个独立的社区项目，与 utPLSQL 框架团队或 Oracle Corporation 没有任何附属、认可或赞助关系。utPLSQL 和 Oracle 是其各自所有者的商标。

## 支持

如果这个扩展对你有帮助，你可以用一杯咖啡支持它的维护——完全自愿。☕

[☕ 请我喝杯咖啡](https://buymeacoffee.com/gilclebera)

## 许可证

MIT © Gil Cleber Barboza

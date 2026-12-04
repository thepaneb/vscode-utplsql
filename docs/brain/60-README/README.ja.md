---
tipo: readme
status: ativo
locale: ja
titulo: "README (ja)"
publicar: README.ja.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · **日本語** · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

**utPLSQL**（Oracle PL/SQL）のテストを VS Code 上で実行・デバッグ — ネイティブの **Test Explorer**、視覚的なカバレッジ、PL/SQL デバッガー、`node-oracledb` による **Oracle 直接実行**。**26 言語**対応。**VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer と実行

- 🧪 **ネイティブ Test Explorer** — スイートとテストがテストビューに表示されます。テスト単位・スイート単位・ファイル単位・フォルダー単位で実行できます。
- 🔍 **CodeLens** — エディター内の `%suite` と `%test` の上に Run/Run with Coverage ボタンを表示。コードから離れることなく実行できます。
- 🧬 **PL/SQL 言語アイデンティティ** — 検出、CodeLens、装飾は `utplsql.discovery.languageIds`（デフォルト: `plsql`、`sql`、`oracle-sql`）と `files.associations` に従います。`.pls`、`.plb`、`.tps`、`.tpb`、`.vw` および独自拡張子も機能します。
- ✂️ **スニペット** — utPLSQL の annotation（`%suite`、`%test`、`%context`、lifecycle、`%tags`/`%throws`）と主要な `ut.expect` matcher の `ut-` スニペット。`sql` と `plsql` で利用できます。
- ⌨️ **キーボードショートカット** — `Ctrl+Shift+U` プレフィックス + キーで主要コマンドを実行（R = Run All、T = Run File、L = Rerun Last など）。
- 🖱️ **コンテキストメニュー** — **フォルダー**または **`.pks`/`.pkb`** ファイルを右クリック（Explorer またはエディター内）してテストを実行。
- 🔁 **スマート再実行** — ショートカット 1 つで Rerun Last / Run at Cursor / Run Failed Only。
- 🧩 **スキーマ認識ツリー** — Test Explorer で Schema > Package > Suite > Test の順にテストを整理。
- 🏷️ **タグとランダム順** — `utplsql.tags`（例: `fast & !integration`）または `utPLSQL: Run Tests by Tag...` コマンド（複数選択 QuickPick、`!tag` で除外）でテストを絞り込み、再現可能なシード（`utplsql.run.randomOrder`）でランダム順に実行します。
- 🧭 **タグベースのツリー** — `utplsql.organization = tag` で Test Explorer を **Tag > Suite > Test** として整理し（複数タグを持つスイートは各タグの下に表示されます）、`utplsql.showTagsInTree` でラベルに `[tag1, tag2]` を表示します。
- 🏗️ **テストスイートの雛形** — `.pks`/`.pkb` またはデータベースオブジェクトから、ルーチンごとに `%test` を 1 つ持つ `ut_<パッケージ>.pks` を生成します（`utplsql.generate.*` オプション）。
- ⏱️ **所要時間と永続化** — 前回の実行結果（状態・メッセージ・テストごとの所要時間）はワークスペースを開き直しても保持されます。任意でテストのラベルに `(1.2s)` を表示します（`utplsql.showTestDuration`）。
- 🔗 **関連テスト** — 本番の `.pks`/`.pkb`/`.sql` で `ut_<オブジェクト>` 規約に従うスイートを実行します（`Ctrl+Shift+U Shift+R`）。
- ♻️ **保存時の自動実行** — 保存された `.pks` のスイートを `utplsql.autoRun = onSave` で再実行します。ファイル単位の debounce（`utplsql.autoRunDelayMs`）と、実行中の場合のキューポリシー（`utplsql.autoRunQueue`: `skip`/`replace`）を備えます。
- 🗄️ **DB ファーストの探索** — `ut_runner.get_suites_info` からツリーを構築し、パレットから注釈キャッシュを再構築します。
- 🌳 **遅延読み込みのテストツリー** — `schema` モードでは、展開時に package/suite/test を必要に応じて解決するため、大きなスキーマでも即座に開きます。
- 📁 **マルチルート ワークスペース** — 各ワークスペース フォルダーが独自のスイートを持ち、検出・実行・カバレッジが独立します。
- 🚀 **Oracle 直接実行（node-oracledb 経由）** — バッチの完了を待たずにリアルタイムでストリーミング。
- 📜 **SQL スクリプト** — 現在のスクリプト、Explorer のファイル、またはフォルダー全体をアクティブな接続プロファイルに対して実行します（charset 対応、`DBMS_OUTPUT`・`stopOnError` 対応）。

### カバレッジ

- 📊 **視覚的なカバレッジ** — 行ごとのカラーガター（実行済み/未実行）と、**Coverage** タブでのファイルごとのパーセンテージ。
- 📈 **ステートメントとビューのカバレッジ** — Coverage タブにファイルごとの `% of statements`（PROCEDURE/FUNCTION）を表示し、`V$SQL` 経由で実行されたビューを追跡。
- 🎯 **カバレッジ範囲** — オブジェクトや schema/object の正規表現（`utplsql.coverage.*`）で包含/除外し、フレームワークのノイズを除去して動的に到達するオブジェクトを追加します。
- 🗂️ **仮想データベースソース** — ローカルファイルがない場合、*jump to failure* とカバレッジは `ALL_SOURCE` から解決した読み取り専用ドキュメントを開きます（`utplsql-source:/…`）。
- 🧾 **HTML カバレッジレポート** — `utplsql.coverage.htmlReport` を有効にすると、実行は `test-results/coverage.html` を書き込み、Test Explorer をブロックせずに **ブラウザーで開く** / **ファイルに保存…** を提供します。

### デバッガー

- 🐛 **PL/SQL デバッグ** — `DBMS_DEBUG` による utPLSQL テストのブレークポイントとステップデバッグ（ネイティブ Debug Adapter）。パレットから**カーソル位置**、**失敗した**テスト、または**最後の実行**をデバッグできます（`utPLSQL: Debug Test at Cursor`、`Debug Failed Tests`、`Debug Last Run`）。

### 接続とセキュリティ

- 🔌 **接続プロファイル** — DEV/TEST/PROD などの複数環境をプロファイルごとの設定で保存・切替。ステータスバーまたはコマンドパレットから。
- 🔐 **thin の TNS + wallet** — `utplsql.connections.tnsAdminPath` が thin ドライバで `tnsnames.ora` の別名を解決します（SQL Developer/`TNS_ADMIN` にフォールバック）。プロファイルの `walletLocation` と `utPLSQL: Set wallet password` が wallet のパスワードを SecretStorage に保存します。; wallet のシークレットはプロファイルの `connection` に紐付けられ、変更すると保存済みパスワードは破棄されます（旧形式は初回読み込み時に移行）。
- ⚡ **増分再インデックス** — file モードでは watcher が URI ごとに debounce し、変更された suite だけを再インデックスします。tag/schema と大量変更は full refresh にフォールバックします（PRD-103）。
- 🧹 **アイドル pool のクリーンアップ** — `utplsql.oraclePoolCloseAfterRun` は最後の run/coverage/export/discovery 後にアイドル状態の Oracle pool 接続を閉じます。pool を暖かく保つには無効にしてください。
- 🪶 **軽量なアクティベーション** — 拡張機能は PL/SQL ワークスペースでのみ有効化され、setup 検証は遅延・メモ化され、有効化時に Oracle を開きません。
- 🔎 **トレースとパフォーマンス** — opt-in の `utplsql.trace` と `utplsql.perf.enabled`/`perf.reportFile` が discovery、tree build、run、polling、XML parsing を計測します。既定はオフで、資格情報はログに残しません。
- 🔒 **接続のセキュリティ強化** — 接続設定は `machine`-scoped になり、信頼されていないワークスペースでは拡張機能が無効化され、プロファイルのパスワードは接続に紐づきます。
- 🔧 **セットアップ診断** — 接続・権限・バージョンのプロアクティブな検証とクイックフィックス。

### レポート

- 🧾 **Run with Reporter (Export)** — 選択範囲を任意のデータベース reporter で実行し、出力を Output またはファイルに書き込みます（`utplsql.reporter.*`）。Test Explorer の結果は変わりません。

### UX と診断

- ✅ **インラインデコレーション** — 実行後、エディターに ✓/✗/⚠ アイコンを表示。失敗のツールチップとオーバービュールーラー付き。
- 🔬 **インラインの期待値 × 実際値の差分** — アサーション失敗時に、Test Explorer が reporter メッセージから抽出した *Expected*/*Actual* 値とともに VS Code の**ネイティブ diff**を表示します。
- 📌 **ステータスバー** — 合格/失敗数、所要時間、リアルタイムの進行状況を示すインジケーター。**カバレッジ切り替え**をクリックするとセッションのカバレッジモードを切り替えます（`utPLSQL: Toggle Coverage`）。
- 🎯 **失敗箇所へのジャンプ** — 失敗したアサーションの行へ直接移動（ネイティブの "Go to Error" 経由）。
- 🧱 **コンパイル診断** — 実行のたびに PL/SQL のコンパイルエラー（`ALL_ERRORS`）が Problems Panel に source `utPLSQL Compilation` で表示されます（設定 `utplsql.compilationDiagnostics.enabled`）。
- ⏳ **進捗とキャンセル** — 長時間の実行ではカウント付きの進捗通知と *Cancel* ボタンを表示します（任意で `utplsql.timeoutMinutes`）。
- 🌍 **i18n — 26 言語** — `utplsql.language` は VSCode に追従（26 ロケール: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he）。


## インストール

拡張機能は次の 2 つの方法でインストールできます:

1. **Marketplace から:** VSCode の拡張機能パネル（`Ctrl+Shift+X`）で **utPLSQL Test Runner** を検索し、**Install** をクリックします。
2. **手動（.vsix）:** 任意のバージョンの `.vsix` ファイルをダウンロードし、VSCode にインストールします:
   * **コマンドラインの場合:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **UI の場合:** 拡張機能パネル（`Ctrl+Shift+X`）を開き、右上の三点リーダー `...` をクリックして **Install from VSIX...** を選択します。

## 要件

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** が Oracle データベースにインストールされていること。
- **VSCode 1.125 以降**（Node 24）。

この拡張機能は `node-oracledb` を使用して Oracle データベースに直接接続します（シンドライバー、Instant Client 不要）。VSIX には `oracledb` パッケージが同梱されています。

**Oracle / utPLSQL の互換性:**

| Oracle | utPLSQL | 備考 |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | 推奨。charset は `AL32UTF8`。 |
| 12.2 | v3.1.x のみ | v3.2.x はコンパイル不可（`PLS-00222`）。イメージの `WE8DEC` では表現できない文字（例: `€`）が失われます。thin ドライバは `NLS_LANG` を無視します。 |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |

## 接続

テストを実行するには Oracle 接続文字列が必要です。解決は次の順序で行われます:

1. **アクティブな接続プロファイル** — `utplsql.activeProfile` が `utplsql.profiles` 内のプロファイルを指している（以下のすべてより優先）。
2. **`utplsql.connection` 設定** — プロジェクト/ユーザーの `settings.json` から読み取り。
3. **`UTPLSQL_CONN` 環境変数** — VSCode を開く前に設定。
4. **セッションキャッシュ** — ユーザーがプロンプトで接続文字列を入力済みの場合。
5. **ユーザーへのプロンプト** — 入力を求め、現在のセッションのみ保持。

接続プロファイル（`utplsql.profiles`）では、環境ごとに `sourcePath`、`coverageOwner` などを上書きすることもできます — 設定テーブルの `utplsql.activeProfile` を参照してください。

⚠️ **セキュリティ上の推奨事項:** 接続文字列にはパスワードが含まれます。共有環境では **`utplsql.connection` 設定を使用しないでください**（settings.json がバージョン管理されたり他人に見えたりする可能性があります）。代わりに **`UTPLSQL_CONN` 環境変数を使用してください**:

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

設定も環境変数も定義されていない場合、拡張機能は接続を尋ね、セッション中のみメモリに保持します — クリアするには **utPLSQL: Clear session connection** コマンド（コマンドパレット）を使用してください。

**受け入れられる形式:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS エイリアス**: `user/pass@tns_alias`
- **Wallet（Oracle Cloud）**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **強化された設定:** 接続設定は **`machine` スコープ**です。拡張機能は**信頼されていないワークスペースで無効**になり、プロファイルのパスワードは**接続に紐付け**られます。 (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## 仕組み

この拡張機能は `node-oracledb` を使用して Oracle データベースに直接接続し、テスト結果をリアルタイムでストリーミングし、VSCode のネイティブ API に変換します。

一時ファイルなし、バッチの完了を待つ必要なし。結果は **各テストが終了するたびに**
Test Explorer に表示されます。

## 設定

| 設定 | デフォルト | 説明 |
|---|---|---|
| `utplsql.connection` | `""` | Oracle 接続。**空のまま**にして `UTPLSQL_CONN` 環境変数を使うとパスワードを保存せずに済みます。両方とも空の場合は拡張機能が尋ねます（セッション中のみ保持）。 |
| `utplsql.sourcePath` | `install` | 本番コードのフォルダー（カバレッジをファイルにマッピングするため）。 |
| `utplsql.includePatterns` | `["**/*.pks"]` | `%suite`/`%test` を含むスペックを検出するグロブ。テストが `.sql` 内にある場合は `["**/*.sql"]` を使用します。 |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | 検出、CodeLens、装飾で PL/SQL として扱う言語 ID。拡張子はインストール済み拡張機能と `files.associations` から解決されます。`.sql` を走査したくない場合は `["plsql"]` を指定します。 |
| `utplsql.discovery.retryAttempts` | `2` | データベース検出の一時的な失敗（ネットワーク/タイムアウト）に対する追加試行回数。0 で無効。認証/権限エラーは再試行しません。 |
| `utplsql.discovery.cacheTtlSeconds` | `30` | Oracle メタデータ（`get_suites_info`、レポーター、utPLSQL スキーマ接頭辞）のメモリキャッシュ TTL（秒）。0 でキャッシュ無効。 |
| `utplsql.generate.testPackagePrefix` | `ut_` | 生成されるテストパッケージ名の接頭辞。 |
| `utplsql.generate.testPackageSuffix` | `""` | 生成されるテストパッケージ名の接尾辞。 |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | 本番パッケージのルーチンごとに生成する `%test` の数。 |
| `utplsql.generate.generateComments` | `true` | 生成される各 `%test` に `-- TODO` を付けます。 |
| `utplsql.showTestDuration` | `false` | 前回実行の所要時間をテストのラベルに付加します（例: `(1.2s)`）。 |
| `utplsql.coverageOwner` | `""` | カバレッジ対象オブジェクトのスキーマ所有者。空 = 接続ユーザーを使用（大文字）。 |
| `utplsql.coverage.schemes` | `[]` | カバレッジ対象のスキーマ（`a_coverage_schemes`）。空 = 接続ユーザー（または `utplsql.coverageOwner`）。 |
| `utplsql.coverage.includeObjects` | `[]` | カバレッジに含めるオブジェクト（`OWNER.NAME` 形式、例: `["APP.MY_PKG"]`）。動的にのみ到達するオブジェクトに有効。 |
| `utplsql.coverage.excludeObjects` | `[]` | カバレッジから除外するオブジェクト（`OWNER.NAME` 形式、例: `["UT3.UT_COVERAGE"]`）。 |
| `utplsql.coverage.includeSchemaExpr` | `""` | カバレッジに含めるスキーマの正規表現（例: `^APP$`）。 |
| `utplsql.coverage.includeObjectExpr` | `""` | カバレッジに含めるオブジェクトの正規表現。 |
| `utplsql.coverage.excludeSchemaExpr` | `""` | カバレッジから除外するスキーマの正規表現。 |
| `utplsql.coverage.excludeObjectExpr` | `""` | カバレッジから除外するオブジェクトの正規表現（例: utPLSQL フレームワークには `^UT_`）。 |
| `utplsql.coverage.htmlReport` | `false` | カバレッジの HTML レポートを `test-results/coverage.html` に書き込み、実行後に **ブラウザーで開く** / **ファイルに保存…** を提供します（fire-and-forget）。 |
| `utplsql.timeoutMinutes` | `60` | テスト実行のタイムアウト（分）。 |
| `utplsql.dbmsOutput` | `false` | テストセッションで `DBMS_OUTPUT` を有効化。デバッグに便利。 |
| `utplsql.additionalReporters` | `[]` | 毎回の実行に含める追加レポーター（例: `["ut_coverage_html_reporter"]`）。デフォルト（documentation、junit）は常に含まれ、リスト化する必要はありません。 |
| `utplsql.reporter.clientCharacterSet` | `""` | **Run with Reporter (Export)** のクライアント文字セット（`a_client_character_set`）。空欄は reporter の既定値。 |
| `utplsql.reporter.colorConsole` | `false` | エクスポートでテキストコンソール reporter の ANSI カラー（`a_color_console`）を有効にします。 |
| `utplsql.tags` | `""` | 実行するテストを絞り込む utPLSQL のタグ式（例: `fast & !integration`）。空の場合はすべて実行します。 |
| `utplsql.run.randomOrder` | `false` | テスト間の順序依存を明らかにするため、ランダムな順序で実行します。 |
| `utplsql.run.randomOrderSeed` | `0` | ランダム順のシード。`0` = データベースが選択（再現不可）。0 より大きいと同じ順序を再現します。 |
| `utplsql.codeLens.enabled` | `true` | `%suite` と `%test` の上に Run/Run with Coverage の CodeLens ボタンを表示。 |
| `utplsql.statusBar.enabled` | `true` | ステータスバーにテスト状態インジケーターを表示。 |
| `utplsql.decorations.enabled` | `true` | 実行後に `%suite` と `%test` の行へ合格/失敗のデコレーションを表示。 |
| `utplsql.oraclePoolMin` | `2` | Oracle ランナープール（node-oracledb）で保持する最小接続数。 |
| `utplsql.oraclePoolMax` | `10` | Oracle ランナープール（node-oracledb）の最大接続数。 |
| `utplsql.oraclePoolIncrement` | `1` | Oracle ランナープール（node-oracledb）拡張時の増分。 |
| `utplsql.oraclePoolPingInterval` | `60` | アイドルプール接続のヘルスチェック間隔（秒）（node-oracledb）。`0` = チェックアウトのたびに ping。 |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | ドライバーモード: `thin`（純粋な JavaScript、ネイティブクライアント不要）または `thick`（Oracle Instant Client を使用）。`thick` は NNE（Native Network Encryption）が必要なデータベースにのみ使用してください。`utplsql.oracleClientLibDir` とウィンドウの再読み込みが必要です。 |
| `utplsql.oracleClientLibDir` | `""` | Oracle Instant Client のディレクトリ。`utplsql.oracleClientMode` が `thick` の場合は必須です（例: `C:\oracle\instantclient_23_5`）。 Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| デバッグがブレークポイントで停止しない | デバッグ情報なしでコンパイルされたパッケージ、またはデバッグ権限の不足 | `PLSQL_OPTIMIZE_LEVEL <= 1` でコンパイル（または `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`）し、`DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG` を付与。`test_*.pkb` のブレークポイントはヒットしないことがあります（utPLSQL は動的 SQL でテストを実行します）。テスト対象のコードに設定してください。 |
| `utplsql.oracleClientConfigDir` | `""` | `sqlnet.ora`/`tnsnames.ora` を含む Oracle 構成ディレクトリ（TNS_ADMIN）。任意。thick モードでのみ使用されます。 |
| `utplsql.connections.tnsAdminPath` | `""` | `tnsnames.ora` のあるディレクトリ。**thin ドライバーで TNS 別名を解決**します。優先順位: この設定 → `sqldeveloper.connections.tnsConfiguration.path`（user/machine）→ `TNS_ADMIN`。 |
| `utplsql.organization` | `file` | ツリーの構成: `file`（パス単位）、`schema`（Schema > Package > Suite > Test）または `tag`（Tag > Suite > Test）。`schema` モードでは、`.pks` ファイルがワークスペースにないときはスイートもデータベース（`ut_runner.get_suites_info`、利用不可時は `ALL_OBJECTS`/`ALL_SOURCE`）から検出されます — 仮想 URI は `utplsql-db:/`（実行と失敗ジャンプは可能、CodeLens/デコレーションなし）。 · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | パスからスキーマを抽出するためのグロブパターン。プレースホルダーには `{schema}` を使用します。`schema` モードでは、パターンベースより下のディレクトリ（例: `db/*`）がデータベースでクエリされるスキーマを定義します。 |
| `utplsql.discovery.source` | `auto` | `schema` モードでのテストツリーの取得元: `auto` はデータベース API（`ut_runner.get_suites_info`）を使い、利用できない場合は `ALL_SOURCE`/ファイルにフォールバックします。`database` は API を必須にし、`file` はデータベース探索を無効にします。 |
| `utplsql.refreshDebounceMs` | `300` | Test Explorer を更新する前に `.pks`/`.pkb` ファイル監視イベントをまとめるデバウンス（ミリ秒）。 |
| `utplsql.compilationDiagnostics.enabled` | `true` | データベースからの PL/SQL コンパイルエラー（`ALL_ERRORS`）をエディターの下線および「問題」パネルに表示します（ソース "utPLSQL Compilation"）。 |
| `utplsql.setupDiagnostics.enabled` | `true` | 設定診断（接続、権限、バージョン）と **utPLSQL インストールの整合性**（UT3 スキーマ内の無効オブジェクト。"Recompile UT3" クイックフィックスあり）をクイックフィックスアクション付きで表示。 |
| `utplsql.showTagsInTree` | `false` | 各スイート/テストの `%tags` を Test Explorer のラベルに `[tag1, tag2]` として付加します。 |
| `utplsql.autoRun` | `off` | 保存時の自動実行（watch モード）: `off` または `onSave`（保存した `.pks` のスイートを再実行）。 |
| `utplsql.autoRunDelayMs` | `500` | 自動実行のファイル単位の遅延（ms）。同じファイルの連続保存は 1 回の実行にまとめられます。 |
| `utplsql.autoRunQueue` | `skip` | 実行中に自動実行が発生した場合の動作: `skip` は無視、`replace` は再スケジュール。 |
| `utplsql.profiles` | `[]` | 保存された Oracle 接続プロファイル（名前、接続、`sourcePath`/`coverageOwner` などの上書き）。環境の切り替え用。**パスワードは OS キーチェーン（VS Code SecretStorage）に保存され、設定には保存されません** — `connection` フィールドには `user@//host:port/service` のみが保存されます。インラインパスワード付きの旧プロファイルは初回使用時に自動的に移行されます。 (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | アクティブなプロファイルの ID（`utplsql.profiles`）。設定すると `utplsql.connection` を上書きします。 |
| `utplsql.sqlCoverageEnabled` | `false` | `V$SQL` 経由で実行されたビューを追跡（boolean カバレッジ）。`GRANT SELECT ON V$SQL` が必要。 |
| `utplsql.debugger.enabled` | `true` | PL/SQL テストデバッグ（`DBMS_DEBUG`）を有効化。`node-oracledb` + 権限が必要。 対象パッケージをデバッグ情報付きでコンパイルし（`PLSQL_OPTIMIZE_LEVEL <= 1`）、`DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG` を付与してください。 |
| `utplsql.debugger.stopOnException` | `true` | デバッグ中に PL/SQL 例外で一時停止。 |
| `utplsql.debugger.timeoutSeconds` | `300` | デバッグセッションのタイムアウト（秒）。 |
| `utplsql.debugger.compileOnDebug` | `false` | デバッグセッションを開始する前に、オブジェクトをデバッグ情報付きでコンパイルします（`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`）。 |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | ランタイムメッセージの言語。`auto` は VSCode に追従（pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; それ以外は en）。**26 ロケール**をカバー。 |

例（プロジェクト `.vscode/settings.json`）:

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

そして、VSCode を開く前（または PowerShell プロファイル内で）:

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### コントリビューター向け

統合テストで使用する環境変数を、プロジェクトルートに `.env` ファイル（gitignore 済み）を作成して定義します:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## 使用方法

1. PL/SQL プロジェクト（コードとテストパッケージを含む）を開きます。
2. コードとテストをデータベースでコンパイルします（Oracle 拡張機能 / SQLcl）。
3. **Testing** ビューを開きます → スイートが表示されます。
4. 実行:
   - **CodeLens** 経由 — エディター内の各 `%suite` と `%test` の上にある ▶ Run/Run with Coverage ボタン。
   - 各テスト/スイートの横の**ガター**経由、または
   - **キーボードショートカット**経由（`Ctrl+Shift+U R` = Run All、`Ctrl+Shift+U T` = Run File など）、または
   - Test Explorer ビューの **Run Tests** ボタン、または
   - **フォルダー/ファイルを右クリック** → *utPLSQL: Run tests…*（カバレッジあり/なし）。
5. 実行後、以下を確認:
   - テストアノテーションの横のエディター内**インラインデコレーション**（✓/✗/⚠）。
   - 合格/失敗数と合計所要時間を示す**ステータスバー**。
   - 詳細な結果が表示される**Test Explorer**。
6. カバレッジを取得するには、**Run with Coverage** プロファイル（または「with coverage」メニュー項目）を使用します。
7. 実行を素早く繰り返すには:
   - `Ctrl+Shift+U L` — **Rerun Last**（最後の実行を繰り返します。カバレッジあり/なし）。
   - `Ctrl+Shift+U U` — **Run at Cursor**（カーソル位置の `%test`/`%suite` を実行）。
   - `Ctrl+Shift+U X` — **Run Failed Only**（失敗したテストのみ実行）。
8. 診断にはパレットで **utPLSQL: Show information** を使用します — API/DB のバージョンをコピーオプション付きで表示します。
9. **utPLSQL: Select additional reporter...** — データベースで利用可能なレポーターを表示する QuickPick。
10. **utPLSQL: Cancel run** — 実行中の処理を停止（実行中の `Escape`）。
11. **utPLSQL: Refresh tests** — `.pks` の再検出を強制します。

> 💡 **テスト作成時のヒント:** パーサーはトークン駆動です — ファイルに `%suite`
> と `create package` 宣言があれば十分で、各 `%test` の後にその `PROCEDURE` が
> 続いていれば解析されます。空行の要件はありません。

### サポートされるアノテーション（v0.10.0+）

`%suite` と `%test` に加えて、検出では以下も認識します:

| アノテーション | Test Explorer への影響 |
|---|---|
| `-- %disabled` | スイートまたはテストがツリーに**表示されない**（検出でスキップ） |
| `-- %throws(-20001)` | テストが例外 20001 を期待することを示す（`expectedError` メタデータ） |
| `-- %tags(fast, critical)` | テストのタグ。`utplsql.tags` 設定で実行を絞り込みます（例: `fast & !integration`） |
| `-- %displayname(Name)` | `%test` の説明の代わりに表示されるカスタム名 |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | ライフサイクルフックでスイートをマーク（メタデータ） |

アノテーションは大文字小文字を区別しません。スイートヘッダー内（`%suite` から
最初の `%test` の間）ではスイートに適用され、`%test` の後ではテストに適用されます。

## コマンド

拡張機能のすべてのコマンド（パレット `Ctrl+Shift+P` のプレフィックスは `utPLSQL:`）:

| コマンド | 説明 | UI ショートカット |
|---|---|---|
| `utPLSQL: Run all tests` | ワークスペース内のすべてのスイートを実行 | Testing ビューの ▶ ボタン |
| `utPLSQL: Run tests in this file` | アクティブな `.pks`/`.pkb` のスイートを実行 | 右クリック → ファイル |
| `utPLSQL: Run tests in this file with coverage` | 同上、カバレッジプロファイル付き | 右クリック → ファイル |
| `utPLSQL: Run tests in this folder` | 選択したフォルダーのスイートを実行 | 右クリック → フォルダー |
| `utPLSQL: Run tests in this folder with coverage` | 同上、カバレッジプロファイル付き | 右クリック → フォルダー |
| `utPLSQL: Refresh tests` | `.pks` の再検出を強制 | — |
| `utPLSQL: Cancel run` | 実行中の処理を停止 | — |
| `utPLSQL: Show utPLSQL info` | API/DB のバージョンをコピーオプション付きで表示 | — |
| `utPLSQL: Select additional reporter...` | データベースのレポーターを表示する QuickPick | — |
| `utPLSQL: Clear session connection` | セッションキャッシュから接続を削除 | — |
| `utPLSQL: Rerun Last` | 最後の実行を繰り返す | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | カーソル位置のテストを実行 | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | 失敗したテストのみ再実行 | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | セットアップ全体の検証（接続、UT3 インストール）を実行し、結果を表示 | — |
| `utPLSQL: Configure connection` | `utplsql.connection` で設定を開く | — |
| `utPLSQL: Copy coverage grants to clipboard` | 権限付与 SQL をクリップボードにコピー | — |
| `utPLSQL: Show Test Explorer` | Testing ビューにフォーカス | — |
| `utPLSQL: Switch connection profile...` | アクティブな接続プロファイルを切り替え（QuickPick） | ステータスバーをクリック（アクティブプロファイルあり） |
| `utPLSQL: New connection profile...` | プロファイルを作成・有効化するウィザード | — |
| `utPLSQL: Manage connection profiles` | `utplsql.profiles` で設定を開く | — |
| `utPLSQL: Import connections from SQL Developer` | SQL Developer から接続をインポート（connections.xml） | — |
| `utPLSQL: Debug test (PL/SQL)` | アクティブなファイルのテストのデバッグセッションを開始 | — |
| `utPLSQL: アノテーションキャッシュを再構築` | データベース内の utPLSQL アノテーションキャッシュを再構築し、ツリーを更新します | — |
| `utPLSQL: カーソル位置のテストをデバッグ` | カーソル位置の `%test`/`%suite` のデバッグセッションを開始します | — |
| `utPLSQL: 失敗したテストをデバッグ` | 前回の実行で失敗したテストのデバッグセッションを開始します（複数ある場合は QuickPick） | — |
| `utPLSQL: 前回の実行をデバッグ` | 前回の実行のデバッグセッションを開始します | — |
| `utPLSQL: デバッグ用にコンパイル` | 選択したファイル/フォルダーのオブジェクトをデバッグ情報付きでコンパイルします | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: ウォレットのパスワードを設定` | アクティブなプロファイルのウォレットパスワードを設定/クリア（SecretStorage） | — |
| `utPLSQL: reporter で実行（エクスポート）` | 選択範囲を選択した reporter で実行し、出力を Output/ファイルに書き込みます（結果は変えません） | Test Explorer → menu do item |
| `utPLSQL: テストスイートを生成…` | `.pks`/`.pkb` またはデータベースオブジェクトから、ルーチンごとに `%test` を 1 つ持つ `ut_<パッケージ>.pks` を生成します（`utplsql.generate.*` オプション）。 | — |
| `utPLSQL: 関連テストを実行` | 本番の `.pks`/`.pkb`/`.sql` で `ut_<オブジェクト>` 規約に従うスイートを実行します（`Ctrl+Shift+U Shift+R`）。 | — |
| `utPLSQL: カバレッジを切り替え` | セッションのカバレッジモードを切り替えます（ステータスバーをクリック）。 | — |
| `utPLSQL: タグでテストを実行...` | 選択したタグに一致するスイート/テストを実行します（`!tag` は除外）。 | — |

> **Recompile UT3**（`utplsql.recompileUt3`）はパレットコマンド**ではありません** —
> "utPLSQL Setup" 診断（utPLSQL スキーマ内の無効オブジェクト）の内部クイックフィックスです。

## キーバインド

すべてのショートカットは `Ctrl+Shift+U` プレフィックスを使用します（Mac では `Cmd+Shift+U`）:

| ショートカット | コマンド |
|---|---|
| `Ctrl+Shift+U R` | すべてのテストを実行 |
| `Ctrl+Shift+U T` | ファイル内のテストを実行 |
| `Ctrl+Shift+U Shift+T` | カバレッジ付きでファイル内のテストを実行 |
| `Ctrl+Shift+U F` | テストを更新 |
| `Ctrl+Shift+U I` | utPLSQL 情報を表示 |
| `Ctrl+Shift+U C` | セッション接続をクリア |
| `Ctrl+Shift+U L` | 最後の実行を繰り返す |
| `Ctrl+Shift+U U` | カーソル位置で実行 |
| `Ctrl+Shift+U X` | 失敗したテストのみ実行 |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | 関連テストを実行 |
| `Ctrl+Shift+U D` | カーソル位置のテストをデバッグ |
| `Ctrl+Shift+U Shift+D` | 失敗したテストをデバッグ |
| `Escape` | 実行をキャンセル |

## カバレッジ

- **実行済み**の行はガターで緑色になります。**未実行**の行は赤色になります。
- **Test Coverage** タブに**ファイル/フォルダーごとのパーセンテージ**が表示されます。



カバレッジは `ut_coverage_cobertura_reporter` によって報告され、設定 `utplsql.sourcePath` と
スキーマ `utplsql.coverageOwner` を使用してソースファイルに自動的にマッピングされます。この拡張機能は
`package`、`package body`、`function`、`procedure`、`type body`、`trigger`、`view` の各オブジェクトを解決し、
ソースフォルダー配下で `.sql`、`.pks`、`.pkb`、`.prc`、`.fnc`、`.trg`、`.tpb`、`.bdy`、`.typ` を試します。

## レポーター

拡張機能は常に **2 つ**のデフォルトレポーターを含みます:
`ut_documentation_reporter`（stdout）と
`ut_junit_reporter`（結果 → Test Explorer）。
`ut_coverage_cobertura_reporter` は**カバレッジ付きで実行する場合にのみ**追加されます。

**動的検証** — カバレッジ付きで実行する前に、拡張機能は
`TABLE(ut_runner.get_reporters_list())` で
データベースに問い合わせ、`UT_COVERAGE_COBERTURA_REPORTER`
が存在するかを確認します。存在しない場合（例: utPLSQL が古い）、
カバレッジはスキップされ、出力に警告が表示されます。テストの実行
がブロックされることはありません。

**追加の固定レポーター** — `utplsql.additionalReporters` 設定:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
デフォルトレポーターは、ここにリストしても自動的に
重複排除されます。

**セッション限定 reporter** — コマンド **追加レポーターを選択...** がデータベースの一覧を QuickPick で開きます。選択した reporter はセッションに保存され、**次回の実行で適用**されます。

## データベースの要件

**カバレッジ**（常に）— プロファイラーを有効化します:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
これがないと、テストは実行されますがカバレッジは**空**になります。

**他のスキーマでのテスト検出**（utPLSQL **共有**インストール、例: 所有者 `UT3`）:
フレームワークがアプリケーションスキーマのテストを認識・解析するには、utPLSQL の所有者が
それらのスキーマの**ディクショナリを読み取る**必要があります:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` だけでは不十分** — これらのビューへの**直接**権限が必要です
  （`dbms_assert.sql_object_name` が definer コンテキストで実行されるため）。
- utPLSQL の **DDL トリガー**もインストールされている必要があります（アノテーションキャッシュを最新に保つため）。
- 確認（所有者として）: `SELECT ut_metadata.get_source_view_name FROM dual;` は `dba_source` を返すはずです。

> **スキーマごとのインストール**（utPLSQL がテストと同じスキーマにある）では、これらのスキーマ間権限は**不要**
> — フレームワークは自身のソースを読み取ります。

## 既知の制限事項

- 結果→テストのマッピングはパッケージ名 + テスト名/説明で行われます。
  異なるパッケージで同じ説明があると曖昧さが生じる可能性があります（インデックスは
  パッケージ単位でスコープされ、これを最小化します）。
- 検出は `.pks`（スペック）を読み取ります。`%suite`/`%test` アノテーションはスペック内に保持してください。

## トラブルシューティング

| 症状 | 考えられる原因 | 解決策 |
|---|---|---|
| スイートが表示されない | 接続の問題 | 診断には `utPLSQL: Validate setup` を実行 |
| カバレッジが空 | `GRANT EXECUTE ON DBMS_PROFILER` が不足 | [データベースの要件](#データベースの要件)の権限を実行、または `utPLSQL: Copy coverage grants to clipboard` を使用 |
| カバレッジが空 | Oracle 12.2+ では追加の権限が必要 | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| 原因不明のコンパイルエラー | PL/SQL 構文エラーを含むコード | `utplsql.compilationDiagnostics.enabled` をオン（既定）のままにします; 実行後、`ALL_ERRORS` からのエラーが「問題」パネルに表示されます |
| 接続エラー | 文字列の形式が不正、または DB に到達できない | `utPLSQL: Validate setup` を使用 |
| 実行中のタイムアウト | テストが `timeoutMinutes` より長い | `utplsql.timeoutMinutes` を増やす |
| `%suite` が認識されない | ファイルに `%suite`/`create package` がない、または `PROCEDURE` のない `%test` | スペックを確認; `utPLSQL: Refresh tests` を実行 |
| CodeLens が表示されない | `editor.codeLens` が無効、または競合 | `"editor.codeLens": true` を有効化; `utplsql.codeLens.enabled` を確認 |
| ショートカットが機能しない | 他の拡張機能や VSCode のショートカットと競合 | ファイル → 基本設定 → キーボードショートカット を開き、`utplsql` を検索して再定義 |
| 診断が必要 | 拡張機能が内部で何をしているか不明 | VSCode を起動する前に `UTPLSQL_DEBUG=1` を設定すると、拡張機能ホストのコンソールでオプトインの診断ログ（接続/検出/カバレッジの失敗のコンテキスト）が有効になります |

## 免責事項

これは独立したコミュニティプロジェクトです。utPLSQLフレームワークチームおよびOracle Corporationとは提携・承認・スポンサー関係にありません。utPLSQLおよびOracleは、それぞれの所有者の商標です。

## サポート

この拡張機能が役に立ったら、コーヒーでメンテナンスを支援できます（任意です）。☕

[☕ コーヒーをごちそうする](https://buymeacoffee.com/gilclebera)

## ライセンス

MIT © Gil Cleber Barboza

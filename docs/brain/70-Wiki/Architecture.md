---
tipo: wiki
status: ativo
titulo: "Architecture"
publicar: docs/wiki/Architecture.md
origem: ["MOC - Arquitetura"]
verificado: 2026-12-04
regras: ["SEC-014", "SEC-015", "BR-EXEC-017", "BR-CONN-020", "BR-CONN-023", "BR-LOG-002", "BR-PARSE-020", "BR-EXEC-018", "BR-STATE-001", "BR-STATE-002", "BR-DISC-001", "BR-ERR-001", "BR-CONN-025", "BR-DISC-002", "BR-STATE-003", "BR-ARCH-002", "BR-ARCH-001", "BR-ARCH-003", "BR-ARCH-004", "BR-STATE-004", "BR-PERF-001", "BR-PERF-002", "BR-QUAL-005", "BR-SITE-001", "BR-SITE-002"]
tags: [wiki]
---

# Architecture

<!-- prd:PRD-101 --> <!-- prd:PRD-102 --> <!-- prd:PRD-103 --> <!-- prd:PRD-120 --> <!-- prd:PRD-110 --> <!-- prd:PRD-111 --> <!-- prd:PRD-148 --> <!-- prd:PRD-130 --> <!-- prd:PRD-131 --> <!-- prd:PRD-128 --> <!-- prd:PRD-129 --> <!-- prd:PRD-138 --> <!-- prd:PRD-139 -->

Overview of the extension's internal architecture for contributors.

## Execution flow

![Execution architecture](images/diagram-arquitetura.png)

`src/extension.ts` is the orchestrator. `src/runner.ts` contains `executeRun`.
`src/oracleRunner.ts` contains `executeRunOracle`. The shared canonical
functions live in `src/results.ts` (`applyResultsFromCases`,
`applyCoverageFromXml`, `countResults`, `resolveStackFrameToUri`).

- `oracleRunner.ts`: conn1 executes `ut_runner.run(...)` (blocking); conn2 polls
  `UT_OUTPUT_BUFFER_TMP` with an immediate first query and adaptive backoff
  (50→500 ms; real-time documentation +
  JUnit/Cobertura XML and the HTML coverage report at the end). Each reporter
  writes to its own `output_id`; the router classifies it as console/XML/HTML,
  so the HTML report never contaminates the JUnit/Cobertura XML.
- `oracleRunCall.ts`: pure builders for the `ut_runner.run` call
  (`buildReporterList`, `buildCoverageScope`, `buildRandomOrderParams`,
  `buildRunCall`); `oraclePoll.ts`: adaptive buffer poll (immediate first query,
50→500 ms). `executeRunOracle` is
  the orchestrator (PRD-111).
- **Run serialization (PRD-148 RF1)**: `commands/run.ts` keeps the pending
  execution promise, cancels the previous run and waits for its unwind before
  the next `DELETE`/`ut_runner.run`. Export and auto-run share the same gate,
  so two executions never overlap in `UT_OUTPUT_BUFFER_TMP` or overwrite the
  results snapshot out of order.
- **Run event bus (PRD-128)**: `src/runEvents.ts` emits `suite:start`,
  `run:start`, `run:complete`, `coverage:generated`, `coverage:html:written`,
  `run:cancelled` and `run:error`. Status bar, decorations, coverage setup
  diagnostics and compilation diagnostics subscribe to the bus; the old
  callbacks remain as adapters.
- **Run strategies (PRD-129)**: `src/runStrategy.ts` selects `NormalRun`,
  `CoverageRun`, `ExportRun` or `DebugRun` from `(coverage, exportReporter,
  debug)`; `executeRun` is the dispatcher and keeps run serialization/outcome.
- **Tree organization strategies (PRD-138)**: `src/organization/strategy.ts`
  selects `FileOrganization`, `SchemaOrganization` or `TagOrganization`;
  `testTree.ts` remains the facade. `configReactivity.ts` refreshes the tree on
  organization/pattern/tag/duration changes and rebuilds CodeLens + watcher on
  `discovery.languageIds`/`files.associations`; concurrent schema expansions
  share the in-flight promise.
- **State stores (PRD-139)**: `TestStateManager` composes `CoverageStore` (LRU,
  500), `TestItemIndex` and `RunSnapshot`; `executeRun` clears coverage at the
  start of a non-empty run and the virtual-source cache is LRU-bounded (50).
- **Schema-mode identity and restore (PRD-148 RF4/RF7)**: suite/test ids carry
  the schema (`suite:<schema>:<pkg>`, `test:<schema>:<pkg>.<proc>`) to avoid
  collisions between owners; file/tag trees keep the legacy ids. The legacy
  `suite:<pkg>` lookup still works, and `hasFailures`/`Run Failed` derive from
  `lastResults`, materializing the lazy schema tree on demand after a reload.
- **Connection pooling (v0.10.0)**: managed pool (`ensurePool`), recreated if
  the connection changes, closed in `deactivate()` with a 10s drain. With
  `utplsql.oraclePoolCloseAfterRun` (default `true`, PRD-101), the last
  run/coverage/export/discovery closes an idle pool immediately; connections in
  use are never interrupted.
- `discoverUtplsqlSchema`: resolves the utPLSQL owner in Oracle order — package
  in the current schema → private synonym → public synonym → accessible
  `UT_RUNNER` package (`ALL_OBJECTS`); returns `UT3.`/`OWNER.` or `''`.
- **Discovery resilience (PRD-131)**: transient connection failures use
  `retryWithBackoff` (`discovery.retryAttempts`); `get_suites_info`,
  `get_reporters_list` and the utPLSQL schema prefix are cached in memory with
  `discovery.cacheTtlSeconds`; `discoverDbSuites` resolves the workspace folder
  by `organization.schemaPattern` (path containment, not string prefix) and
  `ALL_SOURCE` reads run with bounded concurrency (8).

### Build (v0.11.0)

<!-- prd:PRD-95 -->

`main` points to `dist/extension.mjs` — a single **ESM** bundle via **esbuild**
(`npm run bundle`), with `vscode` and `oracledb` **external**. The oracledb
native glue for **thick mode** lets the optional `utplsql.oracleClientMode =
thick` load a user-provided Oracle Instant Client; the thin driver remains the
default. The CI publishes **one VSIX per platform**: `win32-x64`, `linux-x64`,
`linux-arm64`, `darwin-arm64` with only that platform's glue (`thick+thin`), and
`win32-arm64`, `darwin-x64`, `linux-armhf`, `alpine-x64`, `alpine-arm64` as
**thin-only** fallback (no native binary — runs no-NNE databases). The universal
`npm run package` (all glues, ~2.5 MB) is for local testing. IAM/OCI auth `plugins/` are stripped — the extension only
uses user/pass connection. Pure deps (fast-xml-parser v5 + transitive) are
bundled.

## Critical separation: pure modules vs vscode-dependent

| Pure (testable with `node --test`) | Depends on `vscode` |
|---|---|
| `suiteParser.ts` — `%suite`/`%test` regex + annotations | `extension.ts` |
| `junit.ts` — JUnit XML parsing + stack frames | `runner.ts`, `results.ts` |
| `cobertura.ts` — Cobertura XML parsing | `config.ts` |
| `matching.ts` — URI/folder filter + result→test matching; `pathContainment.ts` — `isInside`/`isReallyInside`/`hasTraversalSegment` (views, schema discovery e HTML de cobertura) | `discovery.ts` |
| `codelens.ts` (parse) — `parseCodeLensItems` | `coverage.ts` — Cobertura → Coverage API |
| `state.ts`, `types.ts` (type-only) | `testTree.ts` — builds the tree (file/schema/tag), `mergeDbSuites` |
| | `languageIdentity.ts` — `discovery.languageIds` + `files.associations` → globs/seletor/watcher (PRD-109) |
| `plsqlDeclarations.ts` — extracts PROCEDURE/FUNCTION declarations from source; `scaffold.ts` — generates the `ut_<pkg>.pks` test-suite template (skeleton or one `%test` per routine, PRD-59/100) | `scriptRunner.ts` — SQL script execution |
| `i18n.ts`, `i18n/locales/*` — localization (26 locales) | `quickfix.ts` — setup diagnostics + quick-fix |
| `charset.ts` — byte→string decoding (utf8/latin1/win1252) | `compileForDebug.ts` — compile object with debug info |
| `charsetSupport.ts` — legacy-charset detection (euro preserved) | `compilationDiagnostics.ts` — ALL_ERRORS → Problems Panel |
| `debounce.ts` — coalescing helper (global + per-key, PRD-103); `perf.ts` — probe de fases/JSONL opt-in (PRD-102) | `dbSourceProvider.ts` — `utplsql-db:` virtual documents |
| `logger.ts` — logging (no `vscode`); `oracleIdentifiers.ts` — validação do prefixo de schema (`UT3.`); `redact.ts` — `maskConnection`/`redactConnection` (PRD-110) | `connectionProfiles.ts` — connection profiles |
| `errors.ts` — hierarquia `UtplsqlError` + `mapOracleError`/`formatUserError` (PRD-130); `configValidation.ts` — validação de settings com fallback; `configCache.ts` — snapshot de configuração invalidável (PRD-130); `retry.ts` — retry/backoff e `isRetryable`; `metadataCache.ts` — cache TTL de metadados Oracle (PRD-131); `lru.ts` — LRU genérico; `stateStore/coverageStore.ts`, `stateStore/testItemIndex.ts`, `stateStore/runSnapshot.ts`, `stateStore/persisted.ts` — stores do estado (PRD-139) | `decorations.ts` — inline ✓/✗/⚠ decorations |
| | `statusBar.ts` — status bar indicator |
| | `viewCoverage.ts` — DeclarationCoverage + V$SQL view tracking |
| | `dbmsDebug.ts`, `debugger.ts` — PL/SQL debugging via DBMS_DEBUG |
| `tnsnames.ts` — `tnsnames.ora` alias resolution (thin driver) | `oracleClient.ts` — thin/thick mode init |
| | `oracleConnection.ts` — connection string, TNS resolution and connection user; `oraclePool.ts` — pool lifecycle/activity; `oracleSchema.ts` — schema discovery, reporters and annotation cache; `oracleRunner.ts` — orchestrator + re-exports |
| | `debugTargets.ts` — alvo das variações de debug; `coverageDecision.ts` — cobertura efetiva (explícito ?? `coverageAlways`); `tagFilter.ts` — filtro por `%tags` (inclusão/exclusão); `autoRun.ts` — debounce por arquivo + guarda de concorrência do auto-run (watch) | `annotation.ts` — `findAnnotationAtLine` (run/debug at cursor); `virtualSource.ts` — URIs virtuais `utplsql-source:`; `oracleRunner.ts` — orquestrador (`executeRunOracle`), reexporta pool/schema/conexão |

Modules in the left column **do not import `vscode`** (at runtime) and are
testable with `node --test` without any setup. Full list: `src/*.ts`.

![Internationalization (i18n) diagram](images/diagram-i18n.png)

![PL/SQL debugger (DBMS_DEBUG) diagram](images/diagram-debugger.png)

## Context keys

| Key | When |
|---|---|
| `utplsql:activated` | Extension activated |
| `utplsql:running` | Execution in progress |
| `utplsql:connected` | Connection resolved/cleared |
| `utplsql:hasFailures` | Last run had failures |

## Settings data flow

| Setting (package.json) | config.ts (`readConfig`) | Usage |
|---|---|---|
| `utplsql.sourcePath` | `cfg.sourcePath` | `resolveSourceUri` (coverage mapping) |
| `utplsql.includePatterns` | `cfg.includePatterns` | `discovery.ts` (findFiles) |
| `utplsql.discovery.languageIds` | `cfg.discoveryLanguageIds` | `languageIdentity.ts` → globs for discovery/CodeLens/watcher (PRD-109) |
| `utplsql.timeoutMinutes` | `cfg.timeoutMinutes` | run timeout (`Promise.race` + cancellation) |
| `utplsql.dbmsOutput` | `cfg.dbmsOutput` | enables `DBMS_OUTPUT` and drains it with `GET_LINE` on `conn1` (the session that runs the tests) |
| `utplsql.additionalReporters` | `cfg.additionalReporters` | extra reporters in the `a_reporters` param of `ut_runner.run` (deduplicated) |
| `utplsql.tags` | `cfg.tags` | `a_tags` of `ut_runner.run` (server-side tag filter) |
| `utplsql.run.randomOrder`/`run.randomOrderSeed` | `cfg.randomOrder`/`randomOrderSeed` | `a_random_test_order`/`_seed` of `ut_runner.run` |
| `utplsql.coverage.schemes`/`includeObjects`/`excludeObjects` | `cfg.coverage*` | `a_coverage_schemes`/`a_include_objects`/`a_exclude_objects` binds |
| `utplsql.coverage.includeSchemaExpr`/`…ObjectExpr`/`exclude…Expr` | `cfg.coverage*Expr` | `a_include_*_expr`/`a_exclude_*_expr` binds of `ut_runner.run` |
| `utplsql.coverage.htmlReport` | `cfg.coverageHtmlReport` | `oracleRunner.ts` grava `test-results/coverage.html`; `runner.ts` notifica após o `run.end()` |
| `utplsql.discovery.source` | `cfg.discoverySource` | `auto` \| `file` \| `database` — DB-first discovery (`testTree.ts`/`discovery.ts`) |
| `utplsql.oraclePoolMin/Max/Increment/PingInterval` | `cfg.oraclePool*` | `oraclePool.ts` (`ensurePool`) |
| `utplsql.oraclePoolCloseAfterRun` | `cfg.oraclePoolCloseAfterRun` | `oraclePool.ts` (`beginOracleActivity`/`closeIdleOraclePool`, PRD-101) |
| `utplsql.trace` | `cfg.trace` | `logger.ts` (`setTraceEnabled`/`logger.trace`, PRD-102) |
| `utplsql.perf.enabled`/`perf.reportFile` | `cfg.perfEnabled`/`cfg.perfReportFile` | `extension.ts` + `perf.ts` (probe de fases/JSONL, PRD-102) |
| `utplsql.oracleClientMode`/`oracleClientLibDir`/`oracleClientConfigDir` | `cfg.oracleClient*` | `oracleClient.ts` (`ensureOracleClient`, called from `ensurePool`) |
| `utplsql.connections.tnsAdminPath` | `cfg.tnsAdminPath` | `oracleConnection.ts` (`resolveConnectString` → `tnsnames.ora`); fallback: SQL Developer user path, `TNS_ADMIN` |
| `utplsql.profiles` (`walletLocation`) | `cfg.walletLocation`/`cfg.walletPassword` | `oraclePool.ts` (`ensurePool` → `createPool`); password in SecretStorage |
| `utplsql.codeLens/statusBar/decorations.enabled` | `cfg.*Enabled` | UX providers (inclui o item de toggle de cobertura, PRD-54) |
| `utplsql.compilationDiagnostics.enabled` | `cfg.compilationDiagnosticsEnabled` | `compilationDiagnostics.ts` — ALL_ERRORS → Problems Panel (after each run) |
| `utplsql.setupDiagnostics.enabled` | `cfg.setupDiagnosticsEnabled` | `quickfix.ts` |
| `utplsql.organization`/`organization.schemaPattern` | `cfg.organization`/`organizationSchemaPattern` | `extension.ts` (tree + DB discovery) |
| `utplsql.connection` | `resolveConnection()` | Oracle connection param |
| `UTPLSQL_CONN` (env) | `resolveConnection()` (2nd source) | Oracle connection param |

## Test infrastructure

### vscode stub

Modules that import `vscode` (right column) use a two-layer stub system:

1. **Per test** — `src/test/unit/setup.ts` redirects `require('vscode')`
   to `src/test/vscode-stub.ts`
2. **Global runner** — `scripts/run-tests.cjs` with `--require scripts/test-setup.cjs`
   as a safety net

### Integration tests

`npm run test:integration` launches a VSCode instance via `@vscode/test-cli`.
Requires a real Oracle database + `UTPLSQL_CONN` defined in `.env`.

### CI

`ci.yml` runs the unit build on Ubuntu with Node **24/26** (docs/brain/audit
gates only on 24) and a `unit-windows` job (Node 24) covering
`compile`/`lint`/`typecheck`/`test:unit`, so path and CRLF behavior is exercised
on Windows too (PRD-149 RF5). The Linux Node 24 job also runs `npm run bundle` +
`npm run bundle:check`, enforcing the 1.000.000-byte budget on
`dist/extension.mjs` (PRD-149 RF8 / BR-PERF-001). <!-- prd:PRD-149 -->

The **performance harness** (PRD-149 RF1 / BR-PERF-002) generates a database
fixture, measures `discovery`, `buildTree`, `run`, `poll` and `parseXml` through
`executeRunOracle`, and the `Performance` workflow fails when a phase exceeds the
versioned budget in `src/test/perf/perf-baseline.json` beyond the 3x tolerance.
The fixture annotations use the blank-line layout required by utPLSQL and the
CLI rebuilds the annotation cache after generate/drop. <!-- prd:PRD-149 -->

The TypeScript **strict index gate** (PRD-149 RF6 / BR-QUAL-005) runs on
production code via `tsconfig.json` (`noUncheckedIndexedAccess` and
`noUnusedLocals`); tests use `tsconfig.test.json` with those two flags off until
the follow-up migration (584 errors measured in 2026-12-04). <!-- prd:PRD-149 -->

The public documentation site (`site/docs/**`) is generated from `docs/wiki/**`
by `scripts/site-docs.cjs`; `docs-check` validates every page (title, canonical,
h1, local links, sitemap). The GitHub Wiki remains a `noindex` archive
(PRD-97 / BR-SITE-002). <!-- prd:PRD-97 -->

## Result → test mapping

`applyResultsFromCases` in `results.ts` (canonical function, v0.11.0) uses
heuristics: match by `package` (last segment of JUnit `classname`) +
test name/description, with name-based fallback. The match index is built
in `matching.ts` (pure functions `buildMatchIndex`/`findByNameOnly`), scoped
by package to minimize ambiguity. `applyResultsFromCases` in `results.ts` is
the canonical mapping step; `runner.ts` only orchestrates (`executeRun` →
`executeRunOracle`).

## Coverage file resolution

`resolveSourceUri` in `coverage.ts` tries:
1. Absolute path (already resolved)
2. Relative to workspace folder
3. Relative to `sourcePath`

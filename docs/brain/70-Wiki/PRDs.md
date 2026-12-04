---
tipo: wiki
status: ativo
titulo: "PRDs and roadmap"
publicar: docs/wiki/PRDs.md
origem: ["MOC - PRDs"]
verificado: 2026-12-04
tags: [wiki]
---

# PRDs and roadmap

The extension uses **Product Requirements Documents** (PRDs) to plan and
track features.

## What are PRDs

Markdown documents in `docs/prd/` that describe a proposed change:
context, requirements, solution, test plan, and rollout. Each PRD goes
through a 4-stage lifecycle.

## Lifecycle

```
⚪ Proposed  →  🔵 Approved  →  🟡 In development  →  🟢 Completed
proposed/       approved/       in-progress/              completed/
```

The **`status:` field in the note's frontmatter** (in `docs/brain/20-PRDs/`) is
the source of truth. `npm run brain:build` generates the `docs/prd/<status>/`
files and the index; do not move the generated files by hand.

## Current roadmap

### 🟢 Completed

| # | PRD | Version |
|---|---|---|
| 01 | `java` invocation mode (launcher bypass) | 0.3.0 |
| 02 | `extension.ts` refactoring | 0.4.0 |
| 03 | CI pipeline + Linter | 0.4.0 |
| 04 | Test coverage expansion | 0.4.0 |
| 05 | Progress feedback and cancellation | 0.5.0 |
| 06 | Multiple workspace folders support | 0.5.0 |
| 07 | Node 24 + TypeScript 6.0 upgrade | 0.4.0 |
| 08 | Advanced CLI options exposed as settings | 0.5.0 |
| 09 | `utplsql info` diagnostics | 0.5.0 |
| 10 | Dynamic reporters | 0.7.0 |
| 11 | Real-time result streaming | 0.9.0 |
| 13 | Test infrastructure with real Oracle | 0.6.0 |
| 14 | utPLSQL test schema and objects | 0.6.0 |
| 15 | Integration tests with real database | 0.6.0 |
| 16 | Integration tests for both invocation modes | 0.6.0 |
| 17 | Custom JVM flags for the `java` mode | 0.9.0 |
| 18 | `engines.node` alignment with CI | 0.7.1 |
| 19 | PRD system normalization | 0.7.1 |
| 20 | Dependencies and configuration cleanup | 0.7.1 |
| 21 | CI/CD workflow improvements | 0.11.0 |
| 22 | Sync images in wiki workflow | 0.7.1 |
| 23 | Wiki screenshots: checklists + diagrams | 0.10.0 |
| 24 | CodeLens Integration | 0.8.0 |
| 25 | Status Bar Indicator | 0.8.0 |
| 26 | Inline Test Result Decorations | 0.8.0 |
| 27 | Default Keybindings | 0.8.0 |
| 28 | PL/SQL Compilation Diagnostics | 0.9.0 |
| 29 | Jump to Failing Assertion | 0.9.0 |
| 30 | Schema-Aware Test Organization | 0.9.0 |
| 31 | Smart Re-run Patterns | 0.8.0 |
| 32 | Quick-Fix Setup Diagnostics | 0.9.0 |
| 35 | Windows coverage fix | 0.7.2 |
| 36 | Reporter parse fix with descriptions | 0.7.2 |
| 37 | TypeScript code coverage with `c8` | 0.9.0 |
| 38 | Connection Pooling in Oracle Runner | 0.10.0 |
| 39 | Eliminate duplicate code between runners | 0.10.0 |
| 40 | Refactor executeRunOracle: Options Object | 0.10.0 |
| 41 | utPLSQL installation verification | 0.11.0 |
| 42 | SuiteParser: extended annotation parsing | 0.10.0 |
| 43 | Schema-mode: discovery via ALL_OBJECTS/ALL_SOURCE | 0.11.0 |
| 44 | Result→test matching as a pure function | 0.11.0 |
| 45 | Bundling with esbuild + node-oracledb tree-shaking | 0.11.0 |
| 46 | Major dependency updates | 0.11.0 |
| 34 | Multi-Connection Profiles | 0.12.0 |
| 48 | Derived Function Coverage (DeclarationCoverage) | 0.12.0 |
| 12 | SQL coverage (views, queries) | 0.12.0 |
| 33 | PL/SQL Debugger Integration | 0.12.0 |
| 49 | Internationalization (i18n) of text content | 0.12.0 |
| 62 | SQL script execution against connection profiles | 0.12.0 |
| 63 | Bilingual wiki (pt-BR/en); English-only since 0.12.1 | 0.12.0 |
| 64 | Oracle-only migration (drop utPLSQL-cli/Java) | 0.12.0 |
| 65 | Schema-mode and security fixes | 0.12.0 |
| 66 | Connection robustness, logging and cache | 0.12.0 |
| 67 | Code quality, cleanup and performance | 0.12.0 |
| 68 | Restore Oracle diagnostics and session reporter | 0.12.0 |
| 70 | Optional thick mode (Instant Client) for NNE | 0.12.1 |
| 71 | Fix the debugger for the real `DBMS_DEBUG` | 0.12.1 |
| 72 | Oracle database test matrix | 0.12.1 |
| 73 | Compile for Debug (command + menus) | 0.12.1 |
| 69 | Oracle Runner: typed binds, `a_tags` and reporter validation | 0.13.0 |
| 74 | DB-first suite discovery (`get_suites_info`) | 0.13.0 |
| 77 | Rebuild the utPLSQL annotation cache | 0.13.0 |
| 78 | Random test order with seed | 0.13.0 |
| 79 | Advanced coverage scope (regex + exclusions) | 0.13.0 |
| 83 | VSIX package hygiene | 0.13.0 |
| 84 | Oracle 12.2 support (alternative utPLSQL floor) + charset | 0.13.0 |
| 85 | Canonical second brain (Obsidian) with MCP and knowledge layers | 0.13.0 |
| 86 | Debugger honors `stopOnException` (`break_exception`) | 0.13.0 |
| 87 | Results and jump-to-failure for `%suitepath` suites | 0.13.0 |
| 75 | Lazy test tree (incremental resolution) | 0.14.0 |
| 76 | Run/export with an arbitrary reporter | 0.14.0 |
| 80 | Virtual database source document | 0.14.0 |
| 81 | Connection settings security hardening | 0.14.0 |
| 82 | TNS resolution in thin + wallet password in SecretStorage | 0.14.0 |
| 94 | VS Code floor 1.101 (Node 22 runtime) | 0.14.0 |
| 52 | Inline expected × actual diff on failures | 0.15.0 |
| 53 | Debug variants (cursor, failed, last) | 0.15.0 |
| 54 | Coverage toggle on the status bar | 0.15.0 |
| 51 | Run and select by tag (`%tags`) | 0.15.0 |
| 55 | Test tree organization by tag | 0.15.0 |
| 50 | Auto-run on save (watch mode) | 0.15.0 |
| 96 | Public site and landing page (GitHub Pages) | 0.15.0 |
| 59 | Test suite scaffold (skeleton) | 0.16.0 |
| 100 | Test suite generation from a package (advanced scaffold) | 0.16.0 |
| 56 | Duration per test and result persistence | 0.16.0 |
| 57 | Multi-root: `root`/`sourcePath` per folder | 0.16.0 |
| 58 | Run Related Tests | 0.16.0 |
| 109 | PL/SQL language identity and configurable `languageIds` | 0.17.0 |
| 105 | utPLSQL snippets: annotations and matchers | 0.17.0 |
| 108 | HTML coverage report opened in the browser | 0.17.0 |
| 98 | Documentation anti-drift: generated tables and PRD→docs link | 0.18.0 |
| 104 | CI supply chain: Dependabot, SHA pins and dependency audit | 0.18.0 |
| 110 | Defensive hardening: SQL identifier, log redaction and scripts | 0.18.0 |
| 113 | Lint scope beyond `src/` | 0.18.0 |
| 114 | Typed `vscode` stub and `any` reduction | 0.18.0 |
| 118 | Commit signing and verified origin on `main` | 0.18.0 |
| 119 | Verifiable security posture: OSSF Scorecard and `main` protection | 0.18.0 |
| 123 | Official Oracle 11g (11.2) thick mode support | 0.18.0 |
| 47 | Node 24 toolchain and Node 26 CI | 0.19.0 |
| 95 | Runtime modernization: ESM (`.mjs`), ES2024 and Node 24 stdlib | 0.19.0 |
| 111 | Split `executeRunOracle` into testable steps | 0.19.0 |
| 124 | node-oracledb 26 upgrade with matrix and packaging validation | 0.19.0 |
| 127 | VS Code 1.125 floor and Node 24 runtime | 0.19.0 |
| 101 | Idle connection pool cleanup after the last operation | 0.20.0 |
| 102 | Tracing and performance instrumentation | 0.20.0 |
| 103 | Incremental source reindex (per-URI watcher) | 0.20.0 |
| 106 | Performance harness: in-database fixture and phases | 0.20.0 |
| 107 | Hardened integration fixture with an unprivileged user | 0.20.0 |
| 120 | Lean activation and lazy setup validation | 0.20.0 |
| 125 | Full thick suite and database matrix | 0.20.0 |
| 146 | Build provenance attestations on publish | 0.20.0 |
| 147 | Marketplace listing page with screenshots and metadata | 0.20.0 |
| 148 | Execution and state reliability after the 0.20.0 audit | 0.20.1 |
| 150 | True thick-full: thick init and pool recovery after break | 0.20.1 |
| 130 | Configuration validation and typed errors | 0.21.0 |
| 137 | Wallet password bound to the profile connection | 0.21.0 |
| 131 | Discovery resilience: retry, metadata cache and Memento pruning | 0.21.0 |
| 128 | Typed run event bus and callback decoupling | 0.21.0 |
| 129 | Run orchestration with the Strategy pattern | 0.21.0 |
| 138 | Tree organization with the Strategy pattern | 0.21.0 |
| 139 | Split state stores and LRU coverage cache | 0.21.0 |
| 115 | Split locale catalogs by locale | 0.22.0 |
| 88 | Locale-aware number and duration formatting | 0.22.0 |
| 90 | CLDR plurals in the message catalog | 0.22.0 |
| 89 | Pseudo-localization and hardcoded-string gate | 0.22.0 |
| 91 | README variant parity and locale registry | 0.22.0 |
| 92 | RTL locales: Arabic and Hebrew | 0.22.0 |
| 93 | Continuous localization pipeline | 0.22.0 |
| 112 | Error-handling audit: silent catches and robustness | 0.23.0 |
| 60 | Branch coverage (viability investigation) | 0.23.0 |
| 97 | Documentation on the site | 0.23.0 |
| 99 | Reusable knowledge base | 0.23.0 |
| 116 | Direct module tests | 0.23.0 |
| 117 | Split script property tests | 0.23.0 |
| 126 | Branch coverage and CLI tests | 0.23.0 |
| 149 | Performance and engineering quality | 0.23.0 |

### ⚪ Proposed

The complete, generated list is in [docs/prd/index.md](../../prd/index.md).
The 0.19.0 has 47/95/111/124/127 **completed**; the 0.20.0 closes
101/102/103/106/107/120/125/146/147 (125 with the documented 11g limitation and
the true-thick residual tracked by PRD-150). Next: 0.21.0 (128/129/130/131/137/138/139 completed),
0.22.0 (88–93/115), 0.23.0 (60/97/99/112/116/117/126/149 completed),
0.24.0 (121/122/142-145/153-155) and 0.25.0 (132/133/140/141/151). The `status:` in each
note's frontmatter is authoritative; this page does not duplicate the full
table.

## How to propose a PRD

1. Create a note `prd-NN-slug` in `docs/brain/20-PRDs/` from
   `_templates/template-prd.md` and fill in the frontmatter (`status: proposed`).
2. Run `npm run brain:sync && npm run brain:build` to regenerate
   `docs/prd/index.md` and the files under `docs/prd/`.
3. Run `npm run sync-prds` to create the GitHub issue.

The full catalog is at `docs/prd/index.md`. Corresponding issues are on
[GitHub Issues](https://github.com/thepaneb/vscode-utplsql/issues)
with labels `prd:*`.

---
tipo: wiki
status: ativo
titulo: "Tests"
publicar: docs/wiki/Tests.md
origem: ["01-test-discovery","02-test-execution","03-results-and-reporting"]
verificado: 2026-12-04
regras: ["BR-TEST-001", "BR-TEST-002", "BR-TEST-004", "BR-TEST-005", "BR-CONN-024"]
tags: [wiki]
---

# Tests

<!-- prd:PRD-106 --> <!-- prd:PRD-107 --> <!-- prd:PRD-125 --> <!-- prd:PRD-147 --> <!-- prd:PRD-150 --> <!-- prd:PRD-149 -->

O gate `src/test/unit/marketplaceImages.test.ts` valida o manifesto de imagens do Marketplace.

<!-- prd:PRD-125 -->

Overview of the extension's tests and how to run them.

## Test types

| Type | Runner | Location | Requires database? |
|---|---|---|---|
| Unit | `node --test` | `src/test/unit/` | No |
| Integration | `@vscode/test-cli` | `src/test/integration/` | Optional (with `.env`) |

## Unit tests

Unit tests live in `src/test/unit/` (125 files). They cover pure
modules and modules that depend on `vscode`, using `src/test/vscode-stub.ts`.
The folder is the source of truth for the current list; run
`npm run test:unit` to execute it.

> Tests using `mock.module` (`oracledb-missing-catch.test.ts`,
> `oracledb-default-absent.test.ts`) need `--experimental-test-module-mocks`.
> That flag is already wired into `npm run test:unit` and `npm run test:coverage`.

There is also **TypeScript coverage** with `c8`:

```bash
npm run test:coverage   # thresholds: 97% lines/statements, 94% branches, 98% functions
```

### How to create a test

1. Create `src/test/unit/my_module.test.ts`:

```typescript
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { myFunction } from '../../my_module.js';

describe('myFunction', () => {
  it('returns x for input y', () => {
    assert.strictEqual(myFunction('y'), 'x');
  });

  it('throws an error for invalid input', () => {
    assert.throws(() => myFunction(null));
  });
});
```

2. If the test uses vscode-dependent modules, add the following line at the top:

```typescript
import './setup.js';  // redirects require('vscode') → stub
```

### How to run

```bash
# All
npm test

# Specific file
node --test out/test/unit/junit.test.js

# By name pattern
node --test --test-name-pattern "parse" out/test/unit/**/*.test.js
```

> `node --test <directory>` fails (tries to load the folder as a module).
> Always use the glob `out/test/unit/**/*.test.js`. Compile before running (`npm run compile`).

## Integration tests

Test the extension inside a real VSCode instance:

Integration tests live in `src/test/integration/` (31 files); the folder is
the source of truth for the list, with two modes:

- **Without database**: test discovery, commands, UI — do not require Oracle
- **With database** (`describeDB`): test real execution, coverage, reporters —
  require Oracle + environment variables

Fast subsets / modes:

- `npm run test:integration:smoke` — Oracle capabilities + the DBMS_DEBUG cycle
  (package via direct call and standalone function/namespace `toplevel`) +
  `v017-features` (CodeLens/associations/snippets/HTML coverage), ~1 min.
- `npm run test:integration:thick` — thick mode (Instant Client) in an isolated
  host; needs `ORACLE_CLIENT_LIB_DIR` (Oracle Client 19c+).
- `npm run test:integration:thick-full` - thick suite (23ai nightly; 11g
  experimental; PRD-125/PRD-150).
  Excludes the thin-only tests (`prd70-sqlplus`, `v014-tns`), `thickMode`
  (reinicializa o cliente), os testes de UI/comandos (`extension`,
  `commandsE2E`) e o debugger de function standalone. It needs
  `ORACLE_CLIENT_LIB_DIR` and `UTPLSQL_CONN`.
- `npm run db:matrix` — runs the suite against multiple Oracle versions (see
  [[Contributing]]). The 11g legacy axis is thick-only:
  `npm run db:matrix -- --only 11xe --thick` (requires `ORACLE_CLIENT_LIB_DIR_11XE`
  or the global `ORACLE_CLIENT_LIB_DIR`). The full thick axis is
  `--thick-full` (experimental).

### Setup

Create a `.env` file at the project root:

```bash
UTPLSQL_CONN=UT3/password@//localhost:1521/XEPDB1
```

### Database fixtures

Tests with database use a test schema with example packages:

```
src/test/integration/fixtures/
├── setup.sh                       ← environment setup script
├── setup.sql                      ← schema creation + grants (idempotent)
├── compile_packages.sql           ← test package compilation
├── settings.example.json          ← example workspace settings
├── test_betwnvarchar.pks          ← example suite 1
├── test_calculator.pks/.sql       ← suite + production object
├── test_employees.pks             ← example suite 3
├── test_math.pks                  ← example suite 4
└── test_math_fail.pks             ← suite with intentional failure
```

### How to run

```bash
npm run test:integration
```

### VSCode stub

Modules that depend on `vscode` use `src/test/vscode-stub.ts` — a complete
mock of the VSCode APIs (`TestController`, `TestRun`, `workspace`, etc.).
The stub is loaded in two ways:

1. `import './setup.js'` at the top of the test file (explicit)
2. `--require scripts/test-setup.cjs` in the global runner (safety net)
## Performance harness and thick-full

The performance harness (PRD-106) generates a deterministic in-database fixture
(`PERF_####`) with `npm run perf:generate` and runs the extension phases with
`npm run test:perf`. Measurements are written as JSONL to
`test-results/perf-report.jsonl`; the script is intended for weekly/dispatch CI
and never for the PR critical path.

The thick-full axis (PRD-125/PRD-150) runs the integration suite with
`npm run test:integration:thick-full`. The harness initializes Instant Client
before raw-connection tests, so it no longer silently falls back to thin
(`NJS-118`), and `thickSetup` fails the host if `oracledb.thin !== false`
(guard test). After a timeout/cancellation the runner drops the broken
connections and discards the pool, so the next run gets a clean pool.

Known skips in this axis (documented, not `continue-on-error`): UI/commands and
multi-root (thin axis), `thickMode` (isolated host), thin-only tests, and the
DBMS_DEBUG E2E files — they pass isolated but leave `pipe get` sessions that
destabilize the shared thick host (#288). On 11g/utPLSQL 3.1 the axis also skips
`runTimeoutE2E` (before-hook flow), schema-node run, cancellation, random-order
bind BOOLEAN and the stack-frame qualification assertion; with those skips the
11g full is green (75 passing / 17 pending). In thick, `break()` does not reliably
preempt a blocking `execute` (12.2/18c always; 19c/21c can be intermittent), so
the cancellation/timeout tests are skipped on the thick axis; the thin axis and
the dedicated 23free run cover the abort path. The 11g dispatch remains
experimental and the thick smoke (5 tests) is the supported gate.


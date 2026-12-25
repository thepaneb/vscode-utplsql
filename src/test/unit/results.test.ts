import './setup.js';
import assert from 'node:assert';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { test } from 'node:test';
import type * as vscodeApi from 'vscode';
import type { TestCaseResult } from '../../junit';
import { applyCoverageFromXml, applyResultsFromCases, resolveStackFrameToUri } from '../../results';
import { TestStateManager } from '../../state';
import type { ItemMeta } from '../../types';
import {
  makeFolder,
  makeMeta,
  makeTestRun as makeRun,
  makeState,
  makeTestItem,
  makeUri,
} from '../fixtures';
import * as vscode from '../vscode-stub';

// ── resolveStackFrameToUri ───────────────────────────────────────────

test('resolveStackFrameToUri: encontra suite nos cachedItems', () => {
  const suiteUri = makeUri('/ws/tests/ut_app.pks');
  const suiteItem = makeTestItem('suite:app');
  const state = makeState(
    new Map([[suiteItem, makeMeta({ kind: 'suite', packageName: 'app', uri: suiteUri })]]),
    [suiteItem],
  );
  const loc = resolveStackFrameToUri([{ objectName: 'APP', line: 42 }], state);
  assert.ok(loc);
  assert.strictEqual(loc.uri.fsPath, '/ws/tests/ut_app.pks');
  assert.strictEqual(loc.range.start.line, 41);
});

test('resolveStackFrameToUri: ignora frames internos UT_', () => {
  const suiteUri = makeUri('/ws/ut_app.pks');
  const suiteItem = makeTestItem('suite:app');
  const state = makeState(
    new Map([[suiteItem, makeMeta({ kind: 'suite', packageName: 'app', uri: suiteUri })]]),
    [suiteItem],
  );
  const loc = resolveStackFrameToUri(
    [
      { objectName: 'UT_ASSERT', line: 10 },
      { objectName: 'UT3.UT_UTILS', line: 11 },
      { objectName: 'APP', line: 42 },
    ],
    state,
  );
  assert.ok(loc);
  assert.strictEqual(loc.range.start.line, 41);
});

test('resolveStackFrameToUri: fallback para {objName}.pks no workspace', () => {
  vscode.workspace.__setWorkspaceFolders([{ uri: { fsPath: '/ws' }, name: 'ws', index: 0 }]);
  try {
    const state = makeState(new Map(), []);
    const loc = resolveStackFrameToUri([{ objectName: 'APP_PKG', line: 7 }], state);
    assert.ok(loc);
    assert.strictEqual(loc.uri.fsPath, '/ws/app_pkg.pks');
    assert.strictEqual(loc.range.start.line, 6);
  } finally {
    vscode.workspace.__setWorkspaceFolders(undefined);
  }
});

test('resolveStackFrameToUri: undefined quando so ha frames internos', () => {
  vscode.workspace.__setWorkspaceFolders(undefined);
  const state = makeState(new Map(), []);
  const loc = resolveStackFrameToUri([{ objectName: 'UT_ASSERT', line: 10 }], state);
  assert.strictEqual(loc, undefined);
});

// ── Frames qualificados com o schema (formato real do utPLSQL) ──────────────
// O utPLSQL emite `at "SCHEMA.PACKAGE.PROCEDURE", line N`. O nome da suite vem
// do arquivo .pks, sem schema e sem procedimento: 2 segmentos => último,
// 3+ => penúltimo.

function suiteState(packageName: string, fsPath: string) {
  const suiteUri = makeUri(fsPath);
  const suiteItem = makeTestItem(`suite:${packageName}`);
  return makeState(
    new Map([[suiteItem, makeMeta({ kind: 'suite', packageName, uri: suiteUri })]]),
    [suiteItem],
  );
}

test('resolveStackFrameToUri: frame de 3 segmentos usa o penultimo (o pacote)', () => {
  const state = suiteState('test_math_fail', '/ws/tests/test_math_fail.pks');
  const loc = resolveStackFrameToUri(
    [{ objectName: 'UT3.TEST_MATH_FAIL.EXPECTS_ONE_TO_EQUAL_TWO', line: 4 }],
    state,
  );
  assert.ok(loc);
  assert.strictEqual(loc.uri.fsPath, '/ws/tests/test_math_fail.pks');
  assert.strictEqual(loc.range.start.line, 3);
});

test('resolveStackFrameToUri: frame de 2 segmentos usa o ultimo (o pacote)', () => {
  const state = suiteState('test_math_fail', '/ws/tests/test_math_fail.pks');
  const loc = resolveStackFrameToUri(
    [{ objectName: 'UTPLSQL_TEST.TEST_MATH_FAIL', line: 9 }],
    state,
  );
  assert.ok(loc);
  assert.strictEqual(loc.uri.fsPath, '/ws/tests/test_math_fail.pks');
  assert.strictEqual(loc.range.start.line, 8);
});

test('resolveStackFrameToUri: frame qualificado sem suite no cache usa a fonte virtual', () => {
  vscode.workspace.__setWorkspaceFolders([{ uri: { fsPath: '/ws' }, name: 'ws', index: 0 }]);
  try {
    const loc = resolveStackFrameToUri(
      [{ objectName: 'UT3.TEST_MATH_FAIL.EXPECTS_ONE_TO_EQUAL_TWO', line: 4 }],
      makeState(new Map(), []),
    );
    assert.ok(loc);
    assert.strictEqual(loc.uri.toString(), 'utplsql-source:/UT3/TEST_MATH_FAIL.pkb');
    assert.strictEqual(loc.range.start.line, 3);
  } finally {
    vscode.workspace.__setWorkspaceFolders(undefined);
  }
});

test('resolveStackFrameToUri: suite do usuário com prefixo UT_ resolve o frame', () => {
  const state = suiteState('ut_my_app', '/ws/tests/ut_my_app.pks');
  const loc = resolveStackFrameToUri([{ objectName: 'APP.UT_MY_APP.TEST_X', line: 7 }], state);
  assert.ok(loc);
  assert.strictEqual(loc.uri.fsPath, '/ws/tests/ut_my_app.pks');
  assert.strictEqual(loc.range.start.line, 6);
});

test('resolveStackFrameToUri: frame interno do schema de install e o do usuario', () => {
  const state = suiteState('test_math_fail', '/ws/tests/test_math_fail.pks');
  const loc = resolveStackFrameToUri(
    [
      { objectName: 'UT3.UT_ASSERT', line: 10 },
      { objectName: 'UT3.UT_RUNNER', line: 151 },
      { objectName: 'UT3.TEST_MATH_FAIL.EXPECTS_ONE_TO_EQUAL_TWO', line: 4 },
    ],
    state,
  );
  assert.ok(loc);
  assert.strictEqual(loc.uri.fsPath, '/ws/tests/test_math_fail.pks');
  assert.strictEqual(loc.range.start.line, 3);
});

// ── applyResultsFromCases ────────────────────────────────────────────

test('applyResultsFromCases: failed com stackFrames ganha location', () => {
  const cases: TestCaseResult[] = [
    {
      classname: 'shm.app',
      name: 't_broken',
      status: 'failed',
      message: 'expected 1 got 2',
      stackFrames: [{ objectName: 'APP', line: 42 }],
    },
  ];
  const suiteUri = makeUri('/ws/ut_app.pks');
  const suiteItem = makeTestItem('suite:app');
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(suiteItem, makeMeta({ kind: 'suite', packageName: 'app', uri: suiteUri }));
  metaMap.set(item, makeMeta({ packageName: 'app', procName: 't_broken' }));

  const run = makeRun();
  const state = makeState(metaMap, [suiteItem]);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.get('t1')?.status, 'failed');
  assert.strictEqual(run.failedList.length, 1);
  const msg = run.failedList[0].m;
  assert.ok(msg.location, 'TestMessage deveria ter location');
  assert.strictEqual(msg.location.uri.fsPath, '/ws/ut_app.pks');
});

test('applyResultsFromCases: aplica o resultado a todas as cópias do modo tag', () => {
  const cases: TestCaseResult[] = [{ classname: 'pkg', name: 't_one', status: 'passed' }];
  const fast = makeTestItem('t1#fast');
  const smoke = makeTestItem('t1#smoke');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  for (const item of [fast, smoke]) {
    metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 't_one', description: 't_one' }));
  }
  const run = makeRun();
  const state = makeState(metaMap);
  const resultMap = applyResultsFromCases(cases, [fast, smoke], run, state);
  assert.strictEqual(resultMap.get('t1#fast')?.status, 'passed');
  assert.strictEqual(resultMap.get('t1#smoke')?.status, 'passed');
  assert.strictEqual(run.passedList.length, 2);
  assert.strictEqual(run.skippedList.length, 0);
});

test('applyResultsFromCases: owner do classname desambigua schema mode', () => {
  const app = makeTestItem('test:APP:ut_app.t_one');
  const other = makeTestItem('test:OTHER:ut_app.t_one');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(
    app,
    makeMeta({ packageName: 'UT_APP', procName: 't_one', description: 't_one', schema: 'APP' }),
  );
  metaMap.set(
    other,
    makeMeta({ packageName: 'UT_APP', procName: 't_one', description: 't_one', schema: 'OTHER' }),
  );
  const run = makeRun();
  const state = makeState(metaMap);
  const resultMap = applyResultsFromCases(
    [{ classname: 'OTHER.UT_APP', name: 't_one', status: 'passed' }],
    [app, other],
    run,
    state,
  );
  assert.strictEqual(resultMap.get('test:OTHER:ut_app.t_one')?.status, 'passed');
  assert.strictEqual(resultMap.get('test:APP:ut_app.t_one'), undefined);
  assert.deepStrictEqual(
    run.passedList.map((p) => p.t.id),
    ['test:OTHER:ut_app.t_one'],
  );
});

test('applyResultsFromCases: caso duplicado não aplica duas vezes no mesmo item', () => {
  const cases: TestCaseResult[] = [
    { classname: 'pkg', name: 't_one', status: 'passed' },
    { classname: 'pkg', name: 't_one', status: 'passed' },
  ];
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 't_one', description: 't_one' }));
  const run = makeRun();
  const state = makeState(metaMap);
  applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(run.passedList.length, 1, 'não pode chamar run.passed duas vezes');
});

test('applyResultsFromCases: unmatched gera aviso e skipped', () => {
  const cases: TestCaseResult[] = [];
  const item = makeTestItem('t_sem_match');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 'sem_match' }));

  const run = makeRun();
  const state = makeState(metaMap);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.size, 0);
  assert.strictEqual(run.skippedList.length, 1);
  assert.strictEqual(run.skippedList[0].id, 't_sem_match');
  const warnings = run.output.filter((s: string) => s.includes('Nenhum resultado JUnit'));
  assert.strictEqual(warnings.length, 1);
});

// ── applyCoverageFromXml ─────────────────────────────────────────────

const COV_XML = `<?xml version="1.0"?>
<coverage>
  <packages>
    <package name="pkg">
      <classes>
        <class name="app" filename="packages/app.sql">
          <lines>
            <line number="1" hits="1"/>
            <line number="2" hits="0"/>
          </lines>
        </class>
      </classes>
    </package>
  </packages>
</coverage>`;

test('applyCoverageFromXml: sem arquivo local usa a fonte virtual e não emite aviso', async () => {
  const run = makeRun();
  const state = makeState(new Map());
  let cleared = 0;
  state.clearCoverage = () => {
    cleared++;
  };
  const setCoverageCalls: [string, unknown][] = [];
  state.setCoverage = (k: string, v: unknown) => setCoverageCalls.push([k, v]);

  await applyCoverageFromXml(COV_XML, 'install', run, state, []);
  assert.strictEqual(cleared, 1);
  assert.strictEqual(run.coverageList.length, 1);
  assert.ok(setCoverageCalls[0][0].startsWith('utplsql-source:'));
  const warnings = run.output.filter((s: string) => s.includes('nenhum arquivo mapeado'));
  assert.strictEqual(warnings.length, 0);
});

test('resolveStackFrameToUri: undefined sem cachedItems e sem workspace folders', () => {
  vscode.workspace.__setWorkspaceFolders(undefined);
  const state = makeState(new Map(), []);
  const loc = resolveStackFrameToUri([{ objectName: 'APP', line: 42 }], state);
  assert.strictEqual(loc, undefined);
});

test('resolveStackFrameToUri: sem workspace folders e com schema usa o fonte virtual', () => {
  vscode.workspace.__setWorkspaceFolders(undefined);
  const state = makeState(new Map(), []);
  const loc = resolveStackFrameToUri([{ objectName: 'APP.ORDERS.PROC', line: 7 }], state);
  assert.ok(loc);
  assert.match(String(loc?.uri), /utplsql-source:\/APP\/ORDERS\.pkb/);
});

test('applyResultsFromCases: error com stackFrames ganha location', () => {
  const cases: TestCaseResult[] = [
    {
      classname: 'shm.app',
      name: 't_boom',
      status: 'error',
      message: 'ORA-00001',
      stackFrames: [{ objectName: 'APP', line: 10 }],
    },
  ];
  const suiteUri = makeUri('/ws/ut_app.pks');
  const suiteItem = makeTestItem('suite:app');
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(suiteItem, makeMeta({ kind: 'suite', packageName: 'app', uri: suiteUri }));
  metaMap.set(item, makeMeta({ packageName: 'app', procName: 't_boom' }));

  const run = makeRun();
  const state = makeState(metaMap, [suiteItem]);

  const resultMap = applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(resultMap.get('t1')?.status, 'error');
  assert.strictEqual(run.erroredList.length, 1);
  const msg = run.erroredList[0].m;
  assert.ok(msg.location, 'TestMessage deveria ter location');
  assert.strictEqual(msg.location.range.start.line, 9);
});

test('applyCoverageFromXml: mapeia arquivo quando folders resolve', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const path = await import('node:path');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cov-map-'));
  const installDir = path.join(tmpDir, 'install', 'packages');
  fs.mkdirSync(installDir, { recursive: true });
  fs.writeFileSync(path.join(installDir, 'app.sql'), 'create package app;');

  try {
    const run = makeRun();
    const state = makeState(new Map());
    const setCoverageCalls: [string, unknown][] = [];
    state.setCoverage = (k: string, v: unknown) => setCoverageCalls.push([k, v]);

    const folders = [makeFolder(tmpDir, 'tmp')];
    await applyCoverageFromXml(COV_XML, 'install', run, state, folders);

    assert.strictEqual(run.coverageList.length, 1);
    assert.strictEqual(setCoverageCalls.length, 1);
    const warnings = run.output.filter((s: string) => s.includes('nenhum arquivo mapeado'));
    assert.strictEqual(warnings.length, 0);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('applyCoverageFromXml: emite DeclarationCoverage derivado do fonte', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const path = await import('node:path');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cov-decl-'));
  const installDir = path.join(tmpDir, 'install', 'packages');
  fs.mkdirSync(installDir, { recursive: true });
  fs.writeFileSync(
    path.join(installDir, 'app.sql'),
    `PACKAGE BODY app IS
  PROCEDURE calc IS
  BEGIN
    NULL;
  END;
  FUNCTION get_total RETURN NUMBER IS
  BEGIN
    RETURN 1;
  END;
END;`,
  );
  const xml = `<?xml version="1.0"?>
<coverage>
  <packages>
    <package name="pkg">
      <classes>
        <class name="app" filename="packages/app.sql">
          <lines>
            <line number="3" hits="1"/>
            <line number="8" hits="0"/>
          </lines>
        </class>
      </classes>
    </package>
  </packages>
</coverage>`;

  try {
    const run = makeRun();
    const state = makeState(new Map());
    const setCoverageCalls: Array<[string, vscodeApi.FileCoverageDetail[]]> = [];
    state.setCoverage = (k, v) => setCoverageCalls.push([k, v]);

    const folders = [makeFolder(tmpDir, 'tmp')];
    await applyCoverageFromXml(xml, 'install', run, state, folders);

    assert.strictEqual(run.coverageList.length, 1);
    const details = setCoverageCalls[0][1];
    const declarations = details.filter(
      (d): d is vscode.DeclarationCoverage => d instanceof vscode.DeclarationCoverage,
    );
    assert.strictEqual(declarations.length, 2);
    // calc (linha 2) tem hits na linha 3; get_total não → só calc executada
    const execNames = declarations.map((d) => [d.name, d.executed]);
    assert.deepStrictEqual(execNames, [
      ['calc', true],
      ['get_total', false],
    ]);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('applyCoverageFromXml: mescla classes que resolvem para a mesma URI', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cov-merge-'));
  try {
    fs.mkdirSync(path.join(dir, 'packages'), { recursive: true });
    const uri = path.join(dir, 'packages', 'app.sql');
    fs.writeFileSync(uri, 'CREATE OR REPLACE PACKAGE app AS END;');

    const xml = `<?xml version="1.0"?>
<coverage><packages><package name="pkg"><classes>
  <class filename="packages/app.sql"><lines>
    <line number="1" hits="1"/><line number="2" hits="0"/>
  </lines></class>
  <class filename="packages/app.sql"><lines>
    <line number="2" hits="3"/><line number="3" hits="1"/>
  </lines></class>
</classes></package></packages></coverage>`;

    const run = makeRun();
    const state = new TestStateManager();
    await applyCoverageFromXml(xml, 'install', run, state, [makeFolder(dir, 'ws')]);

    assert.strictEqual(run.coverageList.length, 1, 'mesma URI deve gerar uma FileCoverage');
    const details = state.getCoverage(vscode.Uri.file(uri).toString());
    assert.strictEqual(details.length, 3, 'linhas 1, 2 e 3 devem ser mescladas');
    assert.strictEqual(run.coverageList[0].statementCoverage.total, 3);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('applyCoverageFromXml: filename sem objeto é ignorado sem mapear', async () => {
  const xml = `<coverage><packages><package name="p"><classes>
    <class filename="packages/.sql"><lines><line number="1" hits="1"/></lines></class>
  </classes></package></packages></coverage>`;
  const run = makeRun();
  const state = new TestStateManager();
  await applyCoverageFromXml(xml, 'install', run, state, []);
  assert.strictEqual(run.coverageList.length, 0);
  assert.ok(run.output.some((s: string) => s.includes('nenhum arquivo mapeado')));
});

test('applyCoverageFromXml: classe sem linhas emite aviso de nao mapeado', async () => {
  const xml = `<?xml version="1.0"?>
<coverage>
  <packages>
    <package name="pkg">
      <classes>
        <class name="app" filename="packages/app.sql">
        </class>
      </classes>
    </package>
  </packages>
</coverage>`;
  const run = makeRun();
  const state = makeState(new Map());
  await applyCoverageFromXml(xml, 'install', run, state, []);
  const warnings = run.output.filter((s: string) => s.includes('nenhum arquivo mapeado'));
  assert.strictEqual(warnings.length, 1);
});

test('resolveStackFrameToUri: itens de teste são ignorados (continue)', () => {
  vscode.workspace.__setWorkspaceFolders(undefined);
  const suiteItem = makeTestItem('suite:app');
  const testItem = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(testItem, makeMeta({ packageName: 'app', procName: 't1' }));
  metaMap.set(suiteItem, makeMeta({ kind: 'suite', packageName: 'app' }));
  const state = makeState(metaMap, [testItem]);
  const loc = resolveStackFrameToUri([{ objectName: 'APP', line: 42 }], state);
  assert.strictEqual(loc, undefined);
});

test('resolveStackFrameToUri: com workspace folders retorna Location', () => {
  const folders = [makeFolder('/ws', 'ws')];
  vscode.workspace.__setWorkspaceFolders(folders);
  try {
    const state = makeState(new Map(), []);
    const loc = resolveStackFrameToUri([{ objectName: 'APP', line: 10 }], state);
    assert.ok(loc, 'deveria resolver via workspace folder');
    assert.strictEqual(loc.uri.fsPath, '/ws/app.pks');
  } finally {
    vscode.workspace.__setWorkspaceFolders(undefined);
  }
});

test('applyResultsFromCases: failed sem message usa "Falhou"', () => {
  const cases: TestCaseResult[] = [
    { classname: 'pkg', name: 't1', status: 'failed', durationMs: 5 },
  ];
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 't1' }));
  const run = makeRun();
  const state = makeState(metaMap);
  applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(run.failedList.length, 1);
  assert.strictEqual(run.failedList[0].m.message, 'Falhou');
});

test('applyResultsFromCases: failed com stackFrames ganha location', () => {
  const cases: TestCaseResult[] = [
    {
      classname: 'pkg',
      name: 't1',
      status: 'failed',
      message: 'x',
      stackFrames: [{ objectName: 'APP', line: 9 }],
    },
  ];
  const suiteUri = makeUri('/ws/ut_app.pks');
  const suiteItem = makeTestItem('suite:app');
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(suiteItem, makeMeta({ kind: 'suite', packageName: 'app', uri: suiteUri }));
  metaMap.set(item, makeMeta({ packageName: 'app', procName: 't1' }));
  const run = makeRun();
  const state = makeState(metaMap, [suiteItem]);
  applyResultsFromCases(cases, [item], run, state);
  const msg = run.failedList[0].m;
  assert.ok(msg.location, 'failed com stack deveria ter location');
});

test('resolveStackFrameToUri: item não correspondente cai para workspace folders', () => {
  const folders = [makeFolder('/ws', 'ws')];
  vscode.workspace.__setWorkspaceFolders(folders);
  try {
    const suiteItem = makeTestItem('suite:other');
    const metaMap = new Map<vscode.TestItem, ItemMeta>();
    metaMap.set(suiteItem, makeMeta({ kind: 'suite', packageName: 'other' }));
    const state = makeState(metaMap, [suiteItem]);
    const loc = resolveStackFrameToUri([{ objectName: 'APP', line: 3 }], state);
    assert.ok(loc, 'deveria resolver via workspace folders');
  } finally {
    vscode.workspace.__setWorkspaceFolders(undefined);
  }
});

test('applyResultsFromCases: error sem message usa "Erro"', () => {
  const cases: TestCaseResult[] = [
    { classname: 'pkg', name: 't1', status: 'error', durationMs: 5 },
  ];
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 't1' }));
  const run = makeRun();
  const state = makeState(metaMap);
  applyResultsFromCases(cases, [item], run, state);
  assert.strictEqual(run.erroredList.length, 1);
  assert.strictEqual(run.erroredList[0].m.message, 'Erro');
});

// ── Diff inline (PRD-52) ─────────────────────────────────────────────────────

test('applyResultsFromCases: failed com Expected/Actual preenche the diff', () => {
  const cases: TestCaseResult[] = [
    {
      classname: 'pkg',
      name: 't1',
      status: 'failed',
      message: 'Actual: 1 (number) was expected to equal: 2 (number)',
    },
  ];
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 't1' }));
  const run = makeRun();
  const state = makeState(metaMap);
  applyResultsFromCases(cases, [item], run, state);
  const msg = run.failedList[0].m;
  assert.strictEqual(msg.expectedOutput, '2 (number)');
  assert.strictEqual(msg.actualOutput, '1 (number)');
  assert.match(String(msg.message), /was expected to equal/);
});

test('applyResultsFromCases: failed sem marcadores não define o diff', () => {
  const cases: TestCaseResult[] = [
    { classname: 'pkg', name: 't1', status: 'failed', message: 'falhou sem detalhes' },
  ];
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 't1' }));
  const run = makeRun();
  const state = makeState(metaMap);
  applyResultsFromCases(cases, [item], run, state);
  const msg = run.failedList[0].m;
  assert.strictEqual(msg.expectedOutput, undefined);
  assert.strictEqual(msg.actualOutput, undefined);
});

test('applyResultsFromCases: error não recebe diff', () => {
  const cases: TestCaseResult[] = [
    {
      classname: 'pkg',
      name: 't1',
      status: 'error',
      message: 'Expected: 2\nActual: 1',
    },
  ];
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 't1' }));
  const run = makeRun();
  const state = makeState(metaMap);
  applyResultsFromCases(cases, [item], run, state);
  const msg = run.erroredList[0].m;
  assert.strictEqual(msg.expectedOutput, undefined);
  assert.strictEqual(msg.actualOutput, undefined);
});

// ── Duração no label + resultado no mapa (PRD-56) ──────────────────────

function durationCase(): TestCaseResult[] {
  return [{ classname: 'app', name: 'add', status: 'passed', durationMs: 1200 } as TestCaseResult];
}

test('applyResultsFromCases: showTestDuration sufixa o label e guarda duração/ts', () => {
  const item = makeTestItem('t1', 'app.add');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'app', procName: 'add' }));
  const run = makeRun();
  const state = makeState(metaMap);

  vscode.__setConfigValue('showTestDuration', true);
  const map = applyResultsFromCases(durationCase(), [item], run, state);

  assert.strictEqual(item.label, 'app.add (1,2 s)');
  assert.strictEqual(map.get('t1')?.durationMs, 1200);
  assert.strictEqual(typeof map.get('t1')?.ts, 'number');

  // reaplicar substitui o sufixo (não acumula)
  applyResultsFromCases(durationCase(), [item], run, state);
  assert.strictEqual(item.label, 'app.add (1,2 s)');

  // desligar limpa o sufixo anterior
  vscode.__setConfigValue('showTestDuration', false);
  applyResultsFromCases(durationCase(), [item], run, state);
  assert.strictEqual(item.label, 'app.add');
  vscode.__resetConfigValues();
});

test('applyResultsFromCases: label não-string é preservado (TreeItemLabel)', () => {
  // Cenário negativo: o produto preserva um `label` não-string (TreeItemLabel).
  const item = {
    id: 't1',
    label: { label: 'app.add' },
    children: [],
  } as unknown as vscode.TestItem;
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'app', procName: 'add' }));
  const run = makeRun();
  const state = makeState(metaMap);

  vscode.__setConfigValue('showTestDuration', true);
  applyResultsFromCases(durationCase(), [item], run, state);

  assert.deepStrictEqual(item.label, { label: 'app.add' });
  vscode.__resetConfigValues();
});

test('resolveStackFrameToUri: usa o .pks existente no workspace antes do fallback', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const path = await import('node:path');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'frame-existing-'));
  try {
    const file = path.join(dir, 'app.pks');
    fs.writeFileSync(file, '');
    vscode.workspace.__setWorkspaceFolders([makeFolder(dir, 'ws')]);
    const loc = resolveStackFrameToUri([{ objectName: 'APP', line: 5 }], makeState(new Map(), []));
    assert.ok(loc);
    assert.strictEqual(loc.uri.fsPath.replace(/\\/g, '/'), file.replace(/\\/g, '/'));
    assert.strictEqual(loc.range.start.line, 4);
  } finally {
    vscode.workspace.__setWorkspaceFolders(undefined);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('applyResultsFromCases: leaf sem meta é ignorado (continue)', () => {
  const item = makeTestItem('t_no_meta');
  const run = makeRun();
  const state = makeState(new Map());
  applyResultsFromCases([], [item], run, state);
  assert.strictEqual(run.skippedList.length, 1);
});

test('applyResultsFromCases: caso sem item correspondente é ignorado', () => {
  const item = makeTestItem('t1');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(item, makeMeta({ packageName: 'pkg', procName: 't1' }));
  const run = makeRun();
  const state = makeState(metaMap);
  const resultMap = applyResultsFromCases(
    [{ classname: 'pkg', name: 'outro', status: 'passed' }],
    [item],
    run,
    state,
  );
  assert.strictEqual(resultMap.size, 0);
  assert.strictEqual(run.skippedList.length, 1);
});

test('applyResultsFromCases: leaf de suite sem resultado usa aviso sem pacote', () => {
  const suiteItem = makeTestItem('suite:app');
  const metaMap = new Map<vscode.TestItem, ItemMeta>();
  metaMap.set(suiteItem, makeMeta({ kind: 'suite', packageName: 'app' }));
  const run = makeRun();
  const state = makeState(metaMap, [suiteItem]);
  applyResultsFromCases([], [suiteItem], run, state);
  assert.strictEqual(run.skippedList.length, 1);
  assert.strictEqual(run.output.length, 1);
});

test('applyCoverageFromXml: filename sem extensão usa .sql na fonte virtual', async () => {
  const xml = `<?xml version="1.0"?>
<coverage><packages><package name="pkg"><classes>
  <class name="app" filename="app"><lines><line number="1" hits="1"/></lines></class>
</classes></package></packages></coverage>`;
  const run = makeRun();
  const state = makeState(new Map());
  const keys: string[] = [];
  state.setCoverage = (k: string) => keys.push(k);
  await applyCoverageFromXml(xml, 'install', run, state, []);
  assert.strictEqual(run.coverageList.length, 1);
  assert.match(keys[0], /APP\.sql$/);
});

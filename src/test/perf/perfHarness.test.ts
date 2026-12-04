/// <reference types="mocha" />
import * as assert from 'node:assert';
import * as vscode from 'vscode';
import { discoverDbSuites } from '../../discovery';
import { closeOraclePool, executeRunOracle, parseConnString } from '../../oracleRunner';
import { createPerfProbe } from '../../perf';
import { TestStateManager } from '../../state';
import { buildSchemaTree } from '../../testTree';
import { appendPerfSample, perfReportPath } from './support/timing';

// Harness de escala da PRD-106, estendido pela PRD-149 RF1: mede as fases reais
// do `executeRunOracle` (run, poll, parseXml) com fixture de banco e cobertura.
// A fixture é gerada por `npm run perf:generate` (ou pelo workflow) e o teste só
// roda quando UTPLSQL_PERF_PACKAGES está setado.
const packages = Number(process.env.UTPLSQL_PERF_PACKAGES ?? 0);
const testsPerPackage = Number(process.env.UTPLSQL_PERF_TESTS ?? 15);
const describePerf = packages > 0 && process.env.UTPLSQL_CONN ? describe : describe.skip;

/** Stub mínimo do `TestRun` para o runner real (o harness não publica UI). */
function makeTestRun(token: vscode.CancellationToken): vscode.TestRun {
  return {
    token,
    get isCancellationRequested() {
      return token.isCancellationRequested;
    },
    start: () => {},
    end: () => {},
    enqueued: () => {},
    started: () => {},
    passed: () => {},
    failed: () => {},
    errored: () => {},
    skipped: () => {},
    appendOutput: () => {},
    addCoverage: () => {},
    addError: () => {},
    addMessage: () => {},
    addWorkspaceFolder: () => {},
    removeWorkspaceFolder: () => {},
  } as unknown as vscode.TestRun;
}

describePerf('PRD-149 RF1: harness de performance real', () => {
  it('mede discovery, buildTree, run, poll e parseXml no executeRunOracle', async function () {
    this.timeout(600_000);
    const connStr = process.env.UTPLSQL_CONN as string;
    const user = parseConnString(connStr).user.toUpperCase();
    const folders = vscode.workspace.workspaceFolders;
    assert.ok(folders?.length, 'workspace folder obrigatório');

    const samples: string[] = [];
    const reportFile = perfReportPath(folders[0].uri.fsPath);
    const probe = createPerfProbe({
      enabled: true,
      sink: (sample) => {
        samples.push(sample.phase);
        appendPerfSample(sample, reportFile);
      },
    });

    const startedDiscovery = Date.now();
    const suites = await discoverDbSuites(connStr, user, folders);
    probe.record('discovery', Date.now() - startedDiscovery, { suites: suites.length, packages });
    assert.ok(
      suites.length >= packages,
      `discovery deveria achar >= ${packages} suites (achou ${suites.length}); a fixture foi gerada?`,
    );
    const fixture = suites.find((suite) => suite.packageName.toUpperCase().startsWith('UT_PERF_'));
    assert.ok(fixture, 'a fixture UT_PERF_* não foi descoberta; verifique as annotations');

    const controller = vscode.tests.createTestController('utplsql-perf', 'utPLSQL perf');
    const state = new TestStateManager();
    const cts = new vscode.CancellationTokenSource();
    try {
      const startedTree = Date.now();
      buildSchemaTree(controller, state, suites, 'db/{schema}/**', []);
      const totalTests = suites.reduce((total, suite) => total + suite.tests.length, 0);
      probe.record('buildTree', Date.now() - startedTree, {
        suites: suites.length,
        tests: totalTests,
      });

      // Executa a fixture pelo caminho real (pool, reporters, poll e parse).
      await executeRunOracle(
        {
          connection: connStr,
          pathArgs: [fixture.packageName],
          coverage: false,
          sourcePath: 'install',
          run: makeTestRun(cts.token),
          leafTests: [],
          state,
          folders,
          perf: probe,
        },
        cts.token,
      );

      // Cobertura real: o profiler/reporter também entra no custo do run.
      const coverageSuite = suites.find(
        (suite) => suite.packageName.toUpperCase() === 'TEST_CALCULAR_DESCONTO',
      );
      if (coverageSuite) {
        await executeRunOracle(
          {
            connection: connStr,
            pathArgs: [coverageSuite.packageName],
            coverage: { enabled: true, includeObjects: ['CALCULAR_DESCONTO'] },
            sourcePath: 'install',
            run: makeTestRun(cts.token),
            leafTests: [],
            state,
            folders,
          },
          cts.token,
        );
      }
    } finally {
      cts.dispose();
      controller.dispose();
      await closeOraclePool();
    }

    for (const phase of ['discovery', 'buildTree', 'run', 'poll', 'parseXml']) {
      assert.ok(samples.includes(phase), `fase ${phase} não medida`);
    }
    assert.ok(reportFile.endsWith('perf-report.jsonl'));
  });
});

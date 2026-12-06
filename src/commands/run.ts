import * as vscode from 'vscode';
import { findAnnotationAtLine } from '../annotation';
import { refreshCompilationDiagnostics } from '../compilationDiagnostics';
import { getExtensionLocale, readConfig, resolveConnection } from '../config';
import { effectiveCoverage } from '../coverageDecision';
import { formatUserError } from '../errors';
import { t } from '../i18n';
import { isPlsqlDocument } from '../languageIdentity';
import { logger } from '../logger';
import { filterSuitesByFolder, filterSuitesByUri, relatedSuiteMetas } from '../matching';
import { listReportersForConnection } from '../oracleRunner';
import { setupValidator } from '../quickfix';
import { createRunEventBus } from '../runEvents';
import { collectRunTargets, executeRun } from '../runner';
import { collectTags, filterItemsByTags, parseTagSelection } from '../tagFilter';
import { collectAllItems, collectItemsForPath, resolveSubtree } from '../testTree';
import type { ItemMeta } from '../types';
import type { CommandDeps } from './deps';

export interface RunCommands {
  runWithProgress(
    request: vscode.TestRunRequest,
    externalToken: vscode.CancellationToken | undefined,
    coverage: boolean,
  ): Promise<void>;
  /** Executa as suites de um arquivo (mesma semântica de "Run Test File"). */
  runUri(uri: vscode.Uri, coverage: boolean): Promise<void>;
  /** Há execução em andamento? (usada pelo auto-run/watch — PRD-50). */
  isRunning(): boolean;
  cancel(): void;
  /**
   * Registra o callback de fim de execução (auto-run `replace` — PRD-148 RF2).
   * O callback roda depois que a promise pendente é limpa.
   */
  setOnRunFinished(callback: (() => void) | undefined): void;
}

export function registerRunCommands(
  context: vscode.ExtensionContext,
  deps: CommandDeps,
): RunCommands {
  const { controller, state } = deps;
  const bus = deps.runEvents ?? createRunEventBus();
  const useBus = deps.runEvents !== undefined;
  let currentRunToken: vscode.CancellationTokenSource | undefined;
  // PRD-148 RF1: um run só começa depois que o anterior (cancelado) terminou
  // de desenrolar. A promise cobre run, export e auto-run, que compartilham
  // `UT_OUTPUT_BUFFER_TMP` e o estado de resultados.
  let currentRunPromise: Promise<void> | undefined;
  let onRunFinished: (() => void) | undefined;

  // PRD-128: efeitos colaterais da execução assinam o bus em vez de serem
  // chamados inline pelo orquestrador. O status bar continua via callback
  // (adapter) para preservar o progresso incremental.
  context.subscriptions.push({
    dispose: bus.on('run:complete', () => {
      const dm = deps.getDecorationManager();
      if (dm) dm.update(state.getLastResults(), (id) => state.getItem(id));
      void refreshCompilationDiagnostics(state).catch((e) => {
        logger.debug('compilationDiagnostics: falha no refresh pós-run', { error: String(e) });
      });
    }),
  });
  context.subscriptions.push({
    dispose: bus.on('coverage:generated', ({ generated }) => {
      if (generated) setupValidator.clearCoverageDiagnostic();
      else setupValidator.addCoverageDiagnostic();
    }),
  });
  if (useBus) {
    context.subscriptions.push({
      dispose: bus.on('suite:start', ({ index, total }) => {
        deps.getStatusBar()?.showRunning(index, total);
      }),
    });
    context.subscriptions.push({
      dispose: bus.on('run:complete', ({ passed, failed, skipped, errored, durationMs }) => {
        deps.getStatusBar()?.showResults(passed, failed, skipped, errored, durationMs);
      }),
    });
  }

  /**
   * Enfileira uma execução Oracle. Cancela a execução ativa, espera o unwind
   * dela e só então chama `fn`. Devolve `undefined` quando a execução foi
   * cancelada enquanto aguardava a anterior.
   */
  const startExecution = <T>(
    externalToken: vscode.CancellationToken | undefined,
    fn: (cts: vscode.CancellationTokenSource) => Promise<T>,
  ): Promise<T | undefined> => {
    const previous = currentRunPromise;
    currentRunToken?.cancel();

    const cts = new vscode.CancellationTokenSource();
    currentRunToken = cts;
    const externalSub = externalToken?.onCancellationRequested(() => {
      try {
        cts.cancel();
      } catch {
        /* */
      }
    });

    const execution = (async (): Promise<T | undefined> => {
      try {
        if (previous) await previous;
        // Cancelado enquanto esperava o run anterior: não inicia o próximo.
        if (cts.token.isCancellationRequested) return undefined;
        return await fn(cts);
      } finally {
        externalSub?.dispose();
        if (currentRunToken === cts) currentRunToken = undefined;
        cts.dispose();
      }
    })();

    // `isRunning()` olha a promise, não o token: entre o cancelamento e o
    // unwind a execução ainda está pendente (PRD-148 RF1).
    const tracked = execution.then(
      () => undefined,
      () => undefined,
    );
    currentRunPromise = tracked;
    return execution.finally(() => {
      if (currentRunPromise === tracked) currentRunPromise = undefined;
      // PRD-148 RF2: só depois de limpar a promise o auto-run pode reagendar.
      onRunFinished?.();
    });
  };

  const runWithProgress = async (
    request: vscode.TestRunRequest,
    externalToken: vscode.CancellationToken | undefined,
    coverage: boolean,
  ): Promise<void> => {
    await startExecution(externalToken, async (cts) => {
      await vscode.window.withProgress(
        {
          location: vscode.ProgressLocation.Notification,
          title: 'utPLSQL',
          cancellable: true,
        },
        async (progress, token) => {
          const progressSub = token.onCancellationRequested(() => {
            try {
              cts.cancel();
            } catch {
              /* */
            }
          });

          try {
            const items = request.include
              ? [...request.include]
              : (() => {
                  const a: vscode.TestItem[] = [];
                  controller.items.forEach((i) => {
                    a.push(i);
                  });
                  return a;
                })();
            // Resolve nós lazy antes de montar os alvos (PRD-75 RF4).
            for (const item of items) await resolveSubtree(controller, state, item);
            const total = collectRunTargets(items, state).suiteCount;

            let done = 0;
            const onSuiteStart = () => {
              done++;
              progress.report({ message: `${done}/${total}` });
              if (!useBus) deps.getStatusBar()?.showRunning(done, total);
            };

            const sb = useBus ? undefined : deps.getStatusBar();
            await executeRun(
              controller,
              request,
              cts.token,
              coverage,
              state,
              onSuiteStart,
              sb
                ? (passed, failed, skipped, errored, durationMs) =>
                    sb.showResults(passed, failed, skipped, errored, durationMs)
                : undefined,
              undefined,
              bus,
            );

            progress.report({ message: t(getExtensionLocale(), 'ext.run.parsingResults') });
          } finally {
            progressSub.dispose();
          }
        },
      );
    });
  };

  const runForUri = async (uri: vscode.Uri, coverage: boolean): Promise<void> => {
    const metas = (await collectItemsForPath(controller, state, uri.fsPath))
      .map((i) => state.getMeta(i))
      .filter(Boolean) as ItemMeta[];
    const include = filterSuitesByUri(metas, uri.fsPath)
      .map((m) => state.getSuiteItemFor(m.packageName, m.schema))
      .filter(Boolean) as vscode.TestItem[];
    if (!include.length) {
      vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.noSuiteInFile'));
      return;
    }
    await runWithProgress(
      new vscode.TestRunRequest(
        include,
        undefined,
        coverage ? state.coverageProfile : state.runProfile,
      ),
      undefined,
      coverage,
    );
  };

  /**
   * Run Related Tests (PRD-58): executa as suites relacionadas ao arquivo de
   * produção ativo, pela convenção `ut_<objeto>` (ver `relatedSuiteMetas`).
   */
  const runRelated = async (): Promise<void> => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.runRelated.noEditor'));
      return;
    }
    let items = await collectItemsForPath(controller, state, editor.document.fileName);
    let metas = items.map((i) => state.getMeta(i)).filter(Boolean) as ItemMeta[];
    let include = relatedSuiteMetas(metas, editor.document.fileName)
      .map((m) => state.getSuiteItemFor(m.packageName, m.schema))
      .filter(Boolean) as vscode.TestItem[];
    if (!include.length) {
      // Alguns layouts (suite só no banco, schema não reconhecido) ainda exigem
      // a árvore completa; só então pagamos o custo (PRD-131 RF9).
      items = await collectAllItems(controller, state);
      metas = items.map((i) => state.getMeta(i)).filter(Boolean) as ItemMeta[];
      include = relatedSuiteMetas(metas, editor.document.fileName)
        .map((m) => state.getSuiteItemFor(m.packageName, m.schema))
        .filter(Boolean) as vscode.TestItem[];
    }
    if (!include.length) {
      const file = editor.document.fileName.replace(/\\/g, '/').split('/').pop() ?? '';
      vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.runRelated.none', { file }));
      return;
    }
    const relatedCoverage = effectiveCoverage(undefined, state.coverageAlways);
    await runWithProgress(
      new vscode.TestRunRequest(
        include,
        undefined,
        relatedCoverage ? state.coverageProfile : state.runProfile,
      ),
      undefined,
      relatedCoverage,
    );
  };

  const runForFolder = async (uri: vscode.Uri, coverage: boolean): Promise<void> => {
    const metas = (await collectItemsForPath(controller, state, uri.fsPath))
      .map((i) => state.getMeta(i))
      .filter(Boolean) as ItemMeta[];
    const include = filterSuitesByFolder(metas, uri.fsPath)
      .map((m) => state.getSuiteItemFor(m.packageName, m.schema))
      .filter(Boolean) as vscode.TestItem[];
    if (!include.length) {
      vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.noSuiteInFolder'));
      return;
    }
    await runWithProgress(
      new vscode.TestRunRequest(
        include,
        undefined,
        coverage ? state.coverageProfile : state.runProfile,
      ),
      undefined,
      coverage,
    );
  };

  const runSingleTest = async (
    packageName: string,
    procName: string,
    coverage: boolean,
    uri?: vscode.Uri,
  ): Promise<void> => {
    const suiteItem = uri
      ? state.findSuiteItemForUri(uri, packageName)
      : state.getSuiteItemFor(packageName);
    if (!suiteItem) return;
    const testItems: vscode.TestItem[] = [];
    for (const [, c] of suiteItem.children) {
      testItems.push(c);
    }
    const testItem = testItems.find((c) => {
      const meta = state.getMeta(c);
      return meta?.kind === 'test' && meta.procName.toLowerCase() === procName.toLowerCase();
    });
    if (!testItem) return;
    await runWithProgress(
      new vscode.TestRunRequest(
        [testItem],
        undefined,
        coverage ? state.coverageProfile : state.runProfile,
      ),
      undefined,
      coverage,
    );
  };

  const findTestItem = (
    packageName: string,
    procName: string,
    uri?: vscode.Uri,
  ): vscode.TestItem | undefined => {
    const suiteItem = uri
      ? state.findSuiteItemForUri(uri, packageName)
      : state.getSuiteItemFor(packageName);
    if (!suiteItem) return undefined;
    let found: vscode.TestItem | undefined;
    suiteItem.children.forEach((c) => {
      const meta = state.getMeta(c);
      if (meta?.kind === 'test' && meta.procName.toLowerCase() === procName.toLowerCase()) {
        found = c;
      }
    });
    return found;
  };

  /** QuickPick de suítes descobertas (fallback quando não há cursor/alvo). */
  const pickSuiteItem = async (): Promise<vscode.TestItem[] | undefined> => {
    const suites = (await collectAllItems(controller, state)).filter(
      (i) => state.getMeta(i)?.kind === 'suite',
    );
    if (suites.length === 0) return undefined;
    const picked = await vscode.window.showQuickPick(
      suites.map((i) => ({
        label: (state.getMeta(i) as { packageName: string }).packageName,
        item: i,
      })),
    );
    return picked ? [picked.item] : undefined;
  };

  let exportChannel: vscode.OutputChannel | undefined;

  const deliverExport = async (
    reporter: string,
    text: string,
    dest: 'output' | 'file',
  ): Promise<void> => {
    if (dest === 'output') {
      exportChannel ??= vscode.window.createOutputChannel('utPLSQL reporter');
      exportChannel.clear();
      exportChannel.appendLine(`utPLSQL [${reporter}]`);
      exportChannel.append(text);
      exportChannel.show(true);
      return;
    }
    const xml = /junit|sonar|cobertura/.test(reporter);
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const folder = vscode.workspace.workspaceFolders?.[0];
    const fileName = `utplsql-${reporter}-${stamp}.${xml ? 'xml' : 'txt'}`;
    const target = await vscode.window.showSaveDialog({
      defaultUri: folder ? vscode.Uri.joinPath(folder.uri, fileName) : undefined,
      filters: xml ? { XML: ['xml'] } : { Text: ['txt'] },
    });
    if (!target) return;
    await vscode.workspace.fs.writeFile(target, Buffer.from(text, 'utf8'));
    vscode.window.showInformationMessage(
      t(getExtensionLocale(), 'ext.export.saved', { reporter, path: target.fsPath }),
    );
  };

  /**
   * `utPLSQL: Run with Reporter (Export)` (PRD-76): resolve alvo → reporter →
   * destino → roda só com o reporter escolhido e grava a saída. Não altera os
   * resultados no Test Explorer.
   */
  const runExport = async (item?: vscode.TestItem): Promise<void> => {
    let include: vscode.TestItem[] | undefined;
    if (item) {
      include = [item];
    } else {
      const editor = vscode.window.activeTextEditor;
      if (editor?.document.fileName.endsWith('.pks')) {
        const annotation = findAnnotationAtLine(
          editor.document.getText(),
          editor.selection.active.line,
        );
        if (annotation) {
          const target =
            annotation.type === 'test' && annotation.procName
              ? findTestItem(annotation.packageName, annotation.procName, editor.document.uri)
              : state.findSuiteItemForUri(editor.document.uri, annotation.packageName);
          if (target) include = [target];
        }
      }
      include ??= await pickSuiteItem();
    }
    if (!include?.length) {
      vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.export.noTargets'));
      return;
    }
    // Resolve nós lazy antes de rodar (PRD-75 RF4).
    for (const item of include) await resolveSubtree(controller, state, item);

    const connection = await resolveConnection();
    if (!connection) {
      vscode.window.showErrorMessage(t(getExtensionLocale(), 'ext.noConnection'));
      return;
    }
    const cfg = readConfig();
    const reporters = await listReportersForConnection(connection, cfg);
    const reporter = await vscode.window.showQuickPick(reporters, {
      placeHolder: t(getExtensionLocale(), 'ext.export.reporterPlaceholder'),
    });
    if (!reporter) return;

    const dest = await vscode.window.showQuickPick([
      { label: t(getExtensionLocale(), 'ext.export.toOutput'), value: 'output' as const },
      { label: t(getExtensionLocale(), 'ext.export.toFile'), value: 'file' as const },
    ]);
    if (!dest) return;

    try {
      await startExecution(undefined, async (cts) => {
        const request = new vscode.TestRunRequest(include, undefined, state.runProfile);
        const text = await executeRun(
          controller,
          request,
          cts.token,
          false,
          state,
          undefined,
          undefined,
          {
            name: reporter,
            charset: cfg.reporterClientCharacterSet || undefined,
            colorConsole: cfg.reporterColorConsole || undefined,
          },
          bus,
        );
        if (cts.token.isCancellationRequested || text === undefined) return;
        await deliverExport(reporter, text, dest.value);
      });
    } catch (e) {
      vscode.window.showErrorMessage(
        t(getExtensionLocale(), 'ext.export.failed', {
          error: formatUserError(e, getExtensionLocale()),
        }),
      );
    }
  };

  /**
   * `utPLSQL: Rodar testes por tag...` (PRD-51 RF3): QuickPick multi-seleção com
   * as tags descobertas (contagem), `!tag` exclui. Filtra a árvore e roda os
   * itens casados.
   */
  const runByTag = async (): Promise<void> => {
    const all = await collectAllItems(controller, state);
    const entries = all.map((item) => ({ item, tags: state.getMeta(item)?.tags }));
    const available = collectTags(entries.map((e) => ({ tags: e.tags })));
    if (available.length === 0) {
      vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.tag.none'));
      return;
    }
    const picked = await vscode.window.showQuickPick(
      available.map((tag) => {
        const count = entries.filter((e) =>
          (e.tags ?? []).some((x) => x.toLowerCase() === tag.toLowerCase()),
        ).length;
        return { label: `#${tag}`, description: `(${count})` };
      }),
      {
        canPickMany: true,
        placeHolder: t(getExtensionLocale(), 'ext.tag.placeholder'),
      },
    );
    if (!picked?.length) return;
    const { include, exclude } = parseTagSelection(picked.map((p) => p.label.replace(/^#/, '')));
    const includeItems = filterItemsByTags(entries, include, exclude);
    if (includeItems.length === 0) {
      vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.tag.noMatch'));
      return;
    }
    for (const item of includeItems) await resolveSubtree(controller, state, item);
    const coverage = effectiveCoverage(undefined, state.coverageAlways);
    await runWithProgress(
      new vscode.TestRunRequest(
        includeItems,
        undefined,
        coverage ? state.coverageProfile : state.runProfile,
      ),
      undefined,
      coverage,
    );
  };

  // PRD-54: `runAll`/`runFailed`/`rerunLast`/cursor sem coverage explícito seguem o
  // modo global `state.coverageAlways`; os comandos `*Coverage` forçam `true`.
  const effectiveRunAll = (): boolean => effectiveCoverage(undefined, state.coverageAlways);

  context.subscriptions.push(
    vscode.commands.registerCommand('utplsql.toggleCoverage', () => {
      state.setCoverageAlways(!state.coverageAlways);
      deps.getStatusBar()?.showCoverage(state.coverageAlways);
    }),
    vscode.commands.registerCommand('utplsql.runByTag', () => runByTag()),
    vscode.commands.registerCommand('utplsql.runWithReporter', (item?: vscode.TestItem) =>
      runExport(item),
    ),
    vscode.commands.registerCommand('utplsql.runAll', () =>
      runWithProgress(
        new vscode.TestRunRequest(
          undefined,
          undefined,
          effectiveRunAll() ? state.coverageProfile : state.runProfile,
        ),
        undefined,
        effectiveRunAll(),
      ),
    ),
    vscode.commands.registerCommand('utplsql.runFile', (uri: vscode.Uri) =>
      runForUri(uri, effectiveCoverage(undefined, state.coverageAlways)),
    ),
    vscode.commands.registerCommand('utplsql.runFileCoverage', (uri: vscode.Uri) =>
      runForUri(uri, effectiveCoverage(true, state.coverageAlways)),
    ),
    vscode.commands.registerCommand('utplsql.runFolder', (uri: vscode.Uri) =>
      runForFolder(uri, effectiveCoverage(undefined, state.coverageAlways)),
    ),
    vscode.commands.registerCommand('utplsql.runFolderCoverage', (uri: vscode.Uri) =>
      runForFolder(uri, effectiveCoverage(true, state.coverageAlways)),
    ),
    vscode.commands.registerCommand('utplsql.cancelRun', () => {
      currentRunToken?.cancel();
    }),
    vscode.commands.registerCommand(
      'utplsql.runLens',
      async (args: {
        type: 'suite' | 'test';
        packageName: string;
        procName?: string;
        uri: string;
        coverage?: boolean;
      }) => {
        const docUri = vscode.Uri.parse(args.uri);
        if (args.type === 'test' && args.procName) {
          const procName = args.procName;
          const suiteItem = state.findSuiteItemForUri(docUri, args.packageName);
          if (!suiteItem) return;
          const testItems: vscode.TestItem[] = [];
          for (const [, c] of suiteItem.children) {
            testItems.push(c);
          }
          const testItem = testItems.find((c) => {
            const meta = state.getMeta(c);
            return meta?.kind === 'test' && meta.procName.toLowerCase() === procName.toLowerCase();
          });
          if (!testItem) return;
          const lensCoverage = effectiveCoverage(args.coverage, state.coverageAlways);
          await runWithProgress(
            new vscode.TestRunRequest(
              [testItem],
              undefined,
              lensCoverage ? state.coverageProfile : state.runProfile,
            ),
            undefined,
            lensCoverage,
          );
        } else {
          await runForUri(docUri, effectiveCoverage(args.coverage, state.coverageAlways));
        }
      },
    ),
    vscode.commands.registerCommand('utplsql.rerunLast', async () => {
      const lr = state.getLastRun();
      if (!lr) {
        vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.noPreviousRun'));
        return;
      }
      switch (lr.type) {
        case 'all':
          await vscode.commands.executeCommand('utplsql.runAll');
          break;
        case 'file':
        case 'suite':
          if (lr.uri) await runForUri(lr.uri, effectiveCoverage(lr.coverage, state.coverageAlways));
          break;
        case 'test':
          if (lr.procName && lr.packageName) {
            await runSingleTest(
              lr.packageName,
              lr.procName,
              effectiveCoverage(lr.coverage, state.coverageAlways),
              lr.uri,
            );
          }
          break;
      }
    }),
    vscode.commands.registerCommand('utplsql.runAtCursor', async () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor || !isPlsqlDocument(editor.document, readConfig().discoveryLanguageIds)) {
        vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.runAtCursor.onlyPks'));
        return;
      }
      const annotation = findAnnotationAtLine(
        editor.document.getText(),
        editor.selection.active.line,
      );
      if (!annotation) {
        vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.runAtCursor.noAnnotation'));
        return;
      }
      const cursorCoverage = effectiveCoverage(undefined, state.coverageAlways);
      if (annotation.type === 'test' && annotation.procName) {
        await runSingleTest(
          annotation.packageName,
          annotation.procName,
          cursorCoverage,
          editor.document.uri,
        );
      } else {
        await runForUri(editor.document.uri, cursorCoverage);
      }
    }),
    vscode.commands.registerCommand('utplsql.runRelated', () => runRelated()),
    vscode.commands.registerCommand('utplsql.runFailed', async () => {
      let failed = state.getLastFailedItems();
      // PRD-148 RF4: no schema mode a árvore é lazy; se o snapshot tem falhas
      // mas os itens ainda não existem, materializa e tenta de novo.
      if (failed.length === 0 && state.hasFailedResults()) {
        await collectAllItems(controller, state);
        failed = state.restoreLastFailed();
      }
      if (failed.length === 0) {
        vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.runFailed.none'));
        return;
      }
      const failedCoverage = effectiveCoverage(undefined, state.coverageAlways);
      await runWithProgress(
        new vscode.TestRunRequest(
          failed,
          undefined,
          failedCoverage ? state.coverageProfile : state.runProfile,
        ),
        undefined,
        failedCoverage,
      );
    }),
    vscode.commands.registerCommand('utplsql.showTestExplorer', () => {
      vscode.commands.executeCommand('workbench.view.testing');
    }),
  );

  return {
    runWithProgress,
    runUri: (uri, coverage) => runForUri(uri, coverage),
    isRunning: () => currentRunPromise !== undefined,
    cancel: () => currentRunToken?.cancel(),
    setOnRunFinished: (callback) => {
      onRunFinished = callback;
    },
  };
}

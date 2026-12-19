import * as vscode from 'vscode';
import { findAnnotationAtLine } from '../annotation';
import type { CompileTarget } from '../compileForDebug.js';
import { getExtensionLocale, readConfig } from '../config';
import { resolveLastRunTarget, targetFromMeta } from '../debugTargets';
import { extractSchemaFromPath } from '../discovery';
import { formatUserError } from '../errors';
import { t } from '../i18n';
import { isPlsqlDocument } from '../languageIdentity';
import { collectAllItems } from '../testTree';
import type { CommandDeps } from './deps';

// RF5: debugger carregado sob demanda (bundle menor).
let debuggerModule: Promise<typeof import('../debugger')> | undefined;

function loadDebugger(): Promise<typeof import('../debugger')> {
  if (!debuggerModule) debuggerModule = import('../debugger.js');
  return debuggerModule;
}

async function loadCompileHelper(): Promise<typeof import('../compileForDebug')> {
  return import('../compileForDebug.js');
}

const OBJECT_EXTS = new Set(['.pks', '.pkb', '.fnc', '.prc', '.trg', '.sql']);

/** Deriva o schema (modo schema) ou `undefined` para usar o usuário da conexão. */
function ownerForUri(uri: vscode.Uri): string | undefined {
  const cfg = readConfig();
  if (cfg.organization !== 'schema') return undefined;
  const folder = vscode.workspace.getWorkspaceFolder(uri);
  if (!folder) return undefined;
  return extractSchemaFromPath(uri.fsPath, folder.uri.fsPath, cfg.organizationSchemaPattern);
}

/** Coleta alvos de compilação a partir de uma URI (Explorer) ou do editor ativo. */
async function collectCompileTargets(uri?: vscode.Uri): Promise<CompileTarget[]> {
  const { debuggableFromFile } = await loadCompileHelper();
  const targets: CompileTarget[] = [];

  const addFile = (fileUri: vscode.Uri) => {
    const dec = debuggableFromFile(fileUri.fsPath);
    if (dec) targets.push({ name: dec.name, kinds: dec.kinds, owner: ownerForUri(fileUri) });
  };

  if (uri) {
    let stat: vscode.FileStat;
    try {
      stat = await vscode.workspace.fs.stat(uri);
    } catch {
      // Alvo inacessível: o comando informa "nenhum alvo" adiante.
      return [];
    }
    if (stat.type === vscode.FileType.Directory) {
      let entries: [string, vscode.FileType][] = [];
      try {
        entries = await vscode.workspace.fs.readDirectory(uri);
      } catch {
        // Diretório ilegível: segue com a lista vazia e informa "nenhum alvo".
        entries = [];
      }
      for (const [name, type] of entries) {
        if (type !== vscode.FileType.File) continue;
        const dot = name.lastIndexOf('.');
        if (dot <= 0 || !OBJECT_EXTS.has(name.slice(dot).toLowerCase())) continue;
        addFile(vscode.Uri.joinPath(uri, name));
      }
      return targets;
    }
    addFile(uri);
    return targets;
  }

  const editor = vscode.window.activeTextEditor;
  if (editor) addFile(editor.document.uri);
  return targets;
}

export function registerDebug(_context: vscode.ExtensionContext, deps: CommandDeps): void {
  const { state } = deps;

  try {
    const descriptorFactory: vscode.DebugAdapterDescriptorFactory = {
      async createDebugAdapterDescriptor(session) {
        const { UtplsqlDebugAdapterDescriptorFactory } = await loadDebugger();
        return new UtplsqlDebugAdapterDescriptorFactory().createDebugAdapterDescriptor(session);
      },
    };
    const configurationProvider: vscode.DebugConfigurationProvider = {
      async resolveDebugConfiguration(folder, config) {
        const { UtplsqlDebugConfigurationProvider } = await loadDebugger();
        return new UtplsqlDebugConfigurationProvider().resolveDebugConfiguration(folder, config);
      },
    };
    _context.subscriptions.push(
      vscode.debug.registerDebugAdapterDescriptorFactory('utplsql', descriptorFactory),
      vscode.debug.registerDebugConfigurationProvider('utplsql', configurationProvider),
    );
  } catch {
    // Registro do debugger é opcional — falha aqui não pode derrubar a ativação.
  }

  _context.subscriptions.push(
    vscode.commands.registerCommand('utplsql.debugTest', async () => {
      if (!readConfig().debuggerEnabled) {
        vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.debug.disabled'));
        return;
      }
      try {
        const editor = vscode.window.activeTextEditor;
        const file = editor?.document.fileName ?? '';
        const base = file.split(/[\\/]/).pop() ?? '';
        const packageName = base.replace(/\.(pks|pkb|sql)$/i, '');
        if (!packageName) {
          vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.debug.openPks'));
          return;
        }
        const { startDebugSession } = await loadDebugger();
        await startDebugSession(packageName);
      } catch (e) {
        vscode.window.showErrorMessage(formatUserError(e, getExtensionLocale()));
      }
    }),
  );

  _context.subscriptions.push(
    vscode.commands.registerCommand('utplsql.compileForDebug', async (uri?: vscode.Uri) => {
      if (!readConfig().debuggerEnabled) {
        vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.debug.disabled'));
        return;
      }
      try {
        const targets = await collectCompileTargets(uri);
        if (targets.length === 0) {
          vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.compileForDebug.none'));
          return;
        }
        const { compileForDebug } = await loadCompileHelper();
        const result = await compileForDebug(targets);
        if (result.failed.length > 0) {
          const error = result.failed.map((f) => `${f.name}: ${f.error}`).join('; ');
          vscode.window.showErrorMessage(
            t(getExtensionLocale(), 'ext.compileForDebug.failed', { error }),
          );
          return;
        }
        vscode.window.showInformationMessage(
          t(getExtensionLocale(), 'ext.compileForDebug.ok', { name: result.ok.join(', ') }),
        );
      } catch (e) {
        // Nunca ficar mudo: qualquer erro inesperado vira mensagem.
        const error = formatUserError(e, getExtensionLocale());
        vscode.window.showErrorMessage(
          t(getExtensionLocale(), 'ext.compileForDebug.failed', { error }),
        );
      }
    }),
  );

  const startForTarget = async (packageName: string, procName?: string): Promise<void> => {
    const { startDebugSession } = await loadDebugger();
    await startDebugSession(packageName, procName);
  };

  const debugAtCursor = async (): Promise<void> => {
    const cfg = readConfig();
    if (!cfg.debuggerEnabled) {
      vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.debug.disabled'));
      return;
    }
    const editor = vscode.window.activeTextEditor;
    if (!editor || !isPlsqlDocument(editor.document, cfg.discoveryLanguageIds)) {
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
    try {
      await startForTarget(
        annotation.packageName,
        annotation.type === 'test' ? annotation.procName : undefined,
      );
    } catch (e) {
      vscode.window.showErrorMessage(formatUserError(e, getExtensionLocale()));
    }
  };

  const debugFailed = async (): Promise<void> => {
    if (!readConfig().debuggerEnabled) {
      vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.debug.disabled'));
      return;
    }
    let failed = state.getLastFailedItems().filter((i) => targetFromMeta(state.getMeta(i)));
    if (failed.length === 0 && state.hasFailedResults()) {
      // PRD-148 RF4: materializa a árvore lazy do schema mode sob demanda.
      await collectAllItems(deps.controller, state);
      failed = state.restoreLastFailed().filter((i) => targetFromMeta(state.getMeta(i)));
    }
    if (failed.length === 0) {
      vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.runFailed.none'));
      return;
    }
    let target = failed[0];
    if (!target) return;
    if (failed.length > 1) {
      const items: { label: string; item: vscode.TestItem }[] = failed.map((i) => {
        const meta = state.getMeta(i);
        return { label: meta?.kind === 'test' ? meta.procName : i.id, item: i };
      });
      const picked = await vscode.window.showQuickPick(items, {
        placeHolder: t(getExtensionLocale(), 'ext.debug.pickTest'),
      });
      if (!picked) return;
      target = picked.item;
    }
    const meta = targetFromMeta(state.getMeta(target));
    if (!meta) return;
    try {
      await startForTarget(meta.packageName, meta.procName);
    } catch (e) {
      vscode.window.showErrorMessage(formatUserError(e, getExtensionLocale()));
    }
  };

  const debugLast = async (): Promise<void> => {
    if (!readConfig().debuggerEnabled) {
      vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.debug.disabled'));
      return;
    }
    const lastRun = state.getLastRun();
    if (!lastRun) {
      vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.noPreviousRun'));
      return;
    }
    const target = resolveLastRunTarget(lastRun);
    if (!target) {
      // `all` (ou alvo incompleto): cai no mesmo caminho do debugFailed.
      await debugFailed();
      return;
    }
    try {
      await startForTarget(target.packageName, target.procName);
    } catch (e) {
      vscode.window.showErrorMessage(formatUserError(e, getExtensionLocale()));
    }
  };

  _context.subscriptions.push(
    vscode.commands.registerCommand('utplsql.debugAtCursor', debugAtCursor),
    vscode.commands.registerCommand('utplsql.debugFailed', debugFailed),
    vscode.commands.registerCommand('utplsql.debugLast', debugLast),
  );
}

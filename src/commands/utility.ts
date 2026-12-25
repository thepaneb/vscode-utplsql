import * as vscode from 'vscode';
import { getExtensionLocale, readConfig, resolveConnectionNoPrompt } from '../config';
import { formatUserError } from '../errors';
import { t } from '../i18n';
import { logger } from '../logger';
import { beginOracleActivity } from '../oracleRunner';
import { setupValidator } from '../quickfix';
import type { CommandDeps } from './deps';

export function registerUtilityCommands(context: vscode.ExtensionContext, deps: CommandDeps): void {
  context.subscriptions.push(
    vscode.commands.registerCommand('utplsql.refresh', () => deps.refresh()),
    vscode.commands.registerCommand('utplsql.copyGrantsToClipboard', async () => {
      const grants = [
        'GRANT EXECUTE ON SYS.DBMS_PROFILER TO <your_schema>;',
        'GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <your_schema>;',
      ].join('\n');
      await vscode.env.clipboard.writeText(grants);
      vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.grants.copied'));
    }),
    vscode.commands.registerCommand('utplsql.validateSetup', async () => {
      const activity = beginOracleActivity();
      let diags: Awaited<ReturnType<typeof setupValidator.validateOnActivation>>;
      try {
        const [activationDiags, installDiags] = await Promise.all([
          setupValidator.validateOnActivation(),
          setupValidator.validateUtplsqlInstall(),
        ]);
        diags = [...activationDiags, ...installDiags];
      } finally {
        await activity.end();
      }
      setupValidator.applyDiagnostics(diags);
      vscode.window.showInformationMessage(
        diags.length === 0
          ? t(getExtensionLocale(), 'ext.validate.ok')
          : t(getExtensionLocale(), 'ext.validate.problems', { count: diags.length }),
      );
    }),
    vscode.commands.registerCommand('utplsql.recompileUt3', () => setupValidator.recompileUt3()),
    vscode.commands.registerCommand('utplsql.rebuildAnnotations', async () => {
      const conn = resolveConnectionNoPrompt();
      if (!conn) {
        vscode.window.showWarningMessage(t(getExtensionLocale(), 'ext.noConnection'));
        return;
      }
      let oracledb: typeof import('oracledb');
      try {
        const mod = await import('oracledb');
        oracledb =
          ((mod as Record<string, unknown>).default as typeof import('oracledb')) ??
          (mod as typeof import('oracledb'));
      } catch {
        // Driver ausente: reportado ao usuário; não há o que logar.
        vscode.window.showErrorMessage(t(getExtensionLocale(), 'common.oracledbMissing'));
        return;
      }
      const { rebuildAnnotationCache } = await import('../oracleRunner.js');
      try {
        await rebuildAnnotationCache(oracledb, conn, readConfig());
        await deps.refresh();
        vscode.window.showInformationMessage(t(getExtensionLocale(), 'ext.rebuildCache.ok'));
      } catch (e) {
        const msg = formatUserError(e, getExtensionLocale());
        logger.warn('utplsql.rebuildAnnotations falhou', { error: msg });
        vscode.window.showErrorMessage(msg);
      }
    }),
  );
}

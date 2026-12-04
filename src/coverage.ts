import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import * as vscode from 'vscode';
import { getExtensionLocale } from './config';
import { t } from './i18n';
import { logger } from './logger';
import { isInside, isReallyInside } from './pathContainment';

/** Extensões de código-fonte PL/SQL consideradas na resolução de cobertura. */
const SOURCE_EXTENSIONS = ['.sql', '.pks', '.pkb', '.prc', '.fnc', '.trg', '.tpb', '.bdy', '.typ'];

/** Variantes do caminho trocando a extensão (o relatório sempre traz `.sql`). */
function withSourceExtensions(filePath: string): string[] {
  const ext = path.extname(filePath);
  const base = ext ? filePath.slice(0, -ext.length) : filePath;
  const variants = [filePath];
  for (const e of SOURCE_EXTENSIONS) {
    if (e !== ext) variants.push(`${base}${e}`);
  }
  return variants;
}

/** Índice de arquivos por caminho absoluto normalizado (RF3 da PRD-149). */
export interface CoverageSourceIndex {
  files: Map<string, string>;
}

/** Chave estável para comparar caminhos no índice (case-insensitive no Windows). */
function indexPathKey(file: string): string {
  const resolved = path.resolve(file).replace(/\\/g, '/');
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved;
}

/**
 * Indexa uma vez os arquivos sob `<root>/<sourcePath>` (recursivo) e os
 * arquivos diretos de `<root>`. Substitui os `existsSync`/`statSync` por
 * candidatos em `resolveSourceUri`; symlinks são ignorados (contenção).
 */
export async function buildCoverageSourceIndex(
  root: string,
  sourcePath: string,
): Promise<CoverageSourceIndex> {
  const files = new Map<string, string>();
  const add = (file: string): void => {
    const key = indexPathKey(file);
    if (!files.has(key)) files.set(key, file);
  };
  const scan = async (dir: string): Promise<void> => {
    if (!isInside(dir, root)) return;
    let entries: fs.Dirent[];
    try {
      entries = await fs.promises.readdir(dir, { withFileTypes: true });
    } catch {
      // Diretório inacessível: segue sem indexar (fallback stat mantém o comportamento).
      return;
    }
    for (const entry of entries) {
      if (entry.isSymbolicLink()) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await scan(full);
      else if (entry.isFile()) add(full);
    }
  };

  const base = path.resolve(root);
  const sourceDir = path.resolve(root, sourcePath || '.');
  if (sourceDir !== base && isInside(sourceDir, base)) await scan(sourceDir);
  try {
    for (const entry of await fs.promises.readdir(base, { withFileTypes: true })) {
      if (entry.isFile() && !entry.isSymbolicLink()) add(path.join(base, entry.name));
    }
  } catch {
    /* raiz inacessível: índice vazio */
  }
  return { files };
}

/**
 * Resolve o filename do relatório para um Uri local existente.
 * Tenta, em ordem: folderRoot (se fornecido); workspaceRoot; sourcePath.
 * O caminho pode vir com `.sql` (mapa de `mapDbPathsToFiles`) mas o arquivo
 * real pode usar `.pks`/`.pkb`/`.prc`/`.fnc`/etc. — por isso testa variantes
 * de extensão. Nunca sai da raiz do workspace (mitiga path traversal via XML).
 * Com `index`, os candidatos são resolvidos por Map (sem `stat` no caminho comum).
 */
export function resolveSourceUri(
  file: string,
  workspaceRoot: string,
  sourcePath: string,
  folderRoot?: string,
  index?: CoverageSourceIndex,
): vscode.Uri | undefined {
  const isInside = (c: string, base: string): boolean => {
    const rc = path.resolve(c);
    const rb = path.resolve(base);
    const prefix = rb.endsWith(path.sep) ? rb : `${rb}${path.sep}`;
    return rc === rb || rc.startsWith(prefix);
  };

  const candidates: string[] = [];
  const push = (base: string) => {
    const paths = [
      file,
      path.join(base, file),
      path.join(base, sourcePath, file),
      path.join(base, sourcePath, path.basename(file)),
    ];
    for (const p of paths) {
      for (const variant of withSourceExtensions(p)) candidates.push(variant);
    }
  };
  if (folderRoot) push(folderRoot);
  push(workspaceRoot);

  const seen = new Set<string>();
  for (const c of candidates) {
    if (seen.has(c)) continue;
    seen.add(c);
    const insideRoot = folderRoot
      ? isInside(c, folderRoot) || isInside(c, workspaceRoot)
      : isInside(c, workspaceRoot);
    if (!insideRoot) continue;
    const indexed = index?.files.get(indexPathKey(c));
    if (indexed) return vscode.Uri.file(indexed);
    try {
      if (fs.existsSync(c) && fs.statSync(c).isFile()) {
        return vscode.Uri.file(c);
      }
    } catch {
      /* ignore */
    }
  }
  return undefined;
}

// ── Relatório HTML de cobertura (PRD-108) ────────────────────────────────

export type CoverageOutputKind = 'html' | 'xml' | 'console';

/**
 * Classifica o primeiro texto de um `output_id` do buffer do utPLSQL. O HTML
 * do `ut_coverage_html_reporter` começa com `<!DOCTYPE html>`; JUnit/Cobertura
 * começam com XML (`<?xml`/`<coverage`); o restante é documentação/console.
 */
export function classifyCoverageOutput(text: string): CoverageOutputKind {
  const head = text.trimStart().toLowerCase();
  if (head.startsWith('<!doctype html') || head.startsWith('<html')) return 'html';
  // Só tags reais de documento: uma linha de console começando com `<` não
  // pode selar o grupo inteiro como XML (BUG-25).
  if (
    head.startsWith('<?xml') ||
    head.startsWith('<testsuites') ||
    head.startsWith('<testsuite') ||
    head.startsWith('<coverage')
  ) {
    return 'xml';
  }
  return 'console';
}

/** Primeira tag do documento, ignorando declaração XML e comentários. */
export function xmlRootTag(text: string): string | undefined {
  // Parse manual (sem `replace` de comentários): o CodeQL trata remoção de
  // `<!--` por regex como sanitização incompleta, mas aqui só queremos a tag.
  let rest = text.trimStart();
  if (rest.startsWith('<?xml')) {
    const end = rest.indexOf('?>');
    if (end < 0) return undefined;
    rest = rest.slice(end + 2).trimStart();
  }
  while (rest.startsWith('<!--')) {
    const end = rest.indexOf('-->');
    if (end < 0) return undefined;
    rest = rest.slice(end + 3).trimStart();
  }
  // Cobertura emite `<!DOCTYPE coverage ...>` antes da tag raiz.
  while (rest.startsWith('<!')) {
    const end = rest.indexOf('>');
    if (end < 0) return undefined;
    rest = rest.slice(end + 1).trimStart();
  }
  const match = /^<\s*([A-Za-z_][\w:.-]*)/.exec(rest);
  return match?.[1]?.toLowerCase();
}

/** Caminho do HTML: `test-results/coverage.html` no root executado (ou temp). */
export function coverageHtmlReportPath(reportRoot?: string): string {
  if (!reportRoot) return path.join(os.tmpdir(), 'utplsql-coverage', 'coverage.html');
  return path.join(reportRoot, 'test-results', 'coverage.html');
}

/**
 * Valida que o diretório do HTML (`test-results/`) pertence à raiz. Um
 * `test-results` que é symlink para fora permitiria `mkdir`/`rm`/`write` fora
 * do workspace (SEC-04).
 */
function assertCoverageHtmlPathSafe(filePath: string, root?: string): void {
  if (!root) return;
  const dir = path.dirname(filePath);
  if (!isInside(filePath, root)) {
    throw new Error(`coverage html path escapes the workspace: ${filePath}`);
  }
  if (!fs.existsSync(dir)) return;
  if (!isReallyInside(dir, root)) {
    throw new Error(`coverage html directory escapes the workspace: ${dir}`);
  }
}

/** Remove o alvo anterior e o `.tmp` (no início do run, para não deixar stale). */
export async function prepareCoverageHtmlReport(filePath: string, root?: string): Promise<void> {
  assertCoverageHtmlPathSafe(filePath, root);
  await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
  await fs.promises.rm(filePath, { force: true }).catch(() => {});
  await fs.promises.rm(`${filePath}.tmp`, { force: true }).catch(() => {});
}

/** Escrita atômica: `.tmp` → rename, para nunca abrir um arquivo parcial. */
export async function writeCoverageHtmlReport(
  html: string,
  filePath: string,
  root?: string,
): Promise<void> {
  await prepareCoverageHtmlReport(filePath, root);
  const tmp = `${filePath}.tmp`;
  await fs.promises.writeFile(tmp, html, 'utf8');
  await fs.promises.rename(tmp, filePath);
}

/** RF6 (PRD-112): falha da oferta pós-run é best-effort e registrada em debug. */
export function reportCoverageOfferFailure(e: unknown): void {
  logger.debug('coverage.html: falha ao oferecer o relatório', { error: String(e) });
}

/**
 * Notificação fire-and-forget após o `run.end()` (PRD-108 RF2/RF3). Abrir no
 * navegador ou salvar como, sem renderizar em webview e sem logar o conteúdo.
 */
export async function offerCoverageHtmlReport(filePath: string): Promise<void> {
  const locale = getExtensionLocale();
  const open = t(locale, 'coverage.html.open');
  const save = t(locale, 'ext.export.toFile');
  const choice = await vscode.window.showInformationMessage(
    t(locale, 'coverage.html.ready', { path: filePath }),
    open,
    save,
  );
  if (choice === open) {
    try {
      await vscode.env.openExternal(vscode.Uri.file(filePath));
    } catch (e) {
      vscode.window.showErrorMessage(`${t(locale, 'common.error')}: ${String(e)}`);
    }
    return;
  }
  if (choice !== save) return;
  try {
    const target = await vscode.window.showSaveDialog({
      filters: { 'HTML report': ['html'] },
      saveLabel: save,
      defaultUri: vscode.Uri.file(path.join(os.homedir(), 'coverage.html')),
    });
    if (!target) return;
    await fs.promises.copyFile(filePath, target.fsPath);
    vscode.window.showInformationMessage(t(locale, 'coverage.html.saved', { path: target.fsPath }));
  } catch (e) {
    vscode.window.showErrorMessage(`${t(locale, 'common.error')}: ${String(e)}`);
  }
}

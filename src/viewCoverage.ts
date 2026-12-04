import * as fs from 'node:fs';
import * as path from 'node:path';
import * as vscode from 'vscode';
import { getExtensionLocale, readConfig } from './config';
import { t } from './i18n';
import { logger } from './logger';
import { beginOracleActivity, ensurePool, parseConnString } from './oracleRunner';
import { isInside, isReallyInside } from './pathContainment';
import { redactConnection } from './redact';
import type { TestStateManager } from './state';

export interface ViewFile {
  uri: vscode.Uri;
}

/** Extrai o nome do objeto de um caminho de view (`views/foo.sql` → `FOO`). */
export function viewNameFromPath(filePath: string): string {
  return path.basename(filePath, path.extname(filePath)).toUpperCase();
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Nome sem metacaracteres: pode ser comparado por token (`[A-Z0-9_]+`). */
function isSimpleName(name: string): boolean {
  return /^[A-Z0-9_]+$/.test(name);
}

function wordPattern(name: string): RegExp {
  return new RegExp(`(?:^|[^A-Z0-9_])${escapeRegExp(name)}(?:[^A-Z0-9_]|$)`);
}

/**
 * Match: cada view é executada se o nome do objeto (word boundary) aparece
 * em algum SQL_TEXT do V$SQL. PURO — testável por unidade.
 */
export function matchExecutedViews(sqlTexts: string[], viewFiles: ViewFile[]): boolean[] {
  const normalized = sqlTexts.map((s) => s.toUpperCase());
  // Nomes simples viram tokens uma única vez; nomes com metacaracteres usam um
  // RegExp pré-compilado por nome (nunca por par view × SQL).
  const tokenSets = normalized.map((text) => new Set(text.match(/[A-Z0-9_]+/g) ?? []));
  const patterns = new Map<string, RegExp>();
  return viewFiles.map((vf) => {
    const name = viewNameFromPath(vf.uri.fsPath);
    if (isSimpleName(name)) return tokenSets.some((tokens) => tokens.has(name));
    let pattern = patterns.get(name);
    if (!pattern) {
      pattern = wordPattern(name);
      patterns.set(name, pattern);
    }
    return normalized.some((text) => pattern.test(text));
  });
}

function walk(dir: string, ext: string, acc: string[]): void {
  let entries: fs.Dirent[];
  try {
    // `withFileTypes` evita `statSync` por entrada e permite pular symlinks
    // ANTES de segui-los (um link dentro de `views/` poderia apontar para fora).
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    // Diretório inacessível: não há views a cobrir nesta raiz.
    return;
  }
  for (const entry of entries) {
    if (entry.isSymbolicLink()) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, ext, acc);
    else if (entry.isFile() && entry.name.endsWith(ext)) acc.push(full);
  }
}

/**
 * Descobre arquivos de view sob `<root>/<sourcePath>/views/`.
 * A pasta e seus arquivos precisam estar contidos na raiz; symlinks são
 * ignorados e um `views/` que é link para fora não é lido.
 */
export function discoverViewFiles(root: string, sourcePath: string): string[] {
  const viewsDir = path.join(root, sourcePath, 'views');
  if (!isInside(viewsDir, root)) return [];
  if (!isReallyInside(viewsDir, root)) return [];
  const acc: string[] = [];
  walk(viewsDir, '.sql', acc);
  return acc;
}

type LoadedOracledb = typeof import('oracledb');

async function loadOracledb(): Promise<LoadedOracledb | undefined> {
  try {
    const mod = await import('oracledb');
    return ((mod as Record<string, unknown>).default as LoadedOracledb) ?? (mod as LoadedOracledb);
  } catch {
    // Driver ausente: a cobertura de views é opcional e fica desligada.
    logger.debug('viewCoverage: oracledb indisponível');
    return undefined;
  }
}

export interface SqlCoverageOptions {
  connection: string;
  /** fsPath das raízes analisadas (PRD-57: uma por folder em execução). */
  roots: string[];
  sourcePath: string;
  run: vscode.TestRun;
  state: TestStateManager;
  folders?: readonly vscode.WorkspaceFolder[];
}

/**
 * Rastreia views executadas durante o run via V$SQL e emite cobertura booleana
 * (executada = 100%, não executada = 0%). Best-effort: qualquer falha (sem
 * oracledb, sem acesso a V$SQL, timeout) silencia e mantém o comportamento
 * atual.
 */
export async function applySqlCoverage(
  options: SqlCoverageOptions,
  loadOracledbMod: () => Promise<LoadedOracledb | undefined> = loadOracledb,
): Promise<void> {
  const activity = beginOracleActivity();
  try {
    return await applySqlCoverageCore(options, loadOracledbMod);
  } finally {
    await activity.end();
  }
}

async function applySqlCoverageCore(
  options: SqlCoverageOptions,
  loadOracledbMod: () => Promise<LoadedOracledb | undefined> = loadOracledb,
): Promise<void> {
  const { connection, roots, sourcePath, run, state, folders } = options;
  // Multi-root (PRD-57): descobre as views de cada raiz em execução, sem repetir.
  const files = [...new Set(roots.flatMap((r) => discoverViewFiles(r, sourcePath)))];
  if (files.length === 0) return;

  const oracledb = await loadOracledbMod();
  if (!oracledb) return;

  const cfg = readConfig();
  const pool = await ensurePool(oracledb, connection, cfg).catch(() => undefined);
  let conn: import('oracledb').Connection;
  try {
    conn = pool
      ? await pool.getConnection()
      : await oracledb.getConnection(parseConnString(connection));
  } catch (e) {
    logger.debug('viewCoverage: falha ao conectar', {
      error: redactConnection(e instanceof Error ? e.message : String(e), connection),
    });
    return;
  }

  const prevTimeout = conn.callTimeout;
  try {
    conn.callTimeout = 5000;
    let rows: unknown[];
    try {
      // Restringe ao schema que executa os testes (evita varrer v$sql global).
      const owner = parseConnString(connection).user.toUpperCase();
      const result = await conn.execute(
        `SELECT sql_text FROM v$sql
         WHERE command_type = 3 AND executions > 0 AND parsing_schema_name = :owner`,
        { owner },
      );
      rows = result.rows ?? [];
    } catch {
      // Sem acesso a V$SQL: avisa no output do run e mantém a cobertura atual.
      run.appendOutput(`${t(getExtensionLocale(), 'viewCoverage.vsqlDenied')}\r\n`);
      return;
    }
    const sqlTexts = rows
      .map((r) => {
        if (Array.isArray(r)) return String(r[0] ?? '');
        return String((r as Record<string, unknown>).SQL_TEXT ?? '');
      })
      .filter(Boolean);

    const viewFiles: ViewFile[] = [];
    const seenFiles = new Set<string>();
    for (const f of folders ?? []) {
      const base = f.uri.fsPath.replace(/\\/g, '/').replace(/\/+$/, '');
      for (const file of files) {
        const norm = file.replace(/\\/g, '/');
        // Só as views sob a pasta analisada (limite de path, não prefixo) e sem
        // duplicar quando há mais de uma raiz em execução (PRD-57).
        if (norm !== base && !norm.startsWith(`${base}/`)) continue;
        if (seenFiles.has(norm)) continue;
        seenFiles.add(norm);
        viewFiles.push({ uri: vscode.Uri.file(file) });
      }
    }
    if (viewFiles.length === 0) {
      for (const file of files) viewFiles.push({ uri: vscode.Uri.file(file) });
    }

    const executed = matchExecutedViews(sqlTexts, viewFiles);

    for (let i = 0; i < viewFiles.length; i++) {
      const viewFile = viewFiles[i]!;
      const uri = viewFile.uri;
      const lines = readLines(uri.fsPath);
      if (lines.length === 0) continue;
      const details: vscode.FileCoverageDetail[] = lines.map(
        (_l, idx) => new vscode.StatementCoverage(executed[i] ? 1 : 0, new vscode.Position(idx, 0)),
      );
      const fc = vscode.FileCoverage.fromDetails(uri, details);
      state.setCoverage(uri.toString(), details);
      run.addCoverage(fc);
    }
  } catch {
    /* best-effort: silencia */
  } finally {
    conn.callTimeout = prevTimeout;
    await conn.close().catch(() => {});
  }
}

function readLines(filePath: string): string[] {
  try {
    const text = fs.readFileSync(filePath, 'utf-8');
    return text.split(/\r?\n/);
  } catch {
    // Arquivo removido/ilegível desde a descoberta: ignora esta view.
    return [];
  }
}

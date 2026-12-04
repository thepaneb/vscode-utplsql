import * as fs from 'node:fs';
import * as path from 'node:path';
import * as vscode from 'vscode';
import { parseCobertura } from './cobertura';
import { getExtensionLocale, readConfig } from './config';
import { buildCoverageSourceIndex, type CoverageSourceIndex, resolveSourceUri } from './coverage';
import { t } from './i18n';
import { isUserFrame, parseExpectedActual, type StackFrame, type TestCaseResult } from './junit';
import { buildMatchIndex, findAllByNameOnly, type MatchEntry } from './matching';
import { deriveDeclarationCoverage } from './plsqlDeclarations';
import { type TestLineResult, type TestStateManager, withDurationSuffix } from './state';
import { virtualSourceUri } from './virtualSource';

export interface RunResults {
  passed: number;
  failed: number;
  skipped: number;
  errored: number;
  totalMs: number;
}

export function countResults(cases: TestCaseResult[]): RunResults {
  let passed = 0;
  let failed = 0;
  let skipped = 0;
  let errored = 0;
  let totalMs = 0;
  for (const c of cases) {
    switch (c.status) {
      case 'passed':
        passed++;
        break;
      case 'failed':
        failed++;
        break;
      case 'skipped':
        skipped++;
        break;
      case 'error':
        errored++;
        break;
    }
    totalMs += c.durationMs ?? 0;
  }
  return { passed, failed, skipped, errored, totalMs };
}

export function lastSegment(classname: string): string {
  const parts = classname.split(/[.:]/).filter(Boolean);
  return parts.at(-1) ?? classname;
}

/**
 * Extrai o nome do PACKAGE do objeto de um frame do utPLSQL. O frame vem
 * qualificado com o schema e pode trazer o procedimento:
 *   `OBJ` / `SCHEMA.OBJ`            -> OBJ
 *   `SCHEMA.PACKAGE.PROCEDURE`      -> PACKAGE
 * (2 segmentos => último; 3+ => penúltimo). O `meta.packageName` do TestItem
 * vem do nome do arquivo .pks, sem schema e sem procedimento.
 */
export function packageFromFrameObject(objectName: string): string {
  const segments = objectName.split('.');
  const index = segments.length <= 2 ? segments.length - 1 : segments.length - 2;
  return segments[index]!;
}

/** Schema do frame quando qualificado (`SCHEMA.PACKAGE.PROCEDURE` → SCHEMA). */
export function schemaFromFrameObject(objectName: string): string | undefined {
  const segments = objectName.split('.');
  return segments.length >= 3 ? segments[0] : undefined;
}

export function resolveStackFrameToUri(
  stackFrames: StackFrame[],
  state: TestStateManager,
): vscode.Location | undefined {
  // Prefere um frame cujo package existe na árvore. Isso cobre suites do
  // usuário com nomes que parecem internos (`UT_MY_APP`) mesmo antes de
  // `isUserFrame` ser relaxado para a allowlist do framework.
  const knownPackages = new Set<string>();
  for (const item of state.cachedItems) {
    const meta = state.getMeta(item);
    if (meta?.kind === 'suite') knownPackages.add(meta.packageName.toLowerCase());
  }
  const knownFrame = stackFrames.find(
    (f) => f.line > 0 && knownPackages.has(packageFromFrameObject(f.objectName).toLowerCase()),
  );
  const userFrame = knownFrame ?? stackFrames.find(isUserFrame);
  if (!userFrame || userFrame.line <= 0) return undefined;

  const packageName = packageFromFrameObject(userFrame.objectName);
  const objName = packageName.toLowerCase();
  const pos = new vscode.Position(Math.max(0, userFrame.line - 1), 0);

  for (const item of state.cachedItems) {
    const meta = state.getMeta(item);
    if (!meta?.uri || meta.kind !== 'suite') continue;
    if (meta.packageName.toLowerCase() !== objName) continue;
    return new vscode.Location(meta.uri, pos);
  }

  const folders = vscode.workspace.workspaceFolders;
  const schema = schemaFromFrameObject(userFrame.objectName);
  if (folders?.length) {
    // Tenta todas as raízes do workspace, preferindo um arquivo que exista
    // (case-insensitive); sem nenhum, mantém o primeiro candidato.
    const names = [objName, packageName];
    let fallback: vscode.Location | undefined;
    for (const folder of folders) {
      for (const name of names) {
        const candidate = vscode.Uri.joinPath(folder.uri, `${name}.pks`);
        fallback ??= new vscode.Location(candidate, pos);
        if (fs.existsSync(candidate.fsPath)) return new vscode.Location(candidate, pos);
      }
    }
    // Sem arquivo local: abre o documento virtual do banco (PRD-80).
    if (schema) return new vscode.Location(virtualSourceUri(schema, packageName, 'pkb'), pos);
    if (fallback) return fallback;
  } else if (schema) {
    return new vscode.Location(virtualSourceUri(schema, packageName, 'pkb'), pos);
  }

  return undefined;
}

export function applyResultsFromCases(
  cases: TestCaseResult[],
  leafTests: vscode.TestItem[],
  run: vscode.TestRun,
  state: TestStateManager,
): Map<string, TestLineResult> {
  const locale = getExtensionLocale();
  const showDuration = readConfig().showTestDuration;
  const resultMap = new Map<string, TestLineResult>();

  const entries: MatchEntry[] = [];
  for (const t of leafTests) {
    const m = state.getMeta(t);
    if (!m) continue;
    entries.push({ item: t, meta: m });
  }
  const index = buildMatchIndex(entries);

  const matched = new Set<string>();
  // Um caso JUnit duplicado (mesmo teste lógico) não pode chamar
  // `run.passed/failed` duas vezes no mesmo item.
  const applied = new Set<string>();

  for (const c of cases) {
    const pkg = lastSegment(c.classname).toLowerCase();
    const name = c.name.toLowerCase().trim();
    let items = index.get(`${pkg}|${name}`) ?? [];
    if (items.length === 0) {
      items = findAllByNameOnly(entries, name, pkg);
    }
    // `classname` costuma ser `<owner>.<package>`; quando há mais de uma cópia
    // do mesmo package (schema mode), prefere a do owner do caso. Se o
    // segmento não for um schema (ex.: `%suitepath`), mantém todas.
    const parts = c.classname.split('.');
    const owner = parts.length >= 2 ? parts[parts.length - 2]?.toLowerCase() : undefined;
    if (owner && items.length > 1) {
      const byOwner = items.filter((item) => {
        const meta = state.getMeta(item);
        return meta?.kind === 'test' && meta.schema?.toLowerCase() === owner;
      });
      if (byOwner.length > 0) items = byOwner;
    }
    if (items.length === 0) continue;

    for (const item of items) {
      if (applied.has(item.id)) continue;
      applied.add(item.id);
      matched.add(item.id);
      resultMap.set(item.id, {
        status: c.status,
        ...(c.message !== undefined ? { message: c.message } : {}),
        ...(c.durationMs !== undefined ? { durationMs: c.durationMs } : {}),
        ts: Date.now(),
      });
      // Duração no label (PRD-56 RF4): reflete na hora, sem esperar um refresh.
      // Fora do "ligado" a chamada também *remove* um sufixo antigo, mantendo o
      // label coerente com a setting logo após o run.
      if (typeof item.label === 'string') {
        const next = withDurationSuffix(item.label, c.durationMs, showDuration, locale);
        if (next !== item.label) item.label = next;
      }

      switch (c.status) {
        case 'passed':
          run.passed(item, c.durationMs);
          break;
        case 'failed': {
          const msg = new vscode.TestMessage(c.message ?? t(locale, 'results.failedFallback'));
          const ea = parseExpectedActual(c.message ?? '');
          if (ea.expected !== undefined && ea.actual !== undefined) {
            msg.expectedOutput = ea.expected;
            msg.actualOutput = ea.actual;
          }
          if (c.stackFrames) {
            const loc = resolveStackFrameToUri(c.stackFrames, state);
            if (loc) msg.location = loc;
          }
          run.failed(item, msg, c.durationMs);
          break;
        }
        case 'error': {
          const msg = new vscode.TestMessage(c.message ?? t(locale, 'results.errorFallback'));
          if (c.stackFrames) {
            const loc = resolveStackFrameToUri(c.stackFrames, state);
            if (loc) msg.location = loc;
          }
          run.errored(item, msg, c.durationMs);
          break;
        }
        case 'skipped':
          run.skipped(item);
          break;
      }
    }
  }

  for (const item of leafTests) {
    if (!matched.has(item.id)) {
      const m = state.getMeta(item);
      run.appendOutput(
        `${t(locale, 'runner.noJunitResult', { id: item.id })}` +
          (m && m.kind === 'test'
            ? `${t(locale, 'runner.noJunitResultPkg', { package: m.packageName })}\r\n`
            : '\r\n'),
      );
      run.skipped(item);
    }
  }

  return resultMap;
}

export async function applyCoverageFromXml(
  covXml: string,
  sourcePath: string,
  run: vscode.TestRun,
  state: TestStateManager,
  folders?: readonly vscode.WorkspaceFolder[],
): Promise<void> {
  const locale = getExtensionLocale();
  state.clearCoverage();
  const files = parseCobertura(covXml);

  // Índice por folder, construído uma vez por run (RF3 da PRD-149).
  const indexes = new Map<string, CoverageSourceIndex>();
  if (files.length > 0) {
    for (const folder of folders ?? []) {
      indexes.set(folder.uri.fsPath, await buildCoverageSourceIndex(folder.uri.fsPath, sourcePath));
    }
  }

  // Spec + body (ou dois reporters que resolvem para o mesmo arquivo) geram
  // duas FileCoverage para a mesma URI. Mescla por linha antes de publicar:
  // `run.addCoverage`/`state.setCoverage` não podem receber a última e perder a
  // primeira.
  const byUri = new Map<string, { uri: vscode.Uri; lines: Map<number, number> }>();
  for (const f of files) {
    let uri: vscode.Uri | undefined;
    for (const folder of folders ?? []) {
      uri = resolveSourceUri(
        f.file,
        folder.uri.fsPath,
        sourcePath,
        folder.uri.fsPath,
        indexes.get(folder.uri.fsPath),
      );
      if (uri) break;
    }
    // Sem arquivo local: registra a cobertura sobre o documento virtual do
    // banco (PRD-80). O owner fica implícito (usuário da conexão) porque o
    // filename mapeado não carrega o schema.
    if (!uri) {
      const base = path.basename(f.file);
      const object = base.replace(/\.[^.]+$/, '');
      if (!object) continue;
      const ext = path.extname(base).replace(/^\./, '') || 'sql';
      uri = virtualSourceUri('', object, ext);
    }
    const key = uri.toString();
    let entry = byUri.get(key);
    if (!entry) {
      entry = { uri, lines: new Map<number, number>() };
      byUri.set(key, entry);
    }
    for (const l of f.lines) {
      // `parseCobertura` já normaliza linha/hits; aqui só agregamos.
      const hits = Math.max(0, Math.trunc(l.hits));
      const previous = entry.lines.get(l.line);
      if (previous === undefined || hits > previous) entry.lines.set(l.line, hits);
    }
  }

  let mappedCount = 0;
  for (const { uri, lines } of byUri.values()) {
    const merged = [...lines.entries()]
      .sort(([a], [b]) => a - b)
      .map(([line, hits]) => ({ line, hits }));
    const details: vscode.FileCoverageDetail[] = merged.map(
      (l) => new vscode.StatementCoverage(l.hits, new vscode.Position(Math.max(0, l.line - 1), 0)),
    );
    if (details.length === 0) continue;

    // Cobertura por declaração (PROCEDURE/FUNCTION) derivada do fonte local.
    // Arquivo ilegível → só StatementCoverage (fallback silencioso).
    try {
      const srcText = await fs.promises.readFile(uri.fsPath, 'utf-8');
      const declarations = deriveDeclarationCoverage(srcText, merged);
      for (const d of declarations) {
        details.push(
          new vscode.DeclarationCoverage(d.name, d.executed, new vscode.Position(d.line, 0)),
        );
      }
    } catch {
      /* arquivo ilegível — sem declarações */
    }

    const fc = vscode.FileCoverage.fromDetails(uri, details);
    state.setCoverage(uri.toString(), details);
    run.addCoverage(fc);
    mappedCount++;
  }

  if (mappedCount === 0) {
    run.appendOutput(`\r\n${t(locale, 'results.noMapped')}\r\n`);
  }
}

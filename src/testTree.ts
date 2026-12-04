import * as vscode from 'vscode';
import { getExtensionLocale, readConfig, resolveConnectionNoPrompt } from './config';
import { clearDbSourceCache } from './dbSourceProvider';
import {
  discoverDbSuites,
  discoverSchemasFromFolders,
  discoverUri,
  discoverWorkspace,
  extractSchemaFromPath,
  mergeSuiteLists,
  type SuiteFile,
} from './discovery';
import { t } from './i18n';
import {
  buildLanguageGlobs,
  currentLanguageContributions,
  workspaceAssociations,
} from './languageIdentity';
import { createOrganizationStrategy } from './organization/strategy';
import { isInside } from './pathContainment';
import type { PerfProbe } from './perf';
import { type TestStateManager, withDurationSuffix } from './state';

/**
 * Id de suite normalizado. No modo `schema`, o schema entra no id
 * (`suite:<schema>:<pkg>`) para o mesmo package em dois owners não colidir
 * (PRD-148 RF7); file/tag mantêm o id legado.
 */
function suiteId(packageName: string, schema?: string): string {
  return schema
    ? `suite:${schema}:${packageName.toLowerCase()}`
    : `suite:${packageName.toLowerCase()}`;
}

/** Sufixo `[tag1, tag2]` no label quando `utplsql.showTagsInTree` (PRD-51 RF4). */
function taggedLabel(base: string, tags: string[] | undefined, show: boolean): string {
  if (!show || !tags || tags.length === 0) return base;
  return `${base} [${tags.join(', ')}]`;
}

function fillSuiteTests(
  controller: vscode.TestController,
  state: TestStateManager,
  suiteItem: vscode.TestItem,
  suite: SuiteFile,
  idSuffix = '',
  schema?: string,
): void {
  const cfg = readConfig();
  const locale = getExtensionLocale();
  const prefix = schema ? `${schema}:` : '';
  for (const t of suite.tests) {
    const id = `test:${prefix}${suite.packageName.toLowerCase()}.${t.procName.toLowerCase()}${idSuffix}`;
    // Duração do último run restaurado/persistido (PRD-56 RF4). Snapshots
    // antigos (sem schema) continuam válidos no modo schema.
    const legacyId = `test:${suite.packageName.toLowerCase()}.${t.procName.toLowerCase()}${idSuffix}`;
    const durationMs =
      state.getLastResults().get(id)?.durationMs ??
      (schema ? state.getLastResults().get(legacyId)?.durationMs : undefined);
    const testItem = controller.createTestItem(
      id,
      withDurationSuffix(
        taggedLabel(t.displayName ?? t.description, t.tags, cfg.showTagsInTree),
        durationMs,
        cfg.showTestDuration,
        locale,
      ),
      suite.uri,
    );
    testItem.range = new vscode.Range(t.line, 0, t.line, 0);
    state.setMeta(testItem, {
      kind: 'test',
      packageName: suite.packageName,
      procName: t.procName,
      description: t.displayName ?? t.description,
      uri: suite.uri,
      folder: suite.folder,
      ...(schema ? { schema } : {}),
      ...(t.tags && t.tags.length > 0 ? { tags: t.tags } : {}),
    });
    suiteItem.children.add(testItem);
    state.setItem(testItem.id, testItem);
  }
}

/**
 * Cria o nó `suite:` (sem testes — lazy) e registra meta/mapa. `idSuffix` entra
 * nos ids (`suite:<pkg><#tag>`) para permitir a mesma suite em vários grupos da
 * árvore por tag (PRD-55) sem reutilizar o id canônico. Registra sempre
 * `suiteMap`/`suiteFiles` pelo id canônico (primeira ocorrência vence).
 */
function addSuiteItem(
  controller: vscode.TestController,
  state: TestStateManager,
  parent: vscode.TestItem | undefined,
  suite: SuiteFile,
  idSuffix = '',
  schema?: string,
): vscode.TestItem {
  const canonicalId = suiteId(suite.packageName, schema);
  const id = `${canonicalId}${idSuffix}`;
  const baseLabel = `${suite.suiteDescription}  (${suite.packageName})`;
  const suiteItem = controller.createTestItem(
    id,
    taggedLabel(baseLabel, suite.tags, readConfig().showTagsInTree),
    suite.uri,
  );
  state.setMeta(suiteItem, {
    kind: 'suite',
    packageName: suite.packageName,
    uri: suite.uri,
    folder: suite.folder,
    ...(schema ? { schema } : {}),
    ...(suite.tags && suite.tags.length > 0 ? { tags: suite.tags } : {}),
  });
  suiteItem.range = new vscode.Range(suite.suiteLine, 0, suite.suiteLine, 0);
  suiteItem.canResolveChildren = true;
  if (parent) parent.children.add(suiteItem);
  else controller.items.add(suiteItem);
  state.cachedItems.push(suiteItem);
  // O id canônico é o lookup dos comandos; só a primeira ocorrência o registra.
  if (!state.getSuiteItem(canonicalId)) state.setSuiteItem(canonicalId, suiteItem);
  if (!state.getSuiteFile(canonicalId)) state.setSuiteFile(canonicalId, suite);
  // Lookup legado (`suite:<pkg>`) continua funcionando no modo schema; em
  // multi-schema ele aponta para a primeira ocorrência (PRD-148 RF7).
  if (schema) {
    const legacyId = suiteId(suite.packageName);
    if (!state.getSuiteItem(legacyId)) state.setSuiteItem(legacyId, suiteItem);
    if (!state.getSuiteFile(legacyId)) state.setSuiteFile(legacyId, suite);
  }
  state.setItem(id, suiteItem);
  return suiteItem;
}

/**
 * Constrói a árvore do Test Explorer quando `utplsql.organization` = `file`.
 * Modo arquivo é naturalmente por arquivo — construído de uma vez.
 * Exportado para testes (RF2).
 */
export function buildFileTree(
  controller: vscode.TestController,
  state: TestStateManager,
  suites: SuiteFile[],
): void {
  for (const suite of suites) {
    const suiteItem = addSuiteItem(controller, state, undefined, suite);
    suiteItem.canResolveChildren = false;
    fillSuiteTests(controller, state, suiteItem, suite);
  }
}

/** Grupo das suites sem tag na árvore por tag (PRD-55 RNF2). */
export const NO_TAG_GROUP = '(sem tag)';

/**
 * Constrói a árvore por tag (`utplsql.organization` = `tag`, PRD-55):
 * Tag > Suite > Test. Suite com múltiplas tags aparece sob cada tag, com id
 * próprio por tag (`suite:<pkg>#<tag>`) para não colidir na API do VSCode; o
 * id canônico `suite:<pkg>` segue apontando para a primeira ocorrência
 * (BR-SCHEMA-005). Suites sem tag vão para `(sem tag)`.
 */
export function buildTagTree(
  controller: vscode.TestController,
  state: TestStateManager,
  suites: SuiteFile[],
): void {
  const byTag = new Map<string, SuiteFile[]>();
  for (const suite of suites) {
    const tags = suite.tags && suite.tags.length > 0 ? suite.tags : [NO_TAG_GROUP];
    for (const tag of tags) {
      const list = byTag.get(tag) ?? [];
      list.push(suite);
      byTag.set(tag, list);
    }
  }

  const ordered = [...byTag.keys()].sort((a, b) => {
    if (a === NO_TAG_GROUP) return 1;
    if (b === NO_TAG_GROUP) return -1;
    return a.localeCompare(b);
  });

  const showTags = readConfig().showTagsInTree;
  for (const tag of ordered) {
    const tagItem = controller.createTestItem(
      `tag:${tag}`,
      taggedLabel(`#${tag}`, undefined, showTags),
      undefined,
    );
    controller.items.add(tagItem);
    state.setItem(tagItem.id, tagItem);
    for (const suite of byTag.get(tag) ?? []) {
      const suffix = `#${tag}`;
      const suiteItem = addSuiteItem(controller, state, tagItem, suite, suffix);
      suiteItem.canResolveChildren = false;
      fillSuiteTests(controller, state, suiteItem, suite, suffix);
    }
  }
}

/** Schema do suite (banco ou extraído do path); `UNKNOWN` como fallback. */
function schemaOf(
  suite: SuiteFile,
  schemaPattern: string,
  extract = extractSchemaFromPath,
): string {
  return (
    suite.dbSchema ?? extract(suite.uri.fsPath, suite.folder.uri.fsPath, schemaPattern) ?? 'UNKNOWN'
  );
}

function sortSchemas(schemas: Iterable<string>): string[] {
  return [...schemas].sort((a, b) => {
    if (a === 'UNKNOWN') return 1;
    if (b === 'UNKNOWN') return -1;
    return a.localeCompare(b);
  });
}

/**
 * Cria os nós de **schema** do modo `schema` (PRD-75): só o primeiro nível é
 * materializado; package/suite/teste são resolvidos sob demanda pelo
 * `resolveHandler`. `extraSchemas` cobre schemas derivados de pastas (sem
 * arquivo). Exportado para testes.
 */
export function buildSchemaTree(
  controller: vscode.TestController,
  state: TestStateManager,
  suites: SuiteFile[],
  schemaPattern: string,
  extraSchemas: string[] = [],
): void {
  const locale = getExtensionLocale();
  state.setDiscoveredFiles(suites);

  const schemas = new Set<string>(extraSchemas);
  for (const suite of suites) schemas.add(schemaOf(suite, schemaPattern));

  for (const schema of sortSchemas(schemas)) {
    const item = controller.createTestItem(
      `schema:${schema}`,
      t(locale, 'testTree.schemaNode', { schema }),
      undefined,
    );
    item.canResolveChildren = true;
    controller.items.add(item);
    state.setItem(item.id, item);
  }
}

/** Dependências dos resolvedores (injetáveis nos testes). */
export interface TreeResolveDeps {
  resolveConnection(): string | undefined;
  extractSchemaFromPath(
    filePath: string,
    workspaceFsPath: string,
    schemaPattern: string,
  ): string | undefined;
  discoverDbSuites(
    connStr: string,
    schema: string,
    folders: readonly vscode.WorkspaceFolder[],
  ): Promise<SuiteFile[]>;
}

const defaultResolveDeps: TreeResolveDeps = {
  resolveConnection: resolveConnectionNoPrompt,
  extractSchemaFromPath,
  discoverDbSuites,
};

const schemaResolutions = new Map<string, Promise<void>>();

/** Resolve um nó `schema:` → filhos `package:` (arquivos + banco do schema). */
export async function resolveSchemaNode(
  controller: vscode.TestController,
  state: TestStateManager,
  item: vscode.TestItem,
  deps: TreeResolveDeps = defaultResolveDeps,
): Promise<void> {
  if (state.isResolved(item.id)) return;
  const existing = schemaResolutions.get(item.id);
  if (existing) return existing;
  const promise = resolveSchemaNodeCore(controller, state, item, deps);
  schemaResolutions.set(item.id, promise);
  try {
    await promise;
  } finally {
    if (schemaResolutions.get(item.id) === promise) schemaResolutions.delete(item.id);
  }
}

async function resolveSchemaNodeCore(
  controller: vscode.TestController,
  state: TestStateManager,
  item: vscode.TestItem,
  deps: TreeResolveDeps,
): Promise<void> {
  if (state.isResolved(item.id)) return;
  const schema = item.id.slice('schema:'.length);
  const cfg = readConfig();
  const folders = vscode.workspace.workspaceFolders ?? [];

  const fileSuites = state.discoveredFiles.filter(
    (s) => schemaOf(s, cfg.organizationSchemaPattern, deps.extractSchemaFromPath) === schema,
  );

  let suites = fileSuites;
  if (cfg.discoverySource !== 'file') {
    const conn = deps.resolveConnection();
    if (conn) {
      const dbSuites = await deps.discoverDbSuites(conn, schema, folders);
      suites = mergeSuiteLists(fileSuites, dbSuites);
    }
  }
  state.setSchemaSuites(schema, suites);

  const byPackage = new Map<string, SuiteFile[]>();
  for (const s of suites) {
    if (!byPackage.has(s.packageName)) byPackage.set(s.packageName, []);
    byPackage.get(s.packageName)?.push(s);
  }
  const locale = getExtensionLocale();
  for (const [pkg, list] of byPackage) {
    const firstSuite = list[0]!;
    const pkgItem = controller.createTestItem(
      `package:${schema}:${pkg}`,
      t(locale, 'testTree.packageNode', { package: pkg }),
      firstSuite.uri,
    );
    pkgItem.canResolveChildren = true;
    item.children.add(pkgItem);
    state.setItem(pkgItem.id, pkgItem);
  }
  item.canResolveChildren = false;
  state.markResolved(item.id);
}

/** Resolve um nó `package:` → filhos `suite:`. */
export function resolvePackageNode(
  controller: vscode.TestController,
  state: TestStateManager,
  item: vscode.TestItem,
): void {
  if (state.isResolved(item.id)) return;
  const parts = item.id.split(':'); // package:<schema>:<pkg>
  const schema = parts[1] ?? '';
  const pkg = parts.slice(2).join(':');
  const suites = (state.getSchemaSuites(schema) ?? []).filter((s) => s.packageName === pkg);
  for (const suite of suites) addSuiteItem(controller, state, item, suite, '', schema);
  item.canResolveChildren = false;
  state.markResolved(item.id);
}

/** Resolve um nó `suite:` → filhos `test:`. */
export function resolveSuiteNode(
  controller: vscode.TestController,
  state: TestStateManager,
  item: vscode.TestItem,
): void {
  if (state.isResolved(item.id)) return;
  const suite = state.getSuiteFile(item.id);
  if (suite) {
    const meta = state.getMeta(item);
    fillSuiteTests(
      controller,
      state,
      item,
      suite,
      '',
      meta?.kind === 'suite' ? meta.schema : undefined,
    );
  }
  item.canResolveChildren = false;
  state.markResolved(item.id);
}

/** Força a resolução de toda a árvore (schema → package → suite). */
async function resolveAllTree(
  controller: vscode.TestController,
  state: TestStateManager,
  deps: TreeResolveDeps,
): Promise<void> {
  const roots: vscode.TestItem[] = [];
  controller.items.forEach((i) => {
    roots.push(i);
  });
  const suites: vscode.TestItem[] = [];
  for (const root of roots) {
    if (root.id.startsWith('schema:')) {
      await resolveSchemaNode(controller, state, root, deps);
    }
    const packages: vscode.TestItem[] = [];
    for (const [, c] of root.children) {
      if (c.id.startsWith('package:')) packages.push(c);
      else if (c.id.startsWith('suite:')) suites.push(c);
    }
    for (const pkg of packages) {
      resolvePackageNode(controller, state, pkg);
      for (const [, c] of pkg.children) {
        if (c.id.startsWith('suite:')) suites.push(c);
      }
    }
  }
  for (const suite of suites) resolveSuiteNode(controller, state, suite);
}

/**
 * Coleta todos os itens conhecidos. Resolve sob demanda os níveis ainda não
 * resolvidos (PRD-75 RF4) e devolve as suites (mesma carga de `cachedItems`).
 */
export async function collectAllItems(
  controller: vscode.TestController,
  state: TestStateManager,
  deps: TreeResolveDeps = defaultResolveDeps,
): Promise<vscode.TestItem[]> {
  await resolveAllTree(controller, state, deps);
  return state.cachedItems;
}

/**
 * Coleta só o schema dono do path (PRD-131 RF9). Em file/tag ou sem schema
 * reconhecível, cai no `collectAllItems` para preservar o comportamento.
 */
export async function collectItemsForPath(
  controller: vscode.TestController,
  state: TestStateManager,
  fsPath: string,
  deps: TreeResolveDeps = defaultResolveDeps,
): Promise<vscode.TestItem[]> {
  const cfg = readConfig();
  if (cfg.organization !== 'schema') return collectAllItems(controller, state, deps);
  const folders = vscode.workspace.workspaceFolders ?? [];
  const folder = folders.find((f) => isInside(fsPath, f.uri.fsPath));
  if (!folder) return collectAllItems(controller, state, deps);
  const schema = deps.extractSchemaFromPath(
    fsPath,
    folder.uri.fsPath,
    cfg.organizationSchemaPattern,
  );
  if (!schema) return collectAllItems(controller, state, deps);
  const root = controller.items.get(`schema:${schema}`);
  if (!root) return collectAllItems(controller, state, deps);

  await resolveSchemaNode(controller, state, root, deps);
  const packages: vscode.TestItem[] = [];
  root.children.forEach((item) => {
    if (item.id.startsWith('package:')) packages.push(item);
  });
  for (const pkg of packages) resolvePackageNode(controller, state, pkg);
  return state.cachedItems.filter((item) => state.getMeta(item)?.schema === schema);
}

/**
 * Resolve a subárvore de um item não resolvido (schema → package → suite),
 * sob demanda. Usado antes de montar um `TestRunRequest` para um nó que ainda
 * não foi expandido (PRD-75 RF4).
 */
export async function resolveSubtree(
  controller: vscode.TestController,
  state: TestStateManager,
  item: vscode.TestItem,
  deps: TreeResolveDeps = defaultResolveDeps,
): Promise<void> {
  if (item.id.startsWith('schema:')) {
    await resolveSchemaNode(controller, state, item, deps);
  } else if (item.id.startsWith('package:')) {
    resolvePackageNode(controller, state, item);
  } else if (item.id.startsWith('suite:')) {
    resolveSuiteNode(controller, state, item);
  } else {
    return;
  }
  const children: vscode.TestItem[] = [];
  for (const [, c] of item.children) children.push(c);
  for (const child of children) await resolveSubtree(controller, state, child, deps);
}

export async function mergeDbSuites(
  suites: SuiteFile[],
  folders: readonly vscode.WorkspaceFolder[],
  schemaPattern: string,
  deps: MergeDbDeps = defaultMergeDbDeps,
): Promise<void> {
  const cfg = readConfig();
  if (cfg.discoverySource === 'file') return;

  const connStr = deps.resolveConnection();
  if (!connStr) return;

  const schemas = new Set<string>();
  for (const suite of suites) {
    const schema = deps.extractSchemaFromPath(
      suite.uri.fsPath,
      suite.folder.uri.fsPath,
      schemaPattern,
    );
    if (schema) schemas.add(schema);
  }
  for (const schema of await deps.discoverSchemasFromFolders(folders, schemaPattern)) {
    schemas.add(schema);
  }

  const dbSuites: SuiteFile[] = [];
  for (const schema of schemas) {
    dbSuites.push(...(await deps.discoverDbSuites(connStr, schema, folders)));
  }
  // Fusão DB-first (PRD-74 RF3): arquivo prevalece em uri/range; banco em
  // descrição/tags. `mergeSuiteLists` devolve a união por package.
  const merged = mergeSuiteLists(suites, dbSuites);
  suites.length = 0;
  suites.push(...merged);
}

/** Dependências de `mergeDbSuites` (injetáveis nos testes). */
export interface MergeDbDeps {
  resolveConnection(): string | undefined;
  extractSchemaFromPath(
    filePath: string,
    workspaceFsPath: string,
    schemaPattern: string,
  ): string | undefined;
  discoverSchemasFromFolders(
    folders: readonly vscode.WorkspaceFolder[],
    schemaPattern: string,
  ): Promise<string[]>;
  discoverDbSuites(
    connStr: string,
    schema: string,
    folders: readonly vscode.WorkspaceFolder[],
  ): Promise<SuiteFile[]>;
}

const defaultMergeDbDeps: MergeDbDeps = {
  resolveConnection: resolveConnectionNoPrompt,
  extractSchemaFromPath,
  discoverSchemasFromFolders,
  discoverDbSuites,
};

/** Resolve um nó da árvore pela estratégia de organização (PRD-138 RF1). */
export async function resolveTreeNode(
  controller: vscode.TestController,
  state: TestStateManager,
  item: vscode.TestItem,
): Promise<void> {
  const cfg = readConfig();
  const strategy = createOrganizationStrategy(cfg.organization, {
    buildFile: buildFileTree,
    buildTag: buildTagTree,
    buildSchema: buildSchemaTree,
    discoverSchemas: discoverSchemasFromFolders,
    collectAll: collectAllItems,
    resolveNode: resolveNodeForStrategy,
  });
  await strategy.resolve(
    {
      controller,
      state,
      suites: [],
      folders: vscode.workspace.workspaceFolders ?? undefined,
      schemaPattern: cfg.organizationSchemaPattern,
    },
    item,
  );
}

async function resolveNodeForStrategy(
  ctx: { controller: vscode.TestController; state: TestStateManager },
  item: vscode.TestItem,
): Promise<void> {
  if (item.id.startsWith('schema:')) {
    await resolveSchemaNode(ctx.controller, ctx.state, item);
  } else if (item.id.startsWith('package:')) {
    resolvePackageNode(ctx.controller, ctx.state, item);
  } else if (item.id.startsWith('suite:')) {
    resolveSuiteNode(ctx.controller, ctx.state, item);
  }
}

/**
 * Cria o refresher da árvore de testes com coalescência de chamadas
 * concorrentes (uma execução por vez; reexecuta se solicitado durante).
 * No modo `schema` materializa só os schemas; o restante é lazy (PRD-75).
 */
export interface TestTreeRefresher {
  (): Promise<void>;
  /** Reindexa apenas o URI alterado; modos tag/schema caem no full refresh. */
  refreshUri(uri: vscode.Uri): Promise<void>;
  /** Remove o URI do índice/árvore (delete). */
  removeUri(uri: vscode.Uri): Promise<void>;
}

export function createRefresher(
  controller: vscode.TestController,
  state: TestStateManager,
  perf?: PerfProbe,
): TestTreeRefresher {
  let refreshPromise: Promise<void> | undefined;
  let needsRefresh = false;

  const doRefresh = async (): Promise<void> => {
    const folders = vscode.workspace.workspaceFolders;
    const cfg = readConfig();
    const patterns = [
      ...cfg.includePatterns,
      ...buildLanguageGlobs(
        cfg.discoveryLanguageIds,
        currentLanguageContributions(),
        workspaceAssociations(),
      ),
    ].filter((pattern) => pattern.trim().length > 0);
    const endDiscovery = perf?.start('discovery');
    const suites = await discoverWorkspace([...new Set(patterns)], folders ?? undefined);
    endDiscovery?.();
    const endBuildTree = perf?.start('buildTree');
    controller.items.replace([]);
    state.cachedItems = [];
    state.clearSuiteMap();
    state.clearItemMap();
    state.clearResolved();
    state.clearSchemaSuites();
    state.clearSuiteFiles();
    state.setDiscoveredFiles(suites);
    clearDbSourceCache();

    const strategy = createOrganizationStrategy(cfg.organization, {
      buildFile: buildFileTree,
      buildTag: buildTagTree,
      buildSchema: buildSchemaTree,
      discoverSchemas: discoverSchemasFromFolders,
      collectAll: collectAllItems,
      resolveNode: resolveNodeForStrategy,
    });
    await strategy.build({
      controller,
      state,
      suites,
      folders: folders ?? undefined,
      schemaPattern: cfg.organizationSchemaPattern,
    });
    endBuildTree?.();
  };

  const refresh = async (): Promise<void> => {
    if (refreshPromise) {
      needsRefresh = true;
      await refreshPromise;
      if (needsRefresh) {
        needsRefresh = false;
        return refresh();
      }
      return;
    }

    refreshPromise = doRefresh();
    try {
      await refreshPromise;
    } finally {
      refreshPromise = undefined;
    }
  };

  const removeUriFromTree = (uri: vscode.Uri): void => {
    const key = uri.toString();
    for (const item of [...state.cachedItems]) {
      if (state.getMeta(item)?.uri?.toString() === key) controller.items.delete(item.id);
    }
    state.removeItemsByUri(key);
  };

  const updateDiscoveredFile = (key: string, suite: SuiteFile | undefined): void => {
    const remaining = state.discoveredFiles.filter((s) => s.uri.toString() !== key);
    if (suite) remaining.push(suite);
    state.setDiscoveredFiles(remaining);
  };

  const refreshUri = async (uri: vscode.Uri): Promise<void> => {
    const cfg = readConfig();
    // O incremental é seguro no modo arquivo; tag/schema dependem de agrupar
    // vários arquivos/DB, então o full refresh é o fallback correto.
    if (cfg.organization !== 'file') {
      await refresh();
      return;
    }
    if (refreshPromise) await refreshPromise;
    const key = uri.toString();
    const suite = await discoverUri(uri, vscode.workspace.workspaceFolders ?? undefined);
    removeUriFromTree(uri);
    if (suite) buildFileTree(controller, state, [suite]);
    updateDiscoveredFile(key, suite);
  };

  const removeUri = async (uri: vscode.Uri): Promise<void> => {
    const cfg = readConfig();
    if (cfg.organization !== 'file') {
      await refresh();
      return;
    }
    if (refreshPromise) await refreshPromise;
    const key = uri.toString();
    removeUriFromTree(uri);
    updateDiscoveredFile(key, undefined);
  };

  const refresher = refresh as TestTreeRefresher;
  refresher.refreshUri = refreshUri;
  refresher.removeUri = removeUri;
  return refresher;
}

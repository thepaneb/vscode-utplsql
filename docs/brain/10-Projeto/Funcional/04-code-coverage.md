---
tipo: funcional
status: ativo
numero: 04
titulo: "04 — Code Coverage"
publicar: docs/functional/04-code-coverage.md
verificado: 2026-12-02
regras: ["BR-COB-001", "BR-COB-002", "BR-COB-003", "BR-COB-008", "BR-EXEC-009", "BR-EXEC-013", "BR-COB-005"]
relacionado: ["[[ADR-008 - Cobertura a partir do Cobertura XML e VSQL]]"]
tags: [funcional]
---
# 04 — Code Coverage

Cobertura de código via `ut_coverage_cobertura_reporter` (formato Cobertura XML),
mapeada para arquivos fonte do workspace.

## Fluxo

```
Oracle direto
    │
    └─► ut_coverage_cobertura_reporter → coverage.xml (buffer Oracle)
            │
            │   mapDbPathsToFiles(xml) → troca filename objeto→arquivo
            │
            ├─► parseCobertura(xml) → FileLines[]
            │       └─► file, lines[] (line, hits)
            │
            ├─► resolveSourceUri(file, workspaceRoot, sourcePath, folderRoot?)
            │       └─► mapeia nome de objeto Oracle → arquivo local (extensão pelo tipo)
            │
            └─► applyCoverageFromXml(covXml, sourcePath, run, state, folders)
                    │   (cada workspace folder é tentado como base — PRD-57)
                    │
                    ├─► FileCoverage.fromDetails(uri, details)
                    ├─► run.addCoverage(fc)
                    └─► state.setCoverage(uri.toString(), details)
```

## `parseCobertura` (src/cobertura.ts)

```typescript
function parseCobertura(xml: string): FileLines[]
```

Usa `fast-xml-parser`. Extrai:

```typescript
interface FileLines {
  file: string;     // nome do arquivo (ex: "packages/calculator.sql")
  lines: { line: number; hits: number }[];
}
```

- Itera `<class>` dentro de `<package>` dentro de `<packages>`
- Ignora classes sem `@_filename`
- Filtra linhas com número inválido (`NaN`)

## `resolveSourceUri` (src/coverage.ts)

```typescript
function resolveSourceUri(
  file: string,              // nome do arquivo do XML (ex: "packages/calculator.sql")
  workspaceRoot: string,     // raiz do workspace folder
  sourcePath: string,        // setting utplsql.sourcePath
  folderRoot?: string,       // raiz do folder atual (opcional)
): vscode.Uri | undefined
```

### Estratégia de resolução

Para a raiz do folder (quando fornecida) e depois para a raiz do workspace, testa
nesta ordem:

1. o caminho como veio (absoluto ou relativo);
2. `root + '/' + file`;
3. `root + '/' + sourcePath + '/' + file`;
4. o **basename** dentro de `sourcePath` (`root + '/' + sourcePath + '/' + basename(file)`);
5. para **cada** um desses caminhos, a extensão original e as variantes `.sql`,
   `.pks`, `.pkb`, `.prc`, `.fnc`, `.trg`, `.tpb`, `.bdy`, `.typ`.

O primeiro arquivo existente vence. As variantes são testadas por candidato, não
como um passo final; por isso um `.sql` de caminho raso pode vencer um `.pkb` exato
sob `sourcePath`. A resolução não é recursiva e nunca sai da raiz permitida.
Sem arquivo local, `applyCoverageFromXml` usa o documento virtual do banco (PRD-80).

## `mapDbPathsToFiles` (src/oracleRunner.ts)

O XML de cobertura do buffer Oracle traz `filename="package body APP.CALC"`
(nome de objeto, não arquivo). Antes de `applyCoverageFromXml`, aplica-se
`mapDbPathsToFiles(xml)`:

- regex `filename="(function|procedure|package body|package|type body|type|view|trigger)\s+[\w$#]+\.([\w$#]+)"`
- converte para `filename="<pasta>/<nome><extensão>"` conforme o tipo:
  `package body` → `packages/CALC.pkb`, `package` → `packages/CALC.pks`,
  `function` → `functions/FN.fnc`, `procedure` → `procedures/PR.prc`,
  `type body` → `types/TY.tpb`, `type` → `types/TY.typ`, `view` → `views/VW.sql`,
  `trigger` → `triggers/TR.trg`.
- a distinção spec/body é preservada; `resolveSourceUri` ainda testa as variantes
  para layouts legados.

## `applyCoverageFromXml` (src/results.ts)

Função canônica (PRD-39). Recebe a string XML extraída do buffer Oracle e executa o
pipeline de resolução:

1. `parseCobertura(xml)` → `FileLines[]`
2. Para cada arquivo parseado:
   - Resolve URI via `resolveSourceUri` (testa todos os workspace folders, na ordem)
   - Sem arquivo local, usa o documento virtual do banco (`utplsql-source:`, PRD-80)
   - Cria `vscode.StatementCoverage` para cada linha (e `DeclarationCoverage`
     quando o fonte é legível)
   - `FileCoverage.fromDetails(uri, details)` → `run.addCoverage(fc)`
   - `state.setCoverage(uri.toString(), details)` para `loadDetailedCoverage`
3. O aviso "nenhum arquivo mapeado" só aparece se nenhuma linha for publicável
   (por exemplo, XML sem linhas); a cobertura no documento virtual conta como
   publicada.

## Mapeamento de objetos Oracle → arquivos

### Mecânica

Sem `a_source_file_mappings`, o `ut_coverage_cobertura_reporter` emite
`filename="<tipo> <schema>.<objeto>"` (ex.: `filename="package body UT3.CALC"`).
O `mapDbPathsToFiles()` converte para o layout local com a extensão do tipo
(`packages/CALC.pkb`, `packages/CALC.pks`, `functions/FN.fnc`,
`procedures/PR.prc`, `types/TY.tpb`, `types/TY.typ`, `triggers/TR.trg`,
`views/VW.sql`) e o `resolveSourceUri` localiza o arquivo físico, testando as
variantes (`.sql`, `.pks`, `.pkb`, `.prc`, `.fnc`, `.trg`, `.tpb`, `.bdy`, `.typ`)
por candidato — o arquivo real pode não usar a extensão do mapa.

> ⚠️ Passar o diretório `sourcePath` como `a_file_paths` de
> `ut_file_mapper.build_file_mappings()` **zera o relatório**: a função espera
> uma lista de **arquivos**, não de diretórios. Por isso a extensão não usa file
> mappings e faz o mapeamento no lado do cliente.

### Estrutura esperada

```
workspace/
├── install/                    ← sourcePath
│   ├── functions/
│   │   └── calculate.sql       (ou .fnc)
│   ├── procedures/
│   │   └── process.sql         (ou .prc)
│   └── packages/
│       └── calculator.sql      (ou .pks/.pkb)
```

### `-owner`

Derivado de `utplsql.coverageOwner` (se vazio, usa o usuário da conexão em maiúsculas).

## Grants necessários

```sql
-- Sempre necessário para cobertura
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema>;
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema>;
```

### Diagnóstico de falha

Se `coverage.xml` não for gerado:
- Output mostra o aviso de cobertura não gerada
- `UTPLSQL_NO_COVERAGE` é publicado no Problems Panel (source `utPLSQL Setup`) e
  limpo automaticamente quando a cobertura volta a ser gerada
- Comando `utplsql.copyGrantsToClipboard` copia grants para clipboard

## Relatório HTML (PRD-108)

Com `utplsql.coverage.htmlReport = true` e cobertura ligada, o run também inclui
`ut_coverage_html_reporter`. O `oracleRunner.ts` agrupa as linhas do buffer por
`output_id` — o HTML nunca entra no XML de JUnit/Cobertura — e grava
atomicamente em **`test-results/coverage.html`** no root da suíte executada
(fallback para temp do SO sem workspace). O `runner.ts` só dispara a notificação
**depois do `run.end()`** (fire-and-forget): **Abrir no navegador** ou
**Salvar em arquivo…**. Nunca há webview; cancelamento não grava HTML parcial e
o alvo anterior é removido no início do run. `test-results/` está no
`.gitignore`/`.vscodeignore`.

## Settings

| Setting | Default | Descrição |
|---|---|---|
| `utplsql.sourcePath` | `install` | Pasta do código fonte |
| `utplsql.coverageOwner` | `""` | Schema owner dos objetos PL/SQL (vazio = usuário conexão) |
| `utplsql.coverage.schemes` | `[]` | Schemas cobertos (sobrepõe o owner) |
| `utplsql.coverage.includeObjects` | `[]` | Objetos a incluir (`OWNER.NAME`) — objetos alcançados só dinamicamente |
| `utplsql.coverage.excludeObjects` | `[]` | Objetos a excluir (`OWNER.NAME`) |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex de schema a incluir |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex de objeto a incluir |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex de schema a excluir |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex de objeto a excluir (ex.: `^UT_` para o framework) |
| `utplsql.coverage.htmlReport` | `false` | Grava `test-results/coverage.html` e oferece abrir/salvar após o run (PRD-108) |

> PRD-79: os escopos vão como binds ao `ut_runner.run` (`a_include_objects`,
> `a_exclude_objects` e as regex), que monta o `ut_coverage_options` internamente.
> O reporter de cobertura não recebe opções. Default preserva o XML anterior.

## Cobertura por declaração (PRD-48)

`src/plsqlDeclarations.ts` (puro, sem `vscode`). Deriva cobertura por
`PROCEDURE`/`FUNCTION` a partir do fonte local + hits de linha.

```typescript
interface PlsqlDeclaration {
  name: string;
  line: number; // linha 0-based da declaração
}

interface PlsqlDeclarationCoverage extends PlsqlDeclaration {
  executed: boolean;
}

function parsePlsqlDeclarations(text: string): PlsqlDeclaration[]
function deriveDeclarationCoverage(
  text: string,
  fileLines: { line: number; hits: number }[],
): PlsqlDeclarationCoverage[]
```

- `parsePlsqlDeclarations` mascara strings e comentários (preservando quebras
  de linha) e extrai `PROCEDURE`/`FUNCTION` — ignora `MEMBER PROCEDURE/FUNCTION`
- `deriveDeclarationCoverage` agrega os hits por escopo: da declaração até a
  próxima (ou fim do arquivo); `executed = true` se qualquer linha do escopo
  tem hits > 0
- `applyCoverageFromXml` (src/results.ts) usa o índice de fontes por run
  (`buildCoverageSourceIndex`), lê o fonte com `await fs.promises.readFile(uri.fsPath, 'utf-8')`
  e emite `vscode.DeclarationCoverage` junto dos `StatementCoverage`:

```typescript
const srcText = await fs.promises.readFile(uri.fsPath, 'utf-8');
const declarations = deriveDeclarationCoverage(srcText, f.lines);
for (const d of declarations) {
  details.push(
    new vscode.DeclarationCoverage(d.name, d.executed, new vscode.Position(d.line, 0)),
  );
}
```

- Arquivo ilegível → fallback silencioso (só `StatementCoverage`)
- Não há cobertura de branch de fluxo: o reporter pode emitir `branch="true"` e
  `condition-coverage="N% (cobertos/total)"` para **blocos parcialmente
  cobertos**, mas os totais de branch são hardcoded em zero e não há identidade
  por ramo. A extensão publica `StatementCoverage`/`DeclarationCoverage` e não
  mapeia esses dados para `BranchCoverage` (limitação da PRD-60).
  <!-- prd:PRD-60 -->

## Cobertura de views (PRD-12)

`src/viewCoverage.ts` (vscode-dependente). Rastreia views executadas durante o
run via `V$SQL` e emite cobertura booleana. Controlado pelo setting
`utplsql.sqlCoverageEnabled` (bool, default `false`).

```typescript
interface SqlCoverageOptions {
  connection: string;
  roots: string[];                          // fsPath das raízes em execução (PRD-57)
  sourcePath: string;
  run: vscode.TestRun;
  state: TestStateManager;
  folders?: readonly vscode.WorkspaceFolder[];
}

async function applySqlCoverage(options: SqlCoverageOptions): Promise<void>
```

Funções puras (testáveis por unidade):

```typescript
function matchExecutedViews(sqlTexts: string[], viewFiles: ViewFile[]): boolean[]
function viewNameFromPath(filePath: string): string; // "views/foo.sql" → "FOO"
function discoverViewFiles(root: string, sourcePath: string): string[];
```

- Descobre arquivos `views/*.sql` sob `<root>/<sourcePath>/views/` (recursivo) —
  chamado uma vez por raiz em execução no multi-root (PRD-57)
- Consulta `V$SQL` (`command_type = 3 AND executions > 0 AND parsing_schema_name =
  :owner`, restrito ao **usuário da conexão**) e faz match
  word-boundary do nome da view em qualquer `SQL_TEXT`
- `utplsql.coverageOwner`, `coverage.schemes` e include/exclude valem para os
  objetos PL/SQL, **não** para as views
- Executada = 100%, não executada = 0%
- **Best-effort**: o run não é abortado; sem `oracledb`/conexão é silencioso,
  mas acesso negado a `V$SQL` ou timeout emite `viewCoverage.vsqlDenied` com o
  grant necessário
- `callTimeout` de 5s durante a query; a conexão é devolvida ao pool no fim

### Grants

```sql
-- Acesso de leitura ao V$SQL para rastrear views executadas
GRANT SELECT ON SYS.V_$SQL TO <schema>;
```

## Conexões

<!-- brain:auto:start:conexoes -->
- 📐 Regras: [[BR-COB-001 - Cobertura Oracle exige GRANT EXECUTE ON SYS.DBMS_PROFILER|BR-COB-001]] · [[BR-COB-002 - resolveSourceUri tenta variantes de extensão e bloqueia path traversal|BR-COB-002]] · [[BR-COB-003 - Cobertura de views via V$SQL é opt-in e best-effort|BR-COB-003]] · [[BR-COB-008 - Relatorio HTML de cobertura abre no navegador sem segurar o TestRun|BR-COB-008]] · [[BR-EXEC-009 - Separação do XML de cobertura do XML JUnit no mesmo buffer|BR-EXEC-009]] · [[BR-EXEC-013 - Reporter de cobertura só entra se existir no banco|BR-EXEC-013]] · [[BR-COB-005 - XML Cobertura e cobertura por declaracao sao parseados de forma pura|BR-COB-005]]
- 🔗 [[ADR-008 - Cobertura a partir do Cobertura XML e VSQL]]
- ↩️ Referenciada por: [[Coverage]] · [[ENT-004 - Coverage|ENT-004]] · [[GLOSS-005 - Coverage owner|GLOSS-005]]
<!-- brain:auto:end -->
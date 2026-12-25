---
tipo: prd
id: PRD-157
aliases: [PRD-157]
status: proposed
titulo: "Validate Setup: diagnósticos de descoberta e quick-fix para NNE"
versao: "0.24.0"
versao_titulo: "0.24.0 - Segurança e distribuição"
data: "2026-12-13"
autor: "Gil Cleber Barboza"
verificado: "2026-12-13"
regras: []
docs: ["CHANGELOG", "wiki/Troubleshooting", "wiki/FAQ"]
tags: [prd]
---

# PRD-157 - Validate Setup: diagnósticos de descoberta e quick-fix para NNE

| Campo | Valor |
|---|---|
| Autor | Gil Cleber Barboza |
| Data | 2026-12-13 |
| Componente | Extensão `paneb.vscode-utplsql` (setup diagnostics / Problems, descoberta) |
| Versão alvo | 0.24.0 (onda de segurança e distribuição) |
| Arquivos afetados | `src/quickfix.ts`, `src/errors.ts`, `src/languageIdentity.ts` (reuso), `src/suiteParser.ts` (reuso), `src/test/vscode-stub.ts`, `src/i18n/locales/{en,pt-br}.ts`, `src/test/unit/{quickfix,errors}.test.ts`, `CHANGELOG.md` |
| Esforço estimado | 1 dia |
| Complexidade | Baixa-Média |
| Relaciona-se a | PRD-68 (compilation diagnostics), PRD-70 (thick mode/NNE), PRD-109 (language identity), PRD-131 (discovery resilience), BR-DISC-002 |

## 1. Resumo

O "Validate setup" hoje cobre infraestrutura — conexão, versão do utPLSQL,
objetos inválidos, inicialização thick — mas não cobre a causa nº 1 de
"meus testes não aparecem": a **descoberta**. Workspace sem nenhum arquivo nos
padrões, `.pks` sem `%suite` ou `sourcePath` do perfil apontando para pasta
inexistente passam despercebidos. Esta PRD adiciona diagnósticos de
descoberta ao `validateSetup` e detecta o erro típico de banco com NNE
(`ORA-12660`/`NJS-500`), que hoje vira um genérico "falha ao conectar",
oferecendo o caminho para o modo thick.

## 2. Contexto e problema

- A dúvida nº 1 do FAQ é "meus testes não aparecem". As causas estão todas do
  lado da configuração/descoberta (`includePatterns`, language IDs,
  anotações no `.pks`, `sourcePath`), mas `SetupValidator.validateOnActivation`
  só emite: falha de init thick, `UTPLSQL_BAD_CONN`, `UTPLSQL_OLD_VERSION` —
  e o `validateUtplsqlInstall` cobre objetos inválidos do UT3
  (`src/quickfix.ts`, `src/commands/utility.ts:21-39`). Nada olha o workspace.
- O erro NNE é só **documentado**: o Troubleshooting mapeia
  `ORA-12660`/`NJS-500` → "defina `oracleClientMode: thick`". Em runtime, o
  `catch` da conexão apenas loga em debug e publica o diagnóstico genérico
  (`src/quickfix.ts:95-106`), sem número do erro e sem sugestão. O helper
  `oracleErrorNumber` já existe em `src/errors.ts:110`, mas é privado e a
  classe de erros de conexão não inclui o 12660.
- A descoberta já tem todas as peças reutilizáveis: resolução de globs por
  `languageIdentity` (PRD-109), parse de anotações em `suiteParser.ts`
  (`parseSuiteText`, `RE_SUITE`) e os caminhos de `sourcePath` do
  config/perfil. Falta ligá-las ao diagnóstico sob demanda.

## 3. Objetivos / Não-objetivos

**Objetivos**

- `validateSetup` emitir diagnósticos de descoberta acionáveis no Problems
  (coleção `utplsql-setup` existente): padrões sem nenhum match, arquivos de
  suíte sem `%suite`, `sourcePath` efetivo inexistente.
- Detectar `ORA-12660`/`NJS-500` na conexão (ativação/validação **e** runs) e
  transformar o genérico em diagnóstico de NNE com quick-fix para as settings
  do cliente Oracle.
- Reutilizar as resoluções de descoberta existentes — nenhum segundo
  resolvedor de globs.
- Manter tudo sob demanda (`validateSetup`) e atrás do gate
  `utplsql.setupDiagnostics.enabled` já existente.

**Não-objetivos**

- Mudar a descoberta, o refresh ou a árvore de testes.
- Diagnosticar schemaPattern/save de settings a cada digitação (no máximo, a
  validação sob demanda cobre o que for barato).
- Trocar o modo do driver automaticamente: thick exige Instant Client e
  reload de janela — o quick-fix abre as settings, não aplica a troca cega.
- Rodar a validação de descoberta na ativação (custo de varredura em toda
  janela); ativação mantém só o que já existe + o caso NNE.

## 4. Requisitos

### RF1 - Diagnóstico de descoberta vazia

- No `validateSetup`, para cada workspace folder, resolver os globs efetivos
  (padrões de `includePatterns` do config/perfil ativo unidos aos globs de
  `buildLanguageGlobs`, como a descoberta faz) e contar matches com teto
  (ex.: primeiras 2.000 entradas via `vscode.workspace.findFiles`).
- Zero matches nos dois conjuntos ⇒ warning `UTPLSQL_DISCOVERY_EMPTY` com
  comando para abrir as settings de `utplsql.includePatterns`, informando a
  pasta afetada.
- Com matches, nenhum diagnóstico deste RF (o RF2 cuida do conteúdo).

### RF2 - Arquivos sem `%suite` e `sourcePath` inexistente

- Amostra dos matches `.pks`/`.pkb` (mesma amostra do RF1) é lida e passada
  por `parseSuiteText`: arquivo sem `%suite` recebe warning
  `UTPLSQL_SUITE_MISSING` no próprio URI (diagnóstico por arquivo, teto de
  ocorrências com resumo no Problems).
- O `sourcePath` efetivo (perfil ativo sobrescreve o global) resolvido contra
  o folder raiz: inexistente ⇒ warning `UTPLSQL_SOURCEPATH_MISSING` com
  comando para as settings. `sourcePath` vazio mantém o comportamento atual.

### RF3 - Detecção de NNE na validação

- Exportar `oracleErrorNumber` de `src/errors.ts` (hoje privado) para reuso.
- No `catch` de conexão do `validateOnActivation` (`src/quickfix.ts:95-107`),
  número `12660` ou mensagem com `NJS-500` ⇒ diagnóstico
  `UTPLSQL_NNE_THICK` (erro) com comando `workbench.action.openSettings` em
  `utplsql.oracleClientMode`, no mesmo padrão do quick-fix de init thick
  existente (`src/quickfix.ts:57-61`). Demais erros mantêm `UTPLSQL_BAD_CONN`.

### RF4 - Detecção de NNE nos runs

- `mapOracleError` passa a classificar o `12660` (e `NJS-500` na mensagem)
  numa classe de conexão com mensagem localizada específica de NNE — via
  chave i18n nova consumida por `formatUserError` — em vez do texto genérico
  de conexão com a string crua do driver.
- A mensagem cita o caminho: definir `utplsql.oracleClientMode` como `thick`
  (+ lib dir) e recarregar a janela.

### RF5 - i18n e stub

- Chaves novas em `en`/`pt-br` (mensagens e títulos de comando); demais
  locales pelo pipeline. `src/test/vscode-stub.ts` ganha `findFiles` mínimo
  para os testes unitários do validator.

**Não-funcionais**

- RNF1 - Validação de descoberta só sob demanda, com teto de arquivos lidos;
  `validateSetup` não pode virar varredura de workspace inteiro.
- RNF2 - Nenhuma conexão nova aberta para os diagnósticos de descoberta.
- RNF3 - Sem matches fora do esperado, nenhum diagnóstico novo (sem ruído no
  Problems de quem está configurado certo).
- RNF4 - Thresholds do `.c8rc`; `brain:ci`, `docs:check`, `docs:fidelity`
  verdes.

## 5. Solução proposta

1. Exportar `oracleErrorNumber` e mapear `12660`/`NJS-500` em `errors.ts`
   (classe de conexão com código estável próprio, se o padrão de
   `src/errors.ts` comportar).
2. Em `quickfix.ts`, novo método `validateDiscovery()` no `SetupValidator`
   chamado pelo `validateSetup` (`utility.ts`) junto dos atuais; reaproveita
   `applyDiagnostics`, a coleção `utplsql-setup` e o gate
   `setupDiagnosticsEnabled`.
3. Resolução de globs via `buildLanguageGlobs`/`languageIdentity` + padrões
   do config efetivo do folder/perfil; parse via `parseSuiteText`.
4. Caso NNE no `catch` de conexão da ativação/validação com o quick-fix de
   settings existente como molde.
5. i18n en/pt-br + export/apply; stub `findFiles` para testes.

## 6. Configuração

Nenhuma setting nova. Novos diagnósticos respeitam o gate existente
`utplsql.setupDiagnostics.enabled` e surgem no comando existente
**utPLSQL: Validate setup** (`utplsql.validateSetup`).

## 7. Plano de testes

- **Unitários**: `oracleErrorNumber` exportado (errorNum e mensagem
  `ORA-…`); mapeamento 12660/NJS-500 em `errors.test.ts`; validator com stub
  — workspace vazio gera `UTPLSQL_DISCOVERY_EMPTY`, `.pks` sem `%suite` gera
  `UTPLSQL_SUITE_MISSING` no URI, `sourcePath` inexistente gera
  `UTPLSQL_SOURCEPATH_MISSING`, workspace correto gera zero diagnósticos
  novos; falha de conexão simulada com 12660 gera `UTPLSQL_NNE_THICK` com o
  comando de settings, e erro comum segue `UTPLSQL_BAD_CONN`.
- **Integração**: workspace de fixture com `.pks` válido não ganha diagnósticos
  de descoberta; fixture vazia ganha. (Sem banco novo: o caso NNE é
  unitário/mockado, pois montar um banco com NNE no CI está fora do escopo.)
- **Manual**: workspace novo sem `.pks` → Validate setup aponta o problema;
  renomear `sourcePath` para pasta inexistente → warning com quick-fix.

## 8. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| `findFiles` caro em workspace gigante travar o validate | Teto de matches e de arquivos lidos (amostra); só sob demanda |
| Falso positivo em workspace legítimo sem suítes (ex.: só `.pkb`) | Globs incluem os padrões de linguagem resolvidos (PRD-109); warning, não erro |
| Ruído para quem usa multi-root com layouts distintos | Diagnóstico por folder afetado; zero matches só quando todos os conjuntos falham |
| Quick-fix de NNE prometer troca automática inviável | Comando abre as settings de modo/lib dir; mensagem cita o reload necessário |
| `NJS-500` como texto genérico do driver thin em outros casos | Exigir 12660 **ou** NJS-500 junto ao contexto de conexão; demais casos seguem `BAD_CONN` |

## 9. Rollout

- Release alvo: 0.24.0 (onda de segurança e distribuição).
- Diagnósticos novos só aparecem ao rodar Validate setup (RF1/RF2) ou em
  falha real de conexão/run (RF3/RF4).
- Entrada no `CHANGELOG.md` na conclusão, citando PRD-157.

## 10. Critérios de aceite

- Workspace sem arquivos nos padrões: Validate setup emite
  `UTPLSQL_DISCOVERY_EMPTY` com quick-fix para `includePatterns`.
- `.pks` sem `%suite` na amostra: `UTPLSQL_SUITE_MISSING` no URI do arquivo.
- `sourcePath` efetivo inexistente: `UTPLSQL_SOURCEPATH_MISSING`.
- Conexão falhando com `ORA-12660`/`NJS-500`: `UTPLSQL_NNE_THICK` na
  validação e mensagem específica de NNE nos runs; outros erros inalterados.
- Workspace correto: nenhum diagnóstico novo; validate continua rápido.
- `npm run compile`, `npm run lint`, `npm run test:unit`,
  `npm run test:coverage`, `npm run brain:ci`, `npm run docs:check` e
  `npm run docs:fidelity` verdes.

## 11. Questões em aberto

- O RF2 deve ler **todos** os `.pks` da amostra ou só os primeiros N (e
  qual N) para não pesar em monorepos grandes?
- O diagnóstico de descoberta vazia deve distinguir "padrão errado" de
  "workspace certo, sem suítes ainda" (só texto da mensagem) ou é sempre o
  mesmo warning?
- Vale expor os diagnósticos de descoberta também no refresh (contagem de
  suites = 0) ou o acionamento sob demanda basta?

## 12. Impacto no cérebro

Na conclusão, criar `BR-DISC-003` — "Validate Setup diagnostica a descoberta
do workspace e o erro NNE" — com `prds: ["PRD-157"]`, `implementacao:` em
`src/quickfix.ts` e `src/errors.ts`, e `testes:` em
`src/test/unit/quickfix.test.ts`/`src/test/unit/errors.test.ts`. Nenhuma
regra `SEC-*` nova.

## Impacto nas docs

- `CHANGELOG` — entrada da melhoria citando PRD-157.
- `wiki/Troubleshooting` — seção de "testes não aparecem" passando a citar o
  Validate Setup; caso NNE com o novo quick-fix (com
  `<!-- prd:PRD-157 -->`).
- `wiki/FAQ` — resposta da dúvida nº 1 apontando o diagnóstico novo (com
  `<!-- prd:PRD-157 -->`).

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - PRDs]]
- 🔗 PRDs relacionados: [[prd-68-restore-oracle-diagnostics-and-reporter|PRD-68]] · [[prd-70-thick-mode-nne|PRD-70]] · [[prd-109-language-identity|PRD-109]] · [[prd-131-discovery-resilience-cache|PRD-131]]
- 🔗 Mesma versão (0.24.0 - Segurança e distribuição): [[prd-153-ai-security-prompt-injection-data-egress|PRD-153]] · [[prd-154-ai-disclosure-provenance|PRD-154]] · [[prd-155-jev-review-packs-profiles|PRD-155]] · [[prd-156-guardrail-producao-perfis|PRD-156]] · [[prd-158-open-vsx-publish|PRD-158]]
- 🚀 ⬅️ release anterior: [[prd-149-performance-engineering-quality|PRD-149 (0.23.0)]] · ➡️ próxima release: [[prd-132-ux-execution-dryrun-jump|PRD-132 (0.25.0)]]
<!-- brain:auto:end -->

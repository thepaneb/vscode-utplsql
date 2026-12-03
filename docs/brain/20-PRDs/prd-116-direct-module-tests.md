---
tipo: prd
id: PRD-116
aliases: [PRD-116]
status: in-progress
titulo: "Testes diretos dos módulos sem cobertura dedicada"
versao: "0.23.0"
data: "2026-10-10"
autor: "Gil Cleber Barboza"
versao_titulo: "0.23.0 — Docs e qualidade residual"
verificado: 2026-12-03
regras: ["BR-QUAL-001", "BR-TEST-006"]
docs: ["CHANGELOG", "functional/10-development-tooling.md"]
tags: [prd]
---

# PRD-116 — Testes diretos dos módulos sem cobertura dedicada

| Campo | Valor |
|---|---|
| Autor | Gil Cleber Barboza |
| Data | 2026-10-10 |
| Componente | Extensão `paneb.vscode-utplsql` (testes) |
| Versão alvo | 0.23.0 |
| Arquivos afetados | `src/test/unit/annotation.test.ts` (novo), `src/test/unit/charset.test.ts` (novo), `src/test/unit/i18nLocales.test.ts` (novo), `src/test/unit/debugger.test.ts`, `src/debugger.ts`, `src/dbmsDebug.ts`, `src/types.ts`, `src/i18n/locales/index.ts` (barrel) |
| Esforço estimado | 0,5–1 dia |
| Complexidade | Baixa |
| Relaciona-se a | PRD-04 (expansão de testes), PRD-115 (split do i18n) |

## 1. Resumo

Quatro módulos de produção **não têm teste direto** próprio: `annotation.ts`,
`charset.ts`, `src/i18n/locales/index.ts` (barrel dos catálogos) e `types.ts`. Os
três primeiros têm lógica pura (não apenas dados/tipos) e hoje são exercitados só
de forma indireta; `types.ts` é só de tipos (não testável em runtime). Esta PRD
**adiciona testes diretos** aos três primeiros e **documenta** por que `types.ts`
não recebe teste.

## 2. Contexto e problema

- `annotation.ts` (`findAnnotationAtLine`) é a base de *Run at Cursor*/variantes
  de debug (PRD-53); erros de borda (cursor antes do `%suite`, annotation
  inválida, CRLF) não têm teste focado.
- `charset.ts` (`decodeBytes`) decide o encoding usado ao ler scripts; a lógica de
  BOM e a diferença `latin1` × `windows-1252` merecem casos explícitos.
- O barrel `src/i18n/locales/index.ts` é dado, mas a **paridade de chaves** e a
  ausência de chaves órfãs são invariantes que um teste direto de catálogo torna
  visíveis (hoje o `i18n.test.ts` cobre indiretamente).
- `types.ts` é *type-only*: não tem comportamento para testar em runtime.

## 3. Objetivos / Não-objetivos

**Objetivos**
- Testes unitários diretos para `annotation.ts`, `charset.ts` e para os
  invariantes dos catálogos em `src/i18n/locales/index.ts`.
- Registrar oficialmente `types.ts` como não-testável (exceção justificada).

**Não-objetivos**
- Reescrever os módulos ou mudar seu comportamento (só testar o atual).
- Atingir "cobertura 100% de arquivos por teste dedicado" como meta cega — a
  decisão é por valor de risco, não por métrica.

## 4. Requisitos

### RF1 — `annotation.ts`

- Casos: cursor na linha do `%suite`; entre `%suite` e um `%test`; na linha do
  `%test`; antes do primeiro annotation (→ `undefined`); texto sem annotations;
  múltiplas tests escolhe a de maior `line ≤ cursor`.

### RF2 — `charset.ts`

- Casos: `utf8` com e sem BOM; `latin1` (byte 0xE9 → `é`; BOM não removido);
  `win1252` (0x80 → `€`, distinto de latin1); charset ausente/inválido → `utf8`.

### RF3 — `extractParamNames` do debugger

- Parser de parênteses balanceados: vírgula em tipo/default (`NUMBER(10,2)`,
  `DEFAULT fn(a, b)`) não pode quebrar a lista de parâmetros.
- Testes com tipos compostos, defaults e nomes citados.

### RF4 — `checkDebugAccess`

- Reconhecer grants de `DBMS_DEBUG` via role custom (`session_privs`/
  `role_tab_privs`), não só DBA/PDB_DBA; manter o caminho direto atual.

### RF5 — `src/i18n/locales/index.ts` (barrel)

- Invariantes dos catálogos: todo locale tem **todas** as chaves do `pt-BR`
  (sem chaves órfãs), todos os valores são strings não vazias, e o conjunto de
  locales é o esperado.
- Consolidar/evitar duplicação com o `i18n.test.ts` (referência cruzada, sem
  repetir toda a matriz).

**Não-funcionais**
- RNF1 — Testes puros (`node --test`), sem `vscode`/banco.
- RNF2 — Cobertura dos três módulos igual ou maior; thresholds mantidos.
- RNF3 — `types.ts` documentado como isento (comentário/nota), sem teste vazio.

## 5. Solução proposta

- Adicionar três arquivos de teste unitário puros, no estilo dos existentes.
- Para o barrel `src/i18n/locales/index.ts`, escrever um teste de paridade
  parametrizado (24 locales alimentam a mesma bateria de asserções), evitando
  código repetitivo.

## 6. Configuração

Nenhuma.

## 7. Plano de testes

- **Unitários**: os novos `annotation.test.ts`, `charset.test.ts`,
  `i18nLocales.test.ts`.
- **Cobertura**: `npm run test:coverage` mantendo os thresholds; conferir que
  `annotation`/`charset` sobem de cobertura direta.
- **Manual**: nenhum (puro).

## 8. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Duplicar cobertura já exercitada | Focar em bordas não cobertas; manter o `i18n.test.ts` como está |
| Teste de paridade frágil a novo locale | Parametrizar; o teste passa a valer para o locale novo automaticamente |
| `types.ts` "sem teste" parecer dívida | Registrar a justificativa explicitamente na seção de aceite |

## 9. Rollout

- **0.23.0** ("Docs e qualidade residual"); sem impacto no runtime.

## 10. Critérios de aceite

- `annotation.ts`, `charset.ts` e `src/i18n/locales/index.ts` com teste direto e
  verde.
- `types.ts` documentado como isento (type-only), sem teste artificial.
- Cobertura ≥ thresholds.

## 11. Questões em aberto

- Vale um teste de paridade compartilhado (helper) entre `i18n` e
  `i18n/locales` em vez de dois testes?
- Incluir `package.nls.*.json` no teste de paridade (manifesto VSCode)?

## 12. Impacto no cérebro

Regras:

- [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]]
  — cobre RF1, RF2, RF5, RNF1 e RNF3 (`implementacao:` + `testes:`).
- [[BR-QUAL-001 - Thresholds de cobertura (c8) sao globais e bloqueiam o CI|BR-QUAL-001]]
  — RNF2 (thresholds globais) passa a citar a PRD-116.

RF3 (`extractParamNames`) e RF4 (`checkDebugAccess`) são cobertos por testes em
`debugger.test.ts`/`dbmsDebug.test.ts`, sem regra de comportamento nova.
RNFs sem regra: nenhuma.

## Impacto nas docs

`functional/10-development-tooling.md` documenta a política de teste direto e a
isenção de módulos type-only. A entrada do `CHANGELOG.md` entra no release da
0.23.0, junto com o bump de versão.

<!-- prd:PRD-116 -->

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - PRDs]]
- 📐 Regras: [[BR-QUAL-001 - Thresholds de cobertura (c8) sao globais e bloqueiam o CI|BR-QUAL-001]] · [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]]
- 🔗 PRDs relacionados: [[prd-04-expand-tests|PRD-04]] · [[prd-53-debug-test-variants|PRD-53]] · [[prd-115-split-i18n-locales|PRD-115]]
- 🔗 Mesma versão (0.23.0): [[prd-97-doc-no-site|PRD-97]] · [[prd-99-brain-reuse|PRD-99]] · [[prd-112-error-handling-audit|PRD-112]] · [[prd-117-split-script-property-tests|PRD-117]] · [[prd-126-branch-coverage-cli-tests|PRD-126]]
- 🎯 RF1 — `annotation.ts` → [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]]
- 🎯 RF2 — `charset.ts` → [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]]
- 🎯 RF5 — `src/i18n/locales/index.ts` (barrel) → [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]]
- 🎯 RNF1 — Testes puros (`node --test`), sem `vscode`/banco. → [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]]
- 🎯 RNF2 — Cobertura dos três módulos igual ou maior; thresholds mantidos. → [[BR-QUAL-001 - Thresholds de cobertura (c8) sao globais e bloqueiam o CI|BR-QUAL-001]]
- 🎯 RNF3 — `types.ts` documentado como isento (comentário/nota), sem teste vazio. → [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]]
- 🚀 ⬅️ release anterior: [[prd-115-split-i18n-locales|PRD-115 (0.22.0)]] · ➡️ próxima release: [[prd-121-auditable-package-sourcemap|PRD-121 (0.24.0)]]
<!-- brain:auto:end -->

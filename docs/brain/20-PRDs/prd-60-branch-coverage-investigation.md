---
tipo: prd
id: PRD-60
aliases: [PRD-60]
status: in-progress
titulo: "Cobertura de branch (investigação de viabilidade)"
versao: "0.23.0"
data: "2026-09-06"
autor: "Gil Cleber Barboza"
versao_titulo: "0.23.0 — Qualidade e performance"
verificado: 2026-12-03
regras: ["BR-COB-005"]
docs: ["CHANGELOG", "README", "functional/04-code-coverage.md", "wiki/Coverage.md"]
tags: [prd]
---

# PRD-60 — Cobertura de branch (investigação de viabilidade)

> **Alocada (2026-11-07):** entra na 0.23.0 (qualidade) como spike curto;
> se o Cobertura do utPLSQL não expuser branches, encerrar com a limitação
> documentada (RF3).

| Campo | Valor |
|---|---|
| Autor | Gil Cleber Barboza |
| Data | 2026-09-06 |
| Componente | Extensão `paneb.vscode-utplsql` |
| Versão alvo | 0.23.0 (investigação de qualidade) |
| Arquivos afetados | `src/cobertura.ts`, `src/results.ts`, `src/test/unit/cobertura.test.ts` |
| Esforço estimado | 0,5–1 dia (investigação) |
| Complexidade | Alta (depende do framework) |

## 1. Resumo

Investigar se o utPLSQL (via `ut_coverage_cobertura_reporter`) expõe dados de
branch e, em caso positivo, mapeá-los para `vscode.BranchCoverage`. Python e
C# reportam branch coverage. PL/SQL cobre por *bloco*, não por linha/ramo — a
viabilidade é incerta e depende do que o reporter emite.

## 2. Contexto e problema

A cobertura atual é `StatementCoverage`/`DeclarationCoverage`
(`results.ts:172-186`). O VSCode suporta `BranchCoverage` (pares de linha+ramo
com hits), mas o Cobertura XML do utPLSQL historicamente não emite atributo
`branch`. Antes de qualquer implementação, é preciso confirmar o formato real.

## 3. Objetivos / Não-objetivos

**Objetivos**
- Levantar o schema do Cobertura XML do utPLSQL (existe `branch`/`branches`?).
- Prototipar o parse caso exista.
- Documentar o resultado (viável / não viável) e o caminho.

**Não-objetivos**
- Implementar branch coverage completo nesta PRD.
- Alterar o framework utPLSQL no banco.

## 4. Requisitos

### RF1 — Evidência do formato

Coletar um Cobertura XML real (fixture de integração, PRD-13/15) e verificar a
presença de metadados de branch.

### RF2 — Protótipo condicional

Se o XML contiver branches, estender `parseCobertura` (`cobertura.ts`) para
extraí-los e `applyCoverageFromXml` para emitir `vscode.BranchCoverage`.

### RF3 — Registro de decisão

Se não houver dados de branch, registrar a limitação no README e encerrar a
investigação sem implementação (evitar Speculative Generality).

**Não-funcionais**
- RNF1 — Não quebrar o parse atual de linha/declaração.

## 5. Solução proposta

Spike: inspecionar `cobertura.ts` + uma fixture real; produzir um pequeno
relatório de viabilidade e, se viável, um PRD de implementação subsequente.
Resultado: o reporter emite metadados de **bloco**, não de ramo; a decisão é
**não implementar** `BranchCoverage` e documentar a limitação (Anexo A).

## 6. Configuração

Nenhuma.

## 7. Plano de testes

- **Investigação**: fixture real de cobertura → presença/ausência de branch.
- **Se viável**: unitário do parse de `BranchCoverage`.

## 8. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Framework emite metadados de bloco, não branch de fluxo | Encerrar como não viável para `BranchCoverage`, documentar a limitação. |
| Mudar de escopo para "exibir cobertura de bloco" | Manter foco: só investigar branch; block coverage seria outra PRD/UX. |

## 9. Rollout

- Sem release de feature se não viável (apenas documentação na 0.23.0).
- O caminho de block coverage, se desejado no futuro, exige PRD/UX própria; não
  será apresentado como branch de fluxo.

## 10. Critérios de aceite

- Relatório de viabilidade com evidência do Cobertura XML.
- Decisão registrada no README (se não viável) ou PRD filha (se viável).
- `npm test` continua passando (nenhuma regressão).

## 11. Questões em aberto (resolvidas)

- O `ut_coverage_cobertura_reporter` emite `branch="true"`/`covered`? **Em parte:
  emite `branch="true"` + `condition-coverage="N% (c/t)"` quando há bloco
  parcialmente coberto**, mas derivado de `DBMS_PLSQL_CODE_COVERAGE` (blocos),
  sem identidade por ramo; os totais `branches-covered/valid` são hardcoded em
  zero. Não é branch de fluxo (Anexo A).
- DBMS_PLSQL_CODE_COVERAGE expõe blocos (não branches) — expectativa alinhada;
  a cobertura parcial de bloco não é branch.

## Anexo A — Resultado da investigação (2026-12-03)

### Evidência upstream

Fonte oficial (`utPLSQL/utPLSQL`, branch `develop`, consultada em 2026-12-03):

- `source/reporters/ut_coverage_cobertura_reporter.tpb` monta a linha assim:

  ```xml
  <line number="4" hits="3" branch="true" condition-coverage="67% (2/3)"/>
  <line number="6" hits="0" branch="false"/>
  ```

  O `branch="true"` aparece quando
  `covered_blocks < no_blocks`; os números vêm de
  `DBMS_PLSQL_CODE_COVERAGE` (**blocos**), não de ramos de fluxo.
- O cabeçalho/`<package>`/`<class>` usa `branch-rate="0.0"` e
  `branches-covered="0" branches-valid="0"` — os totais de branch do relatório
  **não** são confiáveis; o único dado por linha é o `condition-coverage`, que
  representa **blocos**, não ramos.
- O teste oficial `test/ut3_user/reporters/test_coverage/test_cov_cobertura_reporter.pkb`
  espera exatamente `<line number="4" hits="3" branch="true" condition-coverage="67% (2/3)"/>`.
- A documentação do reporter descreve “basic Cobertura … with line numbers” e a
  cobertura parcial como block coverage (DBMS_PLSQL_CODE_COVERAGE).

### Evidência local (Oracle 26ai Free, 2026-12-03)

- Container `oracle-data` / `FREEPDB1`, Oracle AI Database 26ai Free
  **23.26.2.0.0**. UT3 `v3.2.3.4508-develop`; UT3_DEVELOP/UT3_RELEASE
  `v3.2.4.4600-develop`.
- XML real de run anterior em UT3_DEVELOP:
  `<line number="4" hits="3" branch="true" condition-coverage="67% (2/3)"/>` e
  `<line number="6" hits="0" branch="false"/>`; o header segue
  `branch-rate="0.0" branches-covered="0" branches-valid="0"`.
- Em UT3 (v3.2.3) o run observado tinha apenas `branch="false"` (nenhum bloco
  parcial). O fonte do reporter é idêntico nos schemas e emite
  `condition-coverage` somente quando `covered_blocks < no_blocks`.

### Decisão

**Não viável para `BranchCoverage`**: os atributos são cobertura de **blocos
básicos**, não ramos; não há id/contagem por ramo, os totais são hardcoded em
zero e `branch="false"` não traz `c/(n)`. Mapear para `vscode.BranchCoverage`
seria enganoso. O comportamento atual (`StatementCoverage`/`DeclarationCoverage`)
permanece e a limitação fica documentada. Exibir “bloco parcial” seria uma
feature de UX separada, não branch coverage.

## 12. Impacto no cérebro

Nenhuma regra nova. [[BR-COB-005 - XML Cobertura e cobertura por declaracao sao parseados de forma pura|BR-COB-005]]
foi atualizada com a limitação (o reporter emite metadados de bloco; o parser
ignora e `BranchCoverage` não é publicado) e cita a PRD-60.

RNFs sem regra: RNF1 (parse atual de linha/declaração não regride — suíte
existente).

## Impacto nas docs

README (Known limitations), `functional/04-code-coverage.md` e
`wiki/Coverage.md` registram a limitação. A entrada do CHANGELOG entra no
release da 0.23.0.

<!-- prd:PRD-60 -->

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - PRDs]]
- 📐 Regras: [[BR-COB-005 - XML Cobertura e cobertura por declaracao sao parseados de forma pura|BR-COB-005]]
- 🔗 PRDs relacionados: [[prd-13-oracle-infra|PRD-13]]
- 🎯 RF3 — Registro de decisão → [[BR-COB-005 - XML Cobertura e cobertura por declaracao sao parseados de forma pura|BR-COB-005]]
- 🚀 ⬅️ release anterior: [[prd-115-split-i18n-locales|PRD-115 (0.22.0)]] · ➡️ próxima release: [[prd-121-auditable-package-sourcemap|PRD-121 (0.24.0)]]
<!-- brain:auto:end -->

---
id: BR-QUAL-001
aliases: [BR-QUAL-001]
tipo: regra
titulo: Thresholds de cobertura (c8) são globais e bloqueiam o CI
dominio: qualidade
status: ativo
severidade: media
interno: true
fonte: codigo
verificado: 2026-11-04
implementacao: [".c8rc"]
testes: ["src/test/unit/scriptsSecurity.test.ts"]
relacionado: ["[[NFR-007 - Cobertura de testes TypeScript]]", "[[TPL-C8 - c8 (cobertura TypeScript)]]", "[[DEP-c8]]"]
requisitos: ["PRD-110/RNF2", "PRD-114/RNF2", "PRD-116/RNF2", "PRD-117/RNF2", "PRD-126/RNF4"]
prds: ["PRD-116", "PRD-117", "PRD-126"]
tags: ["qualidade"]
---
## Enunciado

Se `npm run test:coverage` roda, então o c8 exige, **globalmente**: 97% lines, 97%
statements, **94% branches** e 98% functions; abaixo disso o processo sai com erro
e o CI falha. A cobertura é medida com source maps; não se adiciona
`/* c8 ignore */` para mascarar o gate (PRD-126 RNF4).

O branches 94 é o ratchet da PRD-126 (estava 93). Linhas/statements ficam em 97
porque a margem para 98 era 0,25 p.p. (<0,5) no fechamento da PRD. Scripts de
gate não importados por teste (`brain-gaps`, `docs-check`, `version-check`) ficam
**excluídos explicitamente** no `.c8rc`; `sync-prds` entra no lcov pela importação
de `getRepo` em `scriptsSecurity.test.ts`.

## Pré-condições

`.c8rc` com `check-coverage: true`; execução via `c8 node --test` (sem `spawnSync`,
que bloquearia a instrumentação).

## Exceções

Sem `per-file`; exclui `out/test/**` e `src/test/**`. Branches tem folga menor
(94%) que as demais métricas.

## Justificativa

Protege os módulos puros/canônicos de refatorações (ver NFR-007). O Codecov
acompanha o alvo de projeto (97%).

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Regras]]
- 📄 PRDs: [[prd-116-direct-module-tests|PRD-116]] · [[prd-117-split-script-property-tests|PRD-117]] · [[prd-126-branch-coverage-cli-tests|PRD-126]]
- 🎯 Requisitos: [[prd-110-defensive-hardening|PRD-110 RNF2]] · [[prd-114-vscode-stub-modernization|PRD-114 RNF2]] · [[prd-116-direct-module-tests|PRD-116 RNF2]] · [[prd-117-split-script-property-tests|PRD-117 RNF2]] · [[prd-126-branch-coverage-cli-tests|PRD-126 RNF4]]
- 🧩 Código: [[COD - .c8rc]]
- 🧪 Testes: [[TST - scriptsSecurity.test.ts]]
- 🔗 [[NFR-007 - Cobertura de testes TypeScript]] · [[TPL-C8 - c8 (cobertura TypeScript)]] · [[DEP-c8]]
- ↩️ Referenciada por: [[10-development-tooling]] · [[BR-PERF-001 - Bundle tem budget de tamanho no CI|BR-PERF-001]] · [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]] · [[BR-TEST-007 - O parser de scripts e validado por testes de propriedade|BR-TEST-007]] · [[Contributing]] · [[DEP-c8]] · [[TPL-C8 - c8 (cobertura TypeScript)|TPL-C8]] · [[prd-116-direct-module-tests|PRD-116]] · [[prd-117-split-script-property-tests|PRD-117]] · [[prd-126-branch-coverage-cli-tests|PRD-126]]
<!-- brain:auto:end -->

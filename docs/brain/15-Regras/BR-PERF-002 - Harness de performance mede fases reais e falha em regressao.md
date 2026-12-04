---
id: BR-PERF-002
aliases: [BR-PERF-002]
tipo: regra
titulo: Harness de performance mede fases reais e falha em regressao
dominio: performance
status: ativo
severidade: media
interno: true
fonte: prd
verificado: 2026-12-04
implementacao: ["src/test/perf/perfHarness.test.ts", "src/test/perf/perfFixture.ts", "src/test/perf/support/cli.ts", "src/test/perf/perf-baseline.json", "scripts/perf-budget.cjs", "scripts/perf-run.sh", ".github/workflows/performance.yml"]
testes: ["src/test/unit/perfBudget.test.ts", "src/test/unit/perfFixture.test.ts"]
prds: ["PRD-149"]
requisitos: ["PRD-149/RF1"]
tags: [performance, ci]
---

## Enunciado

O harness de performance gera uma fixture determinística no banco, roda o caminho
real do `executeRunOracle` (pool, reporters, poll e parse) e mede as fases
`discovery`, `buildTree`, `run`, `poll` e `parseXml` pelo `perfProbe`. O
`scripts/perf-budget.cjs` normaliza cada fase por suite/teste, compara com
`src/test/perf/perf-baseline.json` e falha quando o `max` excede o budget com a
tolerância versionada (3x). O `scripts/perf-run.sh` limpa o JSONL, gera a
fixture, roda o host de teste e executa o check; o workflow `Performance` roda
esse script no Oracle 23ai Free.

## Pré-condições

A fixture é criada no schema da conexão (`UTPLSQL_CONN`) pelo
`npm run perf:generate`; o gerador usa `--%suite`/`--%test` com as linhas em
branco exigidas pelo parser de annotations e faz `purge_cache` +
`rebuild_annotation_cache` após criar/remover os packages.

## Exceções

Os números locais (Oracle 26ai, utPLSQL develop) servem para regressão, não para
comparar com o CI (Oracle 23ai Free). O baseline é por unidade (suite/teste) e a
tolerância absorve a diferença de ambiente; `parseXml` é a fase mais sensível.

## Justificativa

O harness anterior media `ut.run` direto e registrava `poll` como zero, então uma
regressão no caminho real do runner não era detectada. A fixture também não era
descoberta pelo utPLSQL (annotations sem a linha em branco e cache não
reconstruído), o que mascarava a escala no workflow.

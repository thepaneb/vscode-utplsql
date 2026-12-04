---
id: BR-EXEC-001
aliases: [BR-EXEC-001]
tipo: regra
titulo: Execução usa duas conexões dedicadas (conn1 runner, conn2 poll)
dominio: execucao
status: ativo
severidade: critica
fonte: codigo
verificado: 2026-12-04
implementacao: ["src/oraclePool.ts:71", "src/oraclePool.ts:198", "src/oraclePool.ts:204", "src/oracleRunner.ts:617"]
testes: ["src/test/unit/oracleRunner.test.ts:485", "src/test/unit/oracleRunner.test.ts:502"]
prds: ["PRD-11"]
requisitos: ["PRD-11/RF3"]
tags: ["execucao"]
---
## Enunciado

Se uma execução Oracle inicia, então são adquiridas exatamente duas conexões: conn1 executa ut_runner.run (chamada bloqueante) enquanto conn2 consulta o buffer de saída em paralelo.

## Pré-condições

oracledb disponível e connection string válida; chamado por executeRunOracle.

## Exceções

Preferência por pool (ensurePool); se o pool não puder ser criado, cai para oracledb.getConnection (raw) duas vezes.

## Justificativa

O ut_runner.run bloqueia a sessão até o fim dos testes; uma segunda sessão é necessária para ler o buffer em tempo real sem esperar o término.

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Regras]]
- 📄 PRDs: [[prd-11-streaming-results|PRD-11]]
- 🎯 Requisitos: [[prd-11-streaming-results|PRD-11 RF3]]
- 🧩 Código: [[COD - oraclePool.ts]] · [[COD - oracleRunner.ts]]
- 🧪 Testes: [[TST - oracleRunner.test.ts]]
- ↩️ Referenciada por: [[02-test-execution]] · [[ADR-001 - Execucao via Oracle direto|ADR-001]] · [[DEP-oracledb - node-oracledb|DEP-oracledb]] · [[ENT-001 - Run|ENT-001]] · [[Oracle-direct-execution]] · [[TPL-ORACLEDB - node-oracledb|TPL-ORACLEDB]] · [[prd-11-streaming-results|PRD-11]]
<!-- brain:auto:end -->

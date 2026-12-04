---
id: BR-EXEC-007
aliases: [BR-EXEC-007]
tipo: regra
titulo: Poll adaptativo do buffer por message_id incremental
dominio: execucao
status: ativo
severidade: critica
fonte: codigo
verificado: 2026-12-04
implementacao: ["src/oraclePoll.ts:30", "src/oraclePoll.ts:60"]
testes: ["src/test/unit/oraclePoll.test.ts", "src/test/unit/oracleRunner.test.ts", "src/test/integration/tagsStreamingE2E.test.ts"]
prds: ["PRD-11", "PRD-149"]
requisitos: ["PRD-11/RF3", "PRD-76/RNF2", "PRD-149/RF2"]
tags: ["execucao"]
---
## Enunciado

Se o run ainda não terminou, então conn2 executa SELECT message_id, text, is_finished FROM <schema>UT_OUTPUT_BUFFER_TMP WHERE message_id > :last ORDER BY message_id. A primeira consulta é imediata; enquanto não chega texto, o intervalo dobra (50→100→200→400→500 ms, teto de 500 ms); ao chegar texto, volta ao intervalo base de 50 ms. O loop avança lastMsgId; erro no poll é ignorado e linhas com TEXT nulo são puladas.

## Pré-condições

Loop principal ativo com conn1 ainda executando o ut_runner.run.

## Exceções

Exceção do SELECT em conn2 é engolida em log debug (ex.: conn1 ainda não escreveu); o loop continua até done. O intervalo base/máximo pode ser ajustado nos testes via `intervalMs`, mas não há setting de usuário nesta versão.

## Justificativa

Streaming em tempo real sem bloquear, com menos consultas em runs longos; falhas transitórias do buffer não abortam a execução.

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Regras]]
- 📄 PRDs: [[prd-11-streaming-results|PRD-11]] · [[prd-149-performance-engineering-quality|PRD-149]]
- 🎯 Requisitos: [[prd-11-streaming-results|PRD-11 RF3]] · [[prd-76-reporter-export|PRD-76 RNF2]] · [[prd-149-performance-engineering-quality|PRD-149 RF2]]
- 🧩 Código: [[COD - oraclePoll.ts]]
- 🧪 Testes: [[TST - oraclePoll.test.ts]] · [[TST - oracleRunner.test.ts]] · [[TST - tagsStreamingE2E.test.ts]]
- ↩️ Referenciada por: [[02-test-execution]] · [[NFR-004 - Latência do streaming|NFR-004]] · [[Oracle-direct-execution]] · [[prd-11-streaming-results|PRD-11]] · [[prd-149-performance-engineering-quality|PRD-149]]
<!-- brain:auto:end -->

---
id: NFR-004
aliases: [NFR-004]
tipo: nfr
titulo: "Latência do streaming"
dominio: desempenho
status: ativo
verificado: 2026-12-04
implementacao: ["src/oraclePoll.ts"]
testes: []
regras: ["BR-EXEC-007", "BR-UI-005"]
relacionado: ["[[ADR-001 - Execucao via Oracle direto]]", "[[PAT-004 - Streaming por poll incremental de buffer]]", "[[MOC - Oracle]]"]
requisitos: ["PRD-11/RNF3"]
tags: ["desempenho"]
---
## Requisito

Saída de documentação em tempo real com poll adaptativo de 50→500 ms (primeira
consulta imediata); throttle de 200 ms na status bar.

## Justificativa

Feedback incremental sem sobrecarregar o banco.

## Verificação

`oraclePoll.ts` (loop de poll adaptativo), `statusBar.ts`.

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - NFR]]
- 📐 Regras: [[BR-EXEC-007 - Poll adaptativo do buffer por message_id incremental|BR-EXEC-007]] · [[BR-UI-005 - Status bar - gating por setting, throttle de 200ms e ícone por falha-erro|BR-UI-005]]
- 🎯 Requisitos: [[prd-11-streaming-results|PRD-11 RNF3]]
- 🧩 Código: [[COD - oraclePoll.ts]]
- 🔗 [[ADR-001 - Execucao via Oracle direto]] · [[PAT-004 - Streaming por poll incremental de buffer]] · [[MOC - Oracle]]
- ↩️ Referenciada por: [[02-test-execution]]
<!-- brain:auto:end -->

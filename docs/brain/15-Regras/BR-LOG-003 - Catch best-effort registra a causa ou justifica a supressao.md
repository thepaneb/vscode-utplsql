---
id: BR-LOG-003
aliases: [BR-LOG-003]
tipo: regra
titulo: Catch best-effort registra a causa ou justifica a supressão
dominio: logging
status: ativo
severidade: baixa
fonte: codigo
verificado: 2026-12-03
implementacao: ["src/logger.ts", "src/dbSourceProvider.ts", "src/dbmsDebug.ts", "src/debugger.ts", "src/viewCoverage.ts", "src/extension.ts", "src/autoRun.ts", "scripts/audit-catches.cjs"]
testes: ["src/test/unit/catchConvention.test.ts", "src/test/unit/dbmsDebug.test.ts", "src/test/unit/debugger.test.ts"]
prds: ["PRD-112"]
requisitos: ["PRD-112/RF1", "PRD-112/RF2", "PRD-112/RF3", "PRD-112/RNF3"]
relacionado: ["BR-LOG-001", "BR-LOG-002", "BR-CONN-020"]
tags: [logging, erros]
---

# BR-LOG-003 — Catch best-effort registra a causa ou justifica a supressão

## Enunciado

Todo `catch` que **não relança** precisa deixar rastro no diagnóstico:

- falha best-effort → `logger.debug(<operação>: <o que falhou>, { error })`;
- degradação perceptível (cache, cobertura, conexão, driver) → `logger.warn`;
- supressão intencional e irrelevante (ex.: `stat` que define “arquivo não
  existe”) → **comentário imediato** dentro do bloco justificando a decisão.

`catch {}` mudo só é aceitável quando a falha é irrelevante para o usuário **e**
o custo de logar é maior que o benefício. O teste de convenção
`catchConvention.test.ts` varre `src/**` (sem `src/test`) e falha em qualquer
`catch` sem binding que não tenha log, `throw` ou comentário.

O inventário completo (arquivo:linha, função, binding, log/throw/comentário e
decisão) é gerado por `node scripts/audit-catches.cjs` (JSON com `--json`,
saída em arquivo com `--out`).

## Pré-condições

O erro precisa estar em escopo para virar contexto (`catch (e)`); quando o
runtime não expõe binding, use a mensagem da operação e um comentário.

## Exceções

- Falhas já reportadas ao usuário (`showErrorMessage`, OutputChannel do script,
  eventos DAP, `stderr` da CLI) podem ser justificadas por comentário; não é
  obrigatório duplicar em `logger`.
- Erros que carregam connection string passam por `redactConnection` antes de
  qualquer log (`BR-CONN-020`); `String(e)` cru é proibido nos módulos de
  conexão/debug.
- `logger` e `formatLogLine` não logam a própria falha de serialização: um
  comentário cobre o `catch` interno.

## Justificativa

Uma falha silenciosa em cache, watcher, descoberta ou cobertura se manifesta
como comportamento “estranho” sem pista no canal `utPLSQL`. O `debug` é
opt-in/gateado (`UTPLSQL_DEBUG=1`) e o `warn` fica reservado a degradação real,
então o custo de ruído é baixo e o ganho de suporte é alto. A convenção também
evita regressão: novos `catch {}` mudos falham no CI.

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Regras]]
- 📄 PRDs: [[prd-112-error-handling-audit|PRD-112]]
- 🎯 Requisitos: [[prd-112-error-handling-audit|PRD-112 RF1]] · [[prd-112-error-handling-audit|PRD-112 RF2]] · [[prd-112-error-handling-audit|PRD-112 RF3]] · [[prd-112-error-handling-audit|PRD-112 RNF3]]
- 🧩 Código: [[COD - logger.ts]] · [[COD - dbSourceProvider.ts]] · [[COD - dbmsDebug.ts]] · [[COD - debugger.ts]] · [[COD - viewCoverage.ts]] · [[COD - extension.ts]] · [[COD - autoRun.ts]] · [[COD - audit-catches.cjs]]
- 🧪 Testes: [[TST - catchConvention.test.ts]] · [[TST - dbmsDebug.test.ts]] · [[TST - debugger.test.ts]]
- 🔗 BR-LOG-001 · BR-LOG-002 · BR-CONN-020
- ↩️ Referenciada por: [[Troubleshooting]] · [[prd-112-error-handling-audit|PRD-112]]
<!-- brain:auto:end -->

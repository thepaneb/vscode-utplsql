---
id: BR-CONN-020
aliases: [BR-CONN-020]
tipo: regra
titulo: Credencial é redigida em todo log do ciclo de conexão
dominio: conexao
status: ativo
severidade: media
fonte: codigo
verificado: 2026-10-29
implementacao: ["src/redact.ts", "src/oracleRunner.ts", "src/runner.ts", "src/discovery.ts", "src/scriptRunner.ts", "src/connectionProfiles.ts", "src/debugger.ts", "src/dbmsDebug.ts", "src/dbSourceProvider.ts", "src/viewCoverage.ts", "scripts/db-matrix/run.sh", "scripts/create-pr.cjs", "scripts/create-release.cjs"]
testes: ["src/test/unit/redact.test.ts", "src/test/unit/connectionRedaction.test.ts", "src/test/unit/scriptsHardening.test.ts", "src/test/unit/dbmsDebug.test.ts", "src/test/unit/debugger.test.ts"]
prds: ["PRD-110", "PRD-112"]
requisitos: ["PRD-110/RF2", "PRD-110/RF3", "PRD-110/RNF3", "PRD-112/RF4", "PRD-112/RNF1"]
tags: ["conexao", "seguranca"]
---
## Enunciado

Nenhuma mensagem de erro/log do ciclo de conexão contém `user/password@host`: os
call sites aplicam `redactConnection(msg, connection)`, que substitui apenas a
ocorrência exata da connection conhecida pela versão mascarada (sem heurística
que corrompa o texto). Os scripts de desenvolvimento também não usam `eval`
sobre `--tests` e não imprimem a connection sem máscara.

O `debugger.ts` (aquisição, `initSession`, `unitLineOffset`, `readVariables` e
eventos DAP), o `DbmsDebugClient` (attach/continue/breakpoints/variáveis/grants)
e o `dbSourceProvider`/`viewCoverage` aplicam a mesma máscara; os testes
injetam uma connection com senha e verificam que ela não aparece no log/output.

## Pré-condições

Funções que recebem a connection string (`ensurePool`, `withOracleConnection`,
`findInvalidUt3Objects`, `discoverDbSuites`, `discoverSchemaFromDb`,
`executeRunOracle`, `runner`). Funções que só recebem uma conexão já aberta não
têm a senha em escopo.

## Exceções

Connection vazia ou sem senha: a mensagem fica intacta. O helper não usa regex
sobre a mensagem, então não altera textos legítimos que contenham `/` ou `@`.

## Justificativa

Cumprir a `SEC-008` e fechar o alerta `js/clear-text-logging` do CodeQL: a senha
nunca aparece em log, saída de run ou mensagem de erro (CWE-532).

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Regras]]
- 📄 PRDs: [[prd-110-defensive-hardening|PRD-110]] · [[prd-112-error-handling-audit|PRD-112]]
- 🎯 Requisitos: [[prd-110-defensive-hardening|PRD-110 RF2]] · [[prd-110-defensive-hardening|PRD-110 RF3]] · [[prd-110-defensive-hardening|PRD-110 RNF3]] · [[prd-112-error-handling-audit|PRD-112 RF4]] · [[prd-112-error-handling-audit|PRD-112 RNF1]]
- 🧩 Código: [[COD - redact.ts]] · [[COD - oracleRunner.ts]] · [[COD - runner.ts]] · [[COD - discovery.ts]] · [[COD - scriptRunner.ts]] · [[COD - connectionProfiles.ts]] · [[COD - debugger.ts]] · [[COD - dbmsDebug.ts]] · [[COD - dbSourceProvider.ts]] · [[COD - viewCoverage.ts]] · [[COD - run.sh]] · [[COD - create-pr.cjs]] · [[COD - create-release.cjs]]
- 🧪 Testes: [[TST - redact.test.ts]] · [[TST - connectionRedaction.test.ts]] · [[TST - scriptsHardening.test.ts]] · [[TST - dbmsDebug.test.ts]] · [[TST - debugger.test.ts]]
- ↩️ Referenciada por: [[Architecture]] · [[BR-LOG-003 - Catch best-effort registra a causa ou justifica a supressao|BR-LOG-003]] · [[prd-110-defensive-hardening|PRD-110]] · [[prd-112-error-handling-audit|PRD-112]]
<!-- brain:auto:end -->

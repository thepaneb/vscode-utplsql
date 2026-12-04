---
id: BR-ARCH-004
aliases: [BR-ARCH-004]
tipo: regra
titulo: Orquestrador separa conexao, pool e schema; scripts usam lib comum
dominio: arquitetura
status: ativo
severidade: media
interno: true
fonte: prd
verificado: 2026-12-04
implementacao: ["src/oracleRunner.ts", "src/oracleConnection.ts", "src/oraclePool.ts", "src/oracleSchema.ts", "scripts/lib/pkg.cjs", "scripts/lib/git.cjs"]
testes: ["src/test/unit/oraclePoolActivity.test.ts", "src/test/unit/scriptsLib.test.ts", "src/test/unit/brainScripts.test.ts", "src/test/unit/docsFidelity.test.ts"]
prds: ["PRD-149"]
requisitos: ["PRD-149/RF7"]
tags: [arquitetura, refactor]
---

## Enunciado

`oracleRunner.ts` fica com o **orquestrador** (`executeRunOracle`, `runAndPoll`,
compilação e erros) e reexporta a API pública histórica. As
responsabilidades extraídas vivem em módulos coesos:

- `oracleConnection.ts`: parse da connection string, usuário, TNS e versão
  mínima do utPLSQL;
- `oraclePool.ts`: pool, atividades, `ensurePool`/`close*` e aquisição das duas
  conexões do runner;
- `oracleSchema.ts`: descoberta do schema UT3, objetos inválidos, versão,
  reporters e cache de anotações.

Os CLIs usam `scripts/lib/pkg.cjs`/`git.cjs` para ler `package.json` e o git em
vez de repetir `JSON.parse`/`execFileSync`; a saída dos comandos não muda.

## Pré-condições

`oracleRunner.ts` mantém os `export` usados por `runner.ts`, `external` e testes;
a extração não altera SQL, binds, mensagens ou ordem das operações.

## Exceções

Alguns módulos ainda dependem de `vscode` via `config.ts` (pool lê
`UtConfig`/settings); a extração é de responsabilidade, não de pureza. O split
do `oracleRunner` para um módulo de execução separado fica para uma PRD própria
se necessário.

## Justificativa

O arquivo de 1.400+ linhas misturava pool, schema, reporters e execução; a
extração reduz o acoplamento, permite testes focados e deixa o contrato público
no orquestrador. Os helpers de scripts eliminam leituras duplicadas de
manifesto/git sem mudar a saída dos CLIs.

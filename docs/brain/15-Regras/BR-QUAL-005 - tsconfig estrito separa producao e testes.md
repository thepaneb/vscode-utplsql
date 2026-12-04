---
id: BR-QUAL-005
aliases: [BR-QUAL-005]
tipo: regra
titulo: tsconfig estrito separa producao e testes
dominio: qualidade
status: ativo
severidade: media
interno: true
fonte: prd
verificado: 2026-12-04
implementacao: ["tsconfig.json", "tsconfig.test.json", "package.json"]
testes: ["src/test/unit/tsconfigStrict.test.ts"]
prds: ["PRD-149"]
requisitos: ["PRD-149/RF6"]
tags: [qualidade, typescript]
---

## Enunciado

O `tsconfig.json` habilita `noUncheckedIndexedAccess` e `noUnusedLocals` para o
código de produção (`src/**`, exceto `src/test/**`). Os testes usam
`tsconfig.test.json`, que herda o restante do `strict` e desliga apenas essas duas
flags nesta fase. `npm run compile`/`typecheck` rodam os dois projetos; o
`typecheck` usa `--noEmit` nos dois.

## Pré-condições

O `tsconfig.test.json` estende `./tsconfig.json` e inclui `src/test/**/*.ts`. A
compilação de testes também emite os módulos de produção importados (com as flags
desligadas), mas o `out` final é o mesmo JS; o gate estrito de produção roda
antes.

## Exceções

A migração dos testes para as duas flags fica em follow-up: em 2026-12-04 o custo
medido foi de **584 erros** (majoritariamente `TS2532`/`TS18048` em acessos a
arrays/regex), contra 86 no código de produção (já corrigidos). O RF6 é
incremental; ligar as flags nos testes exige uma PRD própria.

## Justificativa

O código de produção é o que roda no extension host e merece o gate mais forte
agora; os testes continuam com `strict` normal e serão migrados sem bloquear o
release. A separação evita 584 supressões/`!` em massa e mantém o custo medido e
documentado.

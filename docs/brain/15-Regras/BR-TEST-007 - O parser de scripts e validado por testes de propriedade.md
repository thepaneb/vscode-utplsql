---
id: BR-TEST-007
aliases: [BR-TEST-007]
tipo: regra
titulo: O parser de scripts e validado por testes de propriedade
dominio: testes
status: ativo
severidade: baixa
interno: true
fonte: codigo
verificado: 2026-12-03
implementacao: ["src/scriptRunner.ts"]
testes: ["src/test/unit/splitScript.property.test.ts"]
prds: ["PRD-117"]
requisitos: ["PRD-117/RF1", "PRD-117/RF2", "PRD-117/RF3", "PRD-117/RNF1", "PRD-117/RNF3"]
relacionado: ["BR-TEST-006", "BR-QUAL-001"]
tags: [testes, parser]
---

# BR-TEST-007 — O parser de scripts é validado por testes de propriedade

## Enunciado

`splitScript` (`src/scriptRunner.ts`) tem, além dos testes por exemplo, uma
camada de **propriedade** com gerador PRNG próprio (sem dependência nova): para
entradas geradas, o parser nunca lança, não perde código, não separa `;` dentro
de literal/comentário, classifica PL/SQL pelo cabeçalho e produz a mesma
sequência com LF/CRLF.

A seed é fixa (`BASE_SEED`) e cada falha imprime a seed e o input para
reprodução. `UTPLSQL_FUZZ_ITERS` ajusta as iterações; o default é modesto para o
CI.

## Pré-condições

Testes puros (`node --test`), sem banco/Extension Host. O round-trip só usa
scripts sem comentários/diretivas; a totalidade cobre entradas arbitrárias.

## Exceções

Comentários e diretivas SQL*Plus podem ser descartados pelo parser — o
round-trip compara apenas tokens de código. `SET TRANSACTION`/`SET ROLE` são SQL
e têm regressão explícita para não serem tratados como diretiva.

## Justificativa

Testes por exemplo cobrem o que o autor pensou; o autômato de ~220 linhas tem
estados interligados (`inStr`/`inIdent`/`inBlock`/`inLine`) e bordas difíceis de
enumerar. A propriedade expõe regressões sem tornar o CI lento ou instalar
`fast-check`.

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Regras]]
- 📄 PRDs: [[prd-117-split-script-property-tests|PRD-117]]
- 🎯 Requisitos: [[prd-117-split-script-property-tests|PRD-117 RF1]] · [[prd-117-split-script-property-tests|PRD-117 RF2]] · [[prd-117-split-script-property-tests|PRD-117 RF3]] · [[prd-117-split-script-property-tests|PRD-117 RNF1]] · [[prd-117-split-script-property-tests|PRD-117 RNF3]]
- 🧩 Código: [[COD - scriptRunner.ts]]
- 🧪 Testes: [[TST - splitScript.property.test.ts]]
- 🔗 BR-TEST-006 · BR-QUAL-001
- ↩️ Referenciada por: [[10-development-tooling]] · [[prd-117-split-script-property-tests|PRD-117]]
<!-- brain:auto:end -->

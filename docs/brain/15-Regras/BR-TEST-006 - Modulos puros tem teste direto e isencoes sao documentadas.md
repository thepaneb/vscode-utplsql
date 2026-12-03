---
id: BR-TEST-006
aliases: [BR-TEST-006]
tipo: regra
titulo: Módulos puros têm teste direto e isenções são documentadas
dominio: testes
status: ativo
severidade: baixa
interno: true
fonte: codigo
verificado: 2026-12-03
implementacao: ["src/annotation.ts", "src/charset.ts", "src/i18n/locales/index.ts", "src/types.ts"]
testes: ["src/test/unit/annotation.test.ts", "src/test/unit/charset.test.ts", "src/test/unit/i18nLocales.test.ts", "src/test/unit/debugger.test.ts"]
prds: ["PRD-116"]
requisitos: ["PRD-116/RF1", "PRD-116/RF2", "PRD-116/RF5", "PRD-116/RNF1", "PRD-116/RNF3"]
relacionado: ["BR-QUAL-001", "PAT-001"]
tags: [testes]
---

# BR-TEST-006 — Módulos puros têm teste direto e isenções são documentadas

## Enunciado

Módulos puros com lógica (`annotation.ts`, `charset.ts`, o barrel
`i18n/locales/index.ts`) têm teste unitário **direto**, além da cobertura
indireta de integração. Os testes focam as bordas que o caminho indireto não
exercita: CRLF e cursor antes do primeiro annotation; BOM e a diferença
`latin1` × `windows-1252`; forma dos valores do catálogo (string não vazia ou
plural com `other`).

Módulos **type-only** (`src/types.ts`) são isentos e a isenção fica documentada
no próprio arquivo; não se cria teste vazio só para “cobrir arquivo”.

## Pré-condições

Testes rodam em `node --test` puro (com o stub de `vscode` quando o módulo o
importa transitivamente), sem banco e sem Extension Host.

## Exceções

- Catálogos de locale são dados: o teste direto cobre invariantes de forma e a
  paridade completa de chaves fica em `i18n.test.ts` (referência cruzada, sem
  duplicar a matriz).
- `types.ts` e demais arquivos só de tipos não recebem teste artificial.

## Justificativa

A cobertura indireta não garante que uma borda isolada (BOM, CRLF, vírgula
dentro de `NUMBER(10,2)`) esteja correta; testes diretos tornam a regressão
visível e mantêm o custo baixo (funções puras, sem fixtures de banco).

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Regras]]
- 📄 PRDs: [[prd-116-direct-module-tests|PRD-116]]
- 🎯 Requisitos: [[prd-116-direct-module-tests|PRD-116 RF1]] · [[prd-116-direct-module-tests|PRD-116 RF2]] · [[prd-116-direct-module-tests|PRD-116 RF5]] · [[prd-116-direct-module-tests|PRD-116 RNF1]] · [[prd-116-direct-module-tests|PRD-116 RNF3]]
- 🧩 Código: [[COD - annotation.ts]] · [[COD - charset.ts]] · [[COD - index.ts]] · [[COD - src-types.ts]]
- 🧪 Testes: [[TST - annotation.test.ts]] · [[TST - charset.test.ts]] · [[TST - i18nLocales.test.ts]] · [[TST - debugger.test.ts]]
- 🔗 BR-QUAL-001 · PAT-001
- ↩️ Referenciada por: [[10-development-tooling]] · [[BR-TEST-007 - O parser de scripts e validado por testes de propriedade|BR-TEST-007]] · [[prd-116-direct-module-tests|PRD-116]]
<!-- brain:auto:end -->

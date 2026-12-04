---
id: BR-PERF-001
aliases: [BR-PERF-001]
tipo: regra
titulo: Bundle tem budget de tamanho no CI
dominio: performance
status: ativo
severidade: baixa
interno: true
fonte: codigo
verificado: 2026-12-04
implementacao: ["scripts/bundle-budget.cjs", "esbuild.config.mjs", ".github/workflows/ci.yml", "package.json"]
testes: ["src/test/unit/bundleBudget.test.ts", "src/test/unit/workflowPolicy.test.ts"]
prds: ["PRD-149"]
requisitos: ["PRD-149/RF8"]
relacionado: ["BR-QUAL-001"]
tags: [performance, bundle]
---

# BR-PERF-001 — Bundle tem budget de tamanho no CI

## Enunciado

O bundle de produção (`dist/extension.mjs`, gerado por `npm run bundle`) tem
**budget de 1.000.000 bytes** no CI. O job Linux (Node 24) roda `npm run bundle`
e `npm run bundle:check`; o script mede o arquivo e falha se ultrapassar o teto.
`UTPLSQL_BUNDLE_BUDGET_BYTES` permite ajustar o teto em experimentos, mas o
default versionado é a referência.

O bundle atual fica em ~830 KB (~20% de margem). O `.vsix` continua sendo
medido no empacotamento/release; o gate de CI cobre o código que entra nele.

## Pré-condições

`npm run bundle` concluído (esbuild) antes do check. O arquivo existe e é legível.

## Exceções

Mudanças deliberadas de tamanho exigem atualizar o budget no script **e** a
justificativa no PRD/CHANGELOG; o gate não deve ser contornado com
`c8`/`|| true`.

## Justificativa

Sem um teto, dependências/polyfills/locales podem inflar o bundle sem que o CI
perceba. O budget torna o crescimento visível e barato de checar (~1 s), sem
medir tempo de execução/nem instalar o VSIX no job unitário.

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Regras]]
- 📄 PRDs: [[prd-149-performance-engineering-quality|PRD-149]]
- 🎯 Requisitos: [[prd-149-performance-engineering-quality|PRD-149 RF8]]
- 🧩 Código: [[COD - bundle-budget.cjs]] · [[COD - esbuild.config.mjs]] · [[COD - ci.yml]] · [[COD - package.json]]
- 🧪 Testes: [[TST - bundleBudget.test.ts]] · [[TST - workflowPolicy.test.ts]]
- 🔗 BR-QUAL-001
- ↩️ Referenciada por: [[Architecture]] · [[prd-149-performance-engineering-quality|PRD-149]]
<!-- brain:auto:end -->

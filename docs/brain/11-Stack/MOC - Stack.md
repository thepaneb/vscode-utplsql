---
tipo: moc
status: ativo
verificado: 2026-09-23
tags: [moc, stack, dependencias]
---

# MOC - Stack e Dependências

Stack e dependências são **fatos do código** (geradas), não texto escrito à mão —
evita drift. Inventário e versões vêm de `package.json`, `.nvmrc`, `tsconfig.json`
e `biome.json` via `npm run brain:sync`. Notas curadas (`DEP-*`) explicam o papel
e os riscos das dependências **diretas** relevantes.

## Stack (gerado)

<!-- brain:auto:start:stack -->
- **Node (engines):** >=24.0.0
- **VSCode (engines):** ^1.125.0
- **.nvmrc:** 24
- **TypeScript:** ES2024 / node16
- **Biome:** lineWidth 100, single
- **Empacotamento:** ./dist/extension.mjs
- **Agente (MCPs):** 4 (obsidian, context7, github, playwright)
- **Agente (plugins):** ./.opencode/plugins/log-sanitizer
- **Agente (skills externas):** 24
- **Agente (subagentes):** 6
- **Agente (skills do projeto):** 15
<!-- brain:auto:end -->

## Dependências diretas (gerado)

<!-- brain:auto:start:deps -->
**Runtime (2)**

- `fast-xml-parser` `^5.12.1` — runtime
- `oracledb` `^26.0.0` — runtime

**Desenvolvimento (14)**

- `@biomejs/biome` `^2.5.15` — dev
- `@resvg/resvg-js` `^2.6.2` — dev
- `@types/mocha` `^10.0.7` — dev
- `@types/node` `^24.19.4` — dev
- `@types/oracledb` `^26.0.1` — dev
- `@types/vscode` `1.125.0` — dev
- `@vscode/test-cli` `^0.0.15` — dev
- `@vscode/test-electron` `^3.1.0` — dev
- `@vscode/vsce` `^4.1.1` — dev
- `c8` `^12.0.0` — dev
- `esbuild` `^0.28.2` — dev
- `fast-check` `^4.11.0` — dev
- `markdown-it` `^14.3.3` — dev
- `typescript` `^7.0.2` — dev
<!-- brain:auto:end -->

## Notas curadas

```dataview
TABLE escopo, versao, criticidade, risco
FROM "11-Stack"
WHERE tipo = "dependencia"
SORT id ASC
```

## Pipelines de CI (gerado)

Notas `PIPE-*` geradas dos workflows em `.github/workflows/` (`npm run brain:sync`).

```dataview
TABLE arquivo, gatilhos, jobs
FROM "11-Stack"
WHERE tipo = "pipeline"
SORT id ASC
```

## Índice (links)

<!-- brain:auto:start:moc-index -->
- [[DEP-biome]] — `DEP-biome`
- [[DEP-c8]] — `DEP-c8`
- [[DEP-esbuild]] — `DEP-esbuild`
- [[DEP-fast-xml-parser]] — `DEP-fast-xml-parser`
- [[DEP-oracledb - node-oracledb]] — `DEP-oracledb`
- [[DEP-resvg]] — `DEP-resvg`
- [[DEP-typescript]] — `DEP-typescript`
- [[DEP-vsce]] — `DEP-vsce`
- [[DEP-vscode-test]] — `DEP-vscode-test`
- [[Guia - ferramentas de agente (MCPs, skills e plugins)]]
- [[PIPE-bing-index - Bing Index Check]] — `PIPE-bing-index`
- [[PIPE-ci - CI]] — `PIPE-ci`
- [[PIPE-dependency-review - Dependency review]] — `PIPE-dependency-review`
- [[PIPE-fuzz - Fuzz]] — `PIPE-fuzz`
- [[PIPE-gitleaks - Gitleaks]] — `PIPE-gitleaks`
- [[PIPE-google-index - Google Index Check]] — `PIPE-google-index`
- [[PIPE-integration - Integration (Oracle)]] — `PIPE-integration`
- [[PIPE-jev-review - Jev Review]] — `PIPE-jev-review`
- [[PIPE-pages - Deploy Pages]] — `PIPE-pages`
- [[PIPE-pagespeed - PageSpeed Check]] — `PIPE-pagespeed`
- [[PIPE-performance - Performance]] — `PIPE-performance`
- [[PIPE-publish - Publish Extension]] — `PIPE-publish`
- [[PIPE-scorecard - Scorecard]] — `PIPE-scorecard`
- [[PIPE-semgrep - Semgrep]] — `PIPE-semgrep`
- [[PIPE-site-health - Site Health Check]] — `PIPE-site-health`
- [[PIPE-wiki - Publish Wiki]] — `PIPE-wiki`
<!-- brain:auto:end -->

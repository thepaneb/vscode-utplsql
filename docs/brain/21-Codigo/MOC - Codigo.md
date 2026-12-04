---
tipo: moc
status: ativo
verificado: 2026-09-24
tags: [moc, codigo]
---

# MOC - Código

Notas **geradas** (`COD-*`) — uma por arquivo de `src/` referenciado em
`implementacao:` nas camadas (regras/NFR/segurança/erros). Como o Obsidian não
coloca arquivos fora do vault no grafo, estas notas servem de **nós** para ligar
o conhecimento ao código que o implementa. **Não edite** (regeneradas por
`npm run brain:sync`).

## Módulos

```dataview
TABLE arquivo, file.mtime AS "Atualizado"
FROM "21-Codigo"
WHERE tipo = "codigo"
SORT id ASC
```

## Índice (links)

<!-- brain:auto:start:moc-index -->
- [[COD - .c8rc]] — `COD-.c8rc`
- [[COD - .gitattributes]] — `COD-.gitattributes`
- [[COD - .gitignore]] — `COD-.gitignore`
- [[COD - .vscode-test.thick-full.mjs]] — `COD-.vscode-test.thick-full.mjs`
- [[COD - .vscodeignore]] — `COD-.vscodeignore`
- [[COD - 404.html]] — `COD-404.html`
- [[COD - annotation.ts]] — `COD-annotation.ts`
- [[COD - ar.ts]] — `COD-ar.ts`
- [[COD - audit-catches.cjs]] — `COD-audit-catches.cjs`
- [[COD - autoRun.ts]] — `COD-autoRun.ts`
- [[COD - bg.ts]] — `COD-bg.ts`
- [[COD - bing-index.yml]] — `COD-bing-index.yml`
- [[COD - biome.json]] — `COD-biome.json`
- [[COD - bootstrap.sh]] — `COD-bootstrap.sh`
- [[COD - brain-build.cjs]] — `COD-brain-build.cjs`
- [[COD - brain-gaps.cjs]] — `COD-brain-gaps.cjs`
- [[COD - brain-rules.cjs]] — `COD-brain-rules.cjs`
- [[COD - brain.cjs]] — `COD-brain.cjs`
- [[COD - bundle-budget.cjs]] — `COD-bundle-budget.cjs`
- [[COD - charset.ts]] — `COD-charset.ts`
- [[COD - charsetSupport.ts]] — `COD-charsetSupport.ts`
- [[COD - ci.yml]] — `COD-ci.yml`
- [[COD - cli.ts]] — `COD-cli.ts`
- [[COD - cobertura.ts]] — `COD-cobertura.ts`
- [[COD - codelens.ts]] — `COD-codelens.ts`
- [[COD - commands-scaffold.ts]] — `COD-commands-scaffold.ts`
- [[COD - Commands.md]] — `COD-Commands.md`
- [[COD - compilationDiagnostics.ts]] — `COD-compilationDiagnostics.ts`
- [[COD - compileForDebug.ts]] — `COD-compileForDebug.ts`
- [[COD - compose.yaml]] — `COD-compose.yaml`
- [[COD - config.ts]] — `COD-config.ts`
- [[COD - configCache.ts]] — `COD-configCache.ts`
- [[COD - configReactivity.ts]] — `COD-configReactivity.ts`
- [[COD - Configuration.md]] — `COD-Configuration.md`
- [[COD - configValidation.ts]] — `COD-configValidation.ts`
- [[COD - connection.ts]] — `COD-connection.ts`
- [[COD - connectionProfiles.ts]] — `COD-connectionProfiles.ts`
- [[COD - CONTRIBUTING.md]] — `COD-CONTRIBUTING.md`
- [[COD - coverage.ts]] — `COD-coverage.ts`
- [[COD - coverageDecision.ts]] — `COD-coverageDecision.ts`
- [[COD - coverageStore.ts]] — `COD-coverageStore.ts`
- [[COD - create-pr.cjs]] — `COD-create-pr.cjs`
- [[COD - create-release.cjs]] — `COD-create-release.cjs`
- [[COD - cs.ts]] — `COD-cs.ts`
- [[COD - dbmsDebug.ts]] — `COD-dbmsDebug.ts`
- [[COD - dbSourceProvider.ts]] — `COD-dbSourceProvider.ts`
- [[COD - de.ts]] — `COD-de.ts`
- [[COD - debounce.ts]] — `COD-debounce.ts`
- [[COD - debug.ts]] — `COD-debug.ts`
- [[COD - debugger.ts]] — `COD-debugger.ts`
- [[COD - debugTargets.ts]] — `COD-debugTargets.ts`
- [[COD - decorations.ts]] — `COD-decorations.ts`
- [[COD - dependabot.yml]] — `COD-dependabot.yml`
- [[COD - deps.ts]] — `COD-deps.ts`
- [[COD - discovery.ts]] — `COD-discovery.ts`
- [[COD - docs-check.cjs]] — `COD-docs-check.cjs`
- [[COD - docs-features-check.cjs]] — `COD-docs-features-check.cjs`
- [[COD - docs-fidelity.cjs]] — `COD-docs-fidelity.cjs`
- [[COD - el.ts]] — `COD-el.ts`
- [[COD - en-gb.ts]] — `COD-en-gb.ts`
- [[COD - en.ts]] — `COD-en.ts`
- [[COD - errors.ts]] — `COD-errors.ts`
- [[COD - es.ts]] — `COD-es.ts`
- [[COD - esbuild.config.mjs]] — `COD-esbuild.config.mjs`
- [[COD - extension.ts]] — `COD-extension.ts`
- [[COD - favicon.png]] — `COD-favicon.png`
- [[COD - fixtures.ts]] — `COD-fixtures.ts`
- [[COD - fr.ts]] — `COD-fr.ts`
- [[COD - gen-diagrams.cjs]] — `COD-gen-diagrams.cjs`
- [[COD - gen-icon.cjs]] — `COD-gen-icon.cjs`
- [[COD - gen-social-preview.cjs]] — `COD-gen-social-preview.cjs`
- [[COD - git.cjs]] — `COD-git.cjs`
- [[COD - github-about.cjs]] — `COD-github-about.cjs`
- [[COD - google-index.yml]] — `COD-google-index.yml`
- [[COD - google408e9fc32b68946a.html]] — `COD-google408e9fc32b68946a.html`
- [[COD - he.ts]] — `COD-he.ts`
- [[COD - helpers.ts]] — `COD-helpers.ts`
- [[COD - hu.ts]] — `COD-hu.ts`
- [[COD - i18n-apply.cjs]] — `COD-i18n-apply.cjs`
- [[COD - i18n-check.cjs]] — `COD-i18n-check.cjs`
- [[COD - i18n-export.cjs]] — `COD-i18n-export.cjs`
- [[COD - i18n-locale-meta.cjs]] — `COD-i18n-locale-meta.cjs`
- [[COD - i18n.ts]] — `COD-i18n.ts`
- [[COD - id.ts]] — `COD-id.ts`
- [[COD - index.html]] — `COD-index.html`
- [[COD - index.ts]] — `COD-index.ts`
- [[COD - integration.yml]] — `COD-integration.yml`
- [[COD - it.ts]] — `COD-it.ts`
- [[COD - ja.ts]] — `COD-ja.ts`
- [[COD - jev-review.cjs]] — `COD-jev-review.cjs`
- [[COD - jevReview.ts]] — `COD-jevReview.ts`
- [[COD - junit.ts]] — `COD-junit.ts`
- [[COD - Knowledge-base.md]] — `COD-Knowledge-base.md`
- [[COD - ko.ts]] — `COD-ko.ts`
- [[COD - languageIdentity.ts]] — `COD-languageIdentity.ts`
- [[COD - launch.json]] — `COD-launch.json`
- [[COD - linkedin-audit.cjs]] — `COD-linkedin-audit.cjs`
- [[COD - linkedin-auto-publish.cjs]] — `COD-linkedin-auto-publish.cjs`
- [[COD - linkedin-drift.cjs]] — `COD-linkedin-drift.cjs`
- [[COD - locales-types.ts]] — `COD-locales-types.ts`
- [[COD - logger.ts]] — `COD-logger.ts`
- [[COD - lru.ts]] — `COD-lru.ts`
- [[COD - Marketplace (README).md]] — `COD-Marketplace-README-.md`
- [[COD - marketplace-images.cjs]] — `COD-marketplace-images.cjs`
- [[COD - matching.ts]] — `COD-matching.ts`
- [[COD - matrix.env]] — `COD-matrix.env`
- [[COD - metadataCache.ts]] — `COD-metadataCache.ts`
- [[COD - NOTICE]] — `COD-NOTICE`
- [[COD - obsidian-mcp.py]] — `COD-obsidian-mcp.py`
- [[COD - obsidian-portproxy.cmd]] — `COD-obsidian-portproxy.cmd`
- [[COD - og.png]] — `COD-og.png`
- [[COD - oracleClient.ts]] — `COD-oracleClient.ts`
- [[COD - oracleConnection.ts]] — `COD-oracleConnection.ts`
- [[COD - oracleIdentifiers.ts]] — `COD-oracleIdentifiers.ts`
- [[COD - oraclePoll.ts]] — `COD-oraclePoll.ts`
- [[COD - oraclePool.ts]] — `COD-oraclePool.ts`
- [[COD - oracleRunCall.ts]] — `COD-oracleRunCall.ts`
- [[COD - oracleRunner.ts]] — `COD-oracleRunner.ts`
- [[COD - oracleSchema.ts]] — `COD-oracleSchema.ts`
- [[COD - package-target.cjs]] — `COD-package-target.cjs`
- [[COD - package.json]] — `COD-package.json`
- [[COD - pages.yml]] — `COD-pages.yml`
- [[COD - pagespeed.yml]] — `COD-pagespeed.yml`
- [[COD - parse-version.cjs]] — `COD-parse-version.cjs`
- [[COD - pathContainment.ts]] — `COD-pathContainment.ts`
- [[COD - perf-baseline.json]] — `COD-perf-baseline.json`
- [[COD - perf-budget.cjs]] — `COD-perf-budget.cjs`
- [[COD - perf-run.sh]] — `COD-perf-run.sh`
- [[COD - perf.ts]] — `COD-perf.ts`
- [[COD - perfFixture.ts]] — `COD-perfFixture.ts`
- [[COD - performance.yml]] — `COD-performance.yml`
- [[COD - persisted.ts]] — `COD-persisted.ts`
- [[COD - pkg.cjs]] — `COD-pkg.cjs`
- [[COD - pl.ts]] — `COD-pl.ts`
- [[COD - plsqlDeclarations.ts]] — `COD-plsqlDeclarations.ts`
- [[COD - profile.ts]] — `COD-profile.ts`
- [[COD - pt-br.ts]] — `COD-pt-br.ts`
- [[COD - publish.cjs]] — `COD-publish.cjs`
- [[COD - publish.yml]] — `COD-publish.yml`
- [[COD - quickfix.ts]] — `COD-quickfix.ts`
- [[COD - README (extensão).md]] — `COD-README-extens-o-.md`
- [[COD - README.md]] — `COD-README.md`
- [[COD - redact.ts]] — `COD-redact.ts`
- [[COD - Referencia - descricoes de comandos.md]] — `COD-Referencia---descricoes-de-comandos.md`
- [[COD - Referencia - descricoes de settings.md]] — `COD-Referencia---descricoes-de-settings.md`
- [[COD - Registro de features.md]] — `COD-Registro-de-features.md`
- [[COD - results.ts]] — `COD-results.ts`
- [[COD - retry.ts]] — `COD-retry.ts`
- [[COD - ro.ts]] — `COD-ro.ts`
- [[COD - robots.txt]] — `COD-robots.txt`
- [[COD - ru.ts]] — `COD-ru.ts`
- [[COD - run-tests.cjs]] — `COD-run-tests.cjs`
- [[COD - run.sh]] — `COD-run.sh`
- [[COD - run.ts]] — `COD-run.ts`
- [[COD - runEvents.ts]] — `COD-runEvents.ts`
- [[COD - runner.ts]] — `COD-runner.ts`
- [[COD - runSnapshot.ts]] — `COD-runSnapshot.ts`
- [[COD - runStrategy.ts]] — `COD-runStrategy.ts`
- [[COD - scorecard.yml]] — `COD-scorecard.yml`
- [[COD - scrape-strings.allow.json]] — `COD-scrape-strings.allow.json`
- [[COD - scrape-strings.cjs]] — `COD-scrape-strings.cjs`
- [[COD - script.ts]] — `COD-script.ts`
- [[COD - scriptRunner.ts]] — `COD-scriptRunner.ts`
- [[COD - security.txt]] — `COD-security.txt`
- [[COD - setup.sh]] — `COD-setup.sh`
- [[COD - site-docs.cjs]] — `COD-site-docs.cjs`
- [[COD - site-health.yml]] — `COD-site-health.yml`
- [[COD - sitemap.xml]] — `COD-sitemap.xml`
- [[COD - sr.ts]] — `COD-sr.ts`
- [[COD - src-scaffold.ts]] — `COD-src-scaffold.ts`
- [[COD - src-types.ts]] — `COD-src-types.ts`
- [[COD - state.ts]] — `COD-state.ts`
- [[COD - statusBar.ts]] — `COD-statusBar.ts`
- [[COD - strategy.ts]] — `COD-strategy.ts`
- [[COD - suiteParser.ts]] — `COD-suiteParser.ts`
- [[COD - summary.cjs]] — `COD-summary.cjs`
- [[COD - sync-prds.cjs]] — `COD-sync-prds.cjs`
- [[COD - tagFilter.ts]] — `COD-tagFilter.ts`
- [[COD - template-prd.md]] — `COD-template-prd.md`
- [[COD - test-setup.cjs]] — `COD-test-setup.cjs`
- [[COD - testItemIndex.ts]] — `COD-testItemIndex.ts`
- [[COD - testTree.ts]] — `COD-testTree.ts`
- [[COD - th.ts]] — `COD-th.ts`
- [[COD - thickSetup.ts]] — `COD-thickSetup.ts`
- [[COD - timing.ts]] — `COD-timing.ts`
- [[COD - tnsnames.ts]] — `COD-tnsnames.ts`
- [[COD - tr.ts]] — `COD-tr.ts`
- [[COD - tsconfig.json]] — `COD-tsconfig.json`
- [[COD - tsconfig.test.json]] — `COD-tsconfig.test.json`
- [[COD - uk.ts]] — `COD-uk.ts`
- [[COD - unpriv.ts]] — `COD-unpriv.ts`
- [[COD - utility.ts]] — `COD-utility.ts`
- [[COD - utplsql.code-snippets]] — `COD-utplsql.code-snippets`
- [[COD - version-check.cjs]] — `COD-version-check.cjs`
- [[COD - vi.ts]] — `COD-vi.ts`
- [[COD - viewCoverage.ts]] — `COD-viewCoverage.ts`
- [[COD - virtualSource.ts]] — `COD-virtualSource.ts`
- [[COD - vsce.cjs]] — `COD-vsce.cjs`
- [[COD - vscode-api-inventory.cjs]] — `COD-vscode-api-inventory.cjs`
- [[COD - vscode-stub.ts]] — `COD-vscode-stub.ts`
- [[COD - vscode-stub.types.ts]] — `COD-vscode-stub.types.ts`
- [[COD - wait-ready.sh]] — `COD-wait-ready.sh`
- [[COD - wiki.yml]] — `COD-wiki.yml`
- [[COD - zh-cn.ts]] — `COD-zh-cn.ts`
- [[COD - zh-tw.ts]] — `COD-zh-tw.ts`
- [[TST - perfHarness.test.ts]] — `TST-perfHarness.test.ts`
<!-- brain:auto:end -->

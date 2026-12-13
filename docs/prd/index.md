<!-- GENERATED FROM docs/brain/20-PRDs/index.md — DO NOT EDIT -->

# PRDs — vscode-utplsql

Catálogo de Product Requirements Documents da extensão.

---

## Como usar

1. Para **propor** uma mudança: crie uma nota `prd-<NN>-<slug>` em `20-PRDs/`
   (a partir de `_templates/template-prd`) e preencha o frontmatter.
2. Quando aprovado: mude `status: proposed` → `status: approved`.
3. Durante implementação: `status: in-progress`.
4. Quando entregue: `status: completed` e registre `versao:`.

> A **fonte da verdade** do status é o campo `status:` no frontmatter da nota
> (pasta `20-PRDs/`). Os arquivos `docs/prd/**` e este índice são **gerados**
> por `npm run brain:build`. **Não edite os arquivos gerados.**

## Manutenção e sincronia

```
Frontmatter (20-PRDs/)  ──brain:build──►  docs/prd/** (gerado) + index.md (gerado)
        │
        └──sync-prds.cjs──►  label + issue no GitHub
```

### Regras

1. **Status**: `status:` aceita `proposed`, `approved`, `in-progress`,
   `completed`.
2. **Pastas geradas**: a pasta do arquivo gerado (`docs/prd/<status>/`) deriva do
   `status:` do frontmatter.
3. **Índice gerado**: as tabelas do **Roadmap** e a árvore **Estrutura** são
   geradas do frontmatter das notas (`npm run brain:sync`).
4. **Label ↔ Status**: `sync-prds.cjs` lê o `status:` do frontmatter para
   determinar a label GitHub (`prd:proposed`, `prd:approved`, `prd:completed`,
   `prd:in-progress`).

### Fluxo de mudança de status

```
CRIAR (proposed)
  → nova nota em 20-PRDs/ com status: proposed
  → npm run brain:sync && npm run brain:build
  → npm run sync-prds (cria a issue)

APROVAR
  → status: proposed → approved no frontmatter
  → npm run brain:build
  → npm run sync-prds (label prd:approved)

IMPLEMENTAR
  → status: approved → in-progress
  → npm run brain:build
  → npm run sync-prds (label prd:in-progress)

CONCLUIR
  → status: in-progress → completed + versao: <release>
  → npm run brain:build
  → registrar no CHANGELOG.md
  → npm run sync-prds (fecha a issue, label prd:completed)
```

> ⚠️ **Nunca** edite o cache `.prd-issues.json` manualmente. O `sync-prds.cjs`
> gerencia esse arquivo automaticamente.

---

## Roadmap

As tabelas são geradas por `npm run brain:build` a partir do frontmatter das
notas `prd-*`. O índice navegável do vault é a [[MOC - PRDs]].

<!-- prd:roadmap:start -->
### 🟢 Concluídos

| # | PRD | Versão | Data |
|---|---|---|---|
| 1 | [Modo de invocação `java` (bypass do launcher)](completed/prd-01-java-mode.md) | 0.3.0 | 2026-06-28 |
| 2 | [Refatoração de `extension.ts`](completed/prd-02-refactor-extension.md) | 0.4.0 | 2026-07-02 |
| 3 | [Pipeline CI + Linter](completed/prd-03-ci-lint.md) | 0.4.0 | 2026-07-02 |
| 4 | [Expansão da cobertura de testes](completed/prd-04-expand-tests.md) | 0.4.0 | 2026-07-02 |
| 5 | [Feedback de progresso e cancelamento na UX](completed/prd-05-progress-cancel.md) | 0.5.0 | 2026-07-02 |
| 6 | [Suporte a múltiplos workspace folders](completed/prd-06-multiroot.md) | 0.5.0 | 2026-07-02 |
| 7 | [Upgrade Node 24 + TypeScript 6.0](completed/prd-07-upgrade-node-ts.md) | 0.4.0 | 2026-07-02 |
| 8 | [Opções CLI avançadas expostas como settings](completed/prd-08-cli-options.md) | 0.5.0 | 2026-07-03 |
| 9 | [Diagnóstico e validação com `utplsql info`](completed/prd-09-cli-info.md) | 0.5.0 | 2026-07-03 |
| 10 | [Reporters dinâmicos com `utplsql reporters`](completed/prd-10-dynamic-reporters.md) | 0.7.0 | 2026-07-03 |
| 11 | [Streaming de resultados em tempo real](completed/prd-11-streaming-results.md) | 0.9.0 | 2026-07-03 |
| 12 | [Cobertura de código para objetos SQL (views, queries)](completed/prd-12-sql-coverage.md) | 0.12.0 | 2026-07-08 |
| 13 | [Infraestrutura de testes com Oracle real](completed/prd-13-oracle-infra.md) | 0.6.0 | 2026-07-11 |
| 14 | [Schema e objetos de teste utPLSQL](completed/prd-14-test-schema-packages.md) | 0.6.0 | 2026-07-11 |
| 15 | [Testes de integração com banco real](completed/prd-15-integration-tests-real-db.md) | 0.6.0 | 2026-07-11 |
| 16 | [Testes de integração para ambos os modos de invocação](completed/prd-16-integration-test-invocation-modes.md) | 0.6.0 | 2026-07-13 |
| 17 | [Flags JVM customizáveis para o modo `java`](completed/prd-17-java-args-setting.md) | 0.9.0 | 2026-07-13 |
| 18 | [Alinhamento `engines.node` com CI](completed/prd-18-engine-node-ci.md) | 0.7.1 | 2026-07-18 |
| 19 | [Normalização do sistema de PRDs](completed/prd-19-normalize-prd-system.md) | 0.7.1 | 2026-07-18 |
| 20 | [Limpeza de dependências e configurações](completed/prd-20-cleanup-deps-config.md) | 0.7.1 | 2026-07-18 |
| 21 | [Melhorias nos workflows CI/CD](completed/prd-21-workflow-improvements.md) | 0.11.0 | 2026-07-18 |
| 22 | [Sincronizar imagens no workflow da wiki](completed/prd-22-wiki-image-sync.md) | 0.7.1 | 2026-07-21 |
| 23 | [Screenshots da wiki: checklist manual + diagramas (reconciliada)](completed/prd-23-auto-wiki-screenshots.md) | 0.10.0 | 2026-07-21 (reconciliada 2026-08-15) |
| 24 | [CodeLens Integration](completed/prd-24-codelens-integration.md) | 0.8.0 | 2026-07-21 |
| 25 | [Status Bar Indicator](completed/prd-25-status-bar-indicator.md) | 0.8.0 | 2026-07-21 |
| 26 | [Inline Test Result Decorations](completed/prd-26-inline-test-decorations.md) | 0.8.0 | 2026-07-21 |
| 27 | [Default Keybindings](completed/prd-27-default-keybindings.md) | 0.8.0 | 2026-07-21 |
| 28 | [PL/SQL Compilation Diagnostics](completed/prd-28-plsql-compilation-diagnostics.md) | 0.9.0 | 2026-07-21 |
| 29 | [Jump to Failing Assertion](completed/prd-29-jump-to-failing-assertion.md) | 0.9.0 | 2026-07-21 |
| 30 | [Schema-Aware Test Organization](completed/prd-30-schema-aware-organization.md) | 0.9.0 | 2026-07-21 |
| 31 | [Smart Re-run Patterns](completed/prd-31-smart-rerun-patterns.md) | 0.8.0 | 2026-07-21 |
| 32 | [Quick-Fix Setup Diagnostics](completed/prd-32-quickfix-setup-diagnostics.md) | 0.9.0 | 2026-07-21 |
| 33 | [PL/SQL Debugger Integration](completed/prd-33-plsql-debugger-integration.md) | 0.12.0 | 2026-07-21 |
| 34 | [Multi-Connection Profiles](completed/prd-34-multi-connection-profiles.md) | 0.12.0 | 2026-07-21 |
| 35 | [Correção de cobertura no Windows + blindagem de testes para argumentos CLI](completed/prd-35-windows-coverage-fix.md) | 0.7.2 | 2026-07-21 |
| 36 | [Correção do parse de `reporters` com descrições + flag `coverageEnabled`](completed/prd-36-reporter-parse-fix.md) | 0.7.2 | 2026-07-21 |
| 37 | [Cobertura de código TypeScript com `c8`](completed/prd-37-ts-coverage.md) | 0.9.0 | 2026-07-25 |
| 38 | [Connection Pooling no Oracle Runner](completed/prd-38-connection-pooling.md) | 0.10.0 | 2026-08-08 |
| 39 | [Eliminar código duplicado entre runner.ts e oracleRunner.ts](completed/prd-39-deduplicate-runners.md) | 0.10.0 | 2026-08-08 |
| 40 | [Refatorar executeRunOracle: Long Parameter List → Options Object](completed/prd-40-options-object.md) | 0.10.0 | 2026-08-08 |
| 41 | [Verificação de instalação do utPLSQL na ativação](completed/prd-41-utplsql-install-verification.md) | 0.11.0 | 2026-08-08 |
| 42 | [SuiteParser: parse de annotations %disabled, %throws, %tags e lifecycle](completed/prd-42-suiteparser-annotations.md) | 0.10.0 | 2026-08-08 |
| 43 | [Schema-mode: descoberta de suites via ALL_OBJECTS e ALL_SOURCE](completed/prd-43-schema-db-discovery.md) | 0.11.0 | 2026-08-08 |
| 44 | [Extrair matching resultado→teste para funções puras testáveis](completed/prd-44-pure-matching.md) | 0.11.0 | 2026-08-08 |
| 45 | [Bundling com esbuild + poda do node-oracledb no VSIX](completed/prd-45-bundle-esbuild.md) | 0.11.0 | 2026-08-26 |
| 46 | [Atualização de dependências major (oracledb 7, fast-xml-parser 5, iconv-lite 0.7, TypeScript 7)](completed/prd-46-dependency-majors.md) | 0.11.0 | 2026-08-29 |
| 47 | [Node 24 no toolchain e Node 26 no CI](completed/prd-47-node-26-toolchain.md) | 0.19.0 | 2026-08-29 |
| 48 | [Function Coverage derivada (DeclarationCoverage no Test Coverage)](completed/prd-48-function-coverage.md) | 0.12.0 | 2026-08-29 |
| 49 | [Internacionalização (i18n) dos conteúdos textuais da extensão](completed/prd-49-internacionalizacao.md) | 0.12.0 | 2026-08-29 |
| 50 | [Auto-run on Save (Watch Mode)](completed/prd-50-auto-run-on-save.md) | 0.15.0 | 2026-09-06 |
| 51 | [Execução e seleção por Tag (`%tags`)](completed/prd-51-run-by-tag.md) | 0.15.0 | 2026-09-06 |
| 52 | [Diff inline esperado × obtido nas falhas](completed/prd-52-inline-diff-expected-actual.md) | 0.15.0 | 2026-09-06 |
| 53 | [Debug de testes: variações (cursor, falhos, último)](completed/prd-53-debug-test-variants.md) | 0.15.0 | 2026-09-06 |
| 54 | [Toggle de cobertura na status bar](completed/prd-54-coverage-toggle.md) | 0.15.0 | 2026-09-06 |
| 55 | [Organização da árvore de testes por tag](completed/prd-55-tag-organization.md) | 0.15.0 | 2026-09-06 |
| 56 | [Duração por teste e persistência de resultados](completed/prd-56-duration-persistence.md) | 0.16.0 | 2026-09-06 |
| 57 | [Multi-root: resolução de `root`/`sourcePath` por folder](completed/prd-57-multiroot-root-resolution.md) | 0.16.0 | 2026-09-06 |
| 58 | [Run Related Tests](completed/prd-58-run-related-tests.md) | 0.16.0 | 2026-09-06 |
| 59 | [Scaffold de suíte de teste](completed/prd-59-scaffold-suite.md) | 0.16.0 | 2026-09-06 |
| 60 | [Cobertura de branch (investigação de viabilidade)](completed/prd-60-branch-coverage-investigation.md) | 0.23.0 | 2026-09-06 |
| 62 | [Execução de scripts SQL contra perfil de conexão](completed/prd-62-run-scripts-against-profiles.md) | 0.12.0 | 2026-09-06 |
| 63 | [Wiki bilíngue (pt-BR/en) + correção de links + limpeza de READMEs](completed/prd-63-diagram-i18n.md) | — | — |
| 64 | [Migração para Oracle-Only: eliminação do utPLSQL-cli e Java](completed/prd-64-oracle-only-migration.md) | 0.12.0 | 2026-09-09 |
| 65 | [Correções críticas de schema-mode e segurança](completed/prd-65-schema-mode-security-fixes.md) | 0.12.0 | 2026-09-15 |
| 66 | [Robustez de conexão, logging e cache](completed/prd-66-connection-robustness-logging.md) | 0.12.0 | 2026-09-15 |
| 67 | [Qualidade, limpeza e performance](completed/prd-67-code-quality-cleanup.md) | 0.12.0 | 2026-09-15 |
| 68 | [Religar diagnostics e reporter de sessão perdidos na migração Oracle-only](completed/prd-68-restore-oracle-diagnostics-and-reporter.md) | 0.12.0 | 2026-09-15 |
| 69 | [Runner Oracle: binds tipados, `a_tags` e validação de reporters](completed/prd-69-oracle-runner-typed-binds.md) | 0.13.0 | 2026-09-15 |
| 70 | [Thick mode opcional (Instant Client) para bancos com NNE](completed/prd-70-thick-mode-nne.md) | 0.12.1 | 2026-09-17 |
| 71 | [Corrigir o debugger para o DBMS_DEBUG real](completed/prd-71-debugger-dbms-debug-fix.md) | 0.12.1 | 2026-09-18 |
| 72 | [Matriz de bancos Oracle para testes de integração](completed/prd-72-db-test-matrix.md) | 0.12.1 | 2026-09-18 |
| 73 | [Compilar objeto para debug (comando + menus)](completed/prd-73-compile-for-debug.md) | 0.12.1 | 2026-09-18 |
| 74 | [Descoberta de suítes direto do banco (`ut_runner.get_suites_info`)](completed/prd-74-db-first-discovery.md) | 0.13.0 | 2026-09-19 |
| 75 | [Árvore de testes lazy (resolução incremental por nível)](completed/prd-75-lazy-test-tree.md) | 0.14.0 | 2026-09-19 |
| 76 | [Execução e export com reporter arbitrário](completed/prd-76-reporter-export.md) | 0.14.0 | 2026-09-19 |
| 77 | [Reconstruir o cache de anotações do utPLSQL](completed/prd-77-rebuild-annotation-cache.md) | 0.13.0 | 2026-09-19 |
| 78 | [Ordem aleatória de execução com seed (`a_random_test_order`)](completed/prd-78-random-test-order.md) | 0.13.0 | 2026-09-19 |
| 79 | [Escopo avançado de cobertura (regex include/exclude + `excludeObjects`)](completed/prd-79-coverage-scope.md) | 0.13.0 | 2026-09-19 |
| 80 | [Documento virtual de fonte do banco para falhas e cobertura](completed/prd-80-virtual-db-source.md) | 0.14.0 | 2026-09-19 |
| 81 | [Hardening de segurança das settings de conexão](completed/prd-81-security-hardening.md) | 0.14.0 | 2026-09-19 |
| 82 | [Resolução TNS no thin e senha de wallet no SecretStorage](completed/prd-82-tns-wallet.md) | 0.14.0 | 2026-09-19 |
| 83 | [Higiene do pacote VSIX: bloquear vazamento de arquivos de desenvolvimento](completed/prd-83-vsix-package-hygiene.md) | 0.13.0 | 2026-09-22 |
| 84 | [Suporte a Oracle 12.2 com piso alternativo de utPLSQL e charset de conexão](completed/prd-84-oracle-122-support.md) | 0.13.0 | 2026-09-22 |
| 85 | [Second brain canônico (Obsidian) com MCP e extração de conhecimento](completed/prd-85-brain-source-of-truth.md) | 0.13.0 | 2026-09-23 |
| 86 | [Debugger honra stopOnException (break_exception)](completed/prd-86-debugger-stop-on-exception.md) | 0.13.0 | 2026-09-24 |
| 87 | [Resultados e jump-to-failure em suítes com %suitepath](completed/prd-87-suitepath-results-jump.md) | 0.13.0 | 2026-09-25 |
| 88 | [Formatação sensível a locale (números e durações)](completed/prd-88-locale-aware-formatting.md) | 0.22.0 | 2026-09-29 |
| 89 | [Pseudo-localização e gate de strings não traduzidas](completed/prd-89-pseudo-localization-gate.md) | 0.22.0 | 2026-09-29 |
| 90 | [Plurais (CLDR) e seleção no catálogo de mensagens](completed/prd-90-message-plurals-cldr.md) | 0.22.0 | 2026-09-29 |
| 91 | [Paridade de documentação e distribuição localizada](completed/prd-91-doc-parity-localized-distribution.md) | 0.22.0 | 2026-09-29 |
| 92 | [RTL e novos locales (árabe e hebraico)](completed/prd-92-rtl-new-locales.md) | 0.22.0 | 2026-09-29 |
| 93 | [Pipeline de localização contínua (glossário, TM e revisão)](completed/prd-93-continuous-localization-pipeline.md) | 0.22.0 | 2026-09-29 |
| 94 | [Piso de VS Code 1.101 e runtime Node 22](completed/prd-94-vscode-floor-1-101.md) | 0.14.0 | 2026-09-29 |
| 95 | [Modernização do runtime: ESM (.mjs), ES2024 e stdlib Node 24](completed/prd-95-esm-es2023-node22.md) | 0.19.0 | 2026-09-29 |
| 96 | [Site público e landing page via GitHub Pages](completed/prd-96-public-landing-page-github-pages.md) | 0.15.0 | 2026-10-07 |
| 97 | [Documentação no site (Fase 2 da PRD-96)](completed/prd-97-doc-no-site.md) | 0.23.0 | 2026-10-07 |
| 98 | [Anti-drift de documentação: tabelas geradas e vínculo PRD→docs](completed/prd-98-docs-anti-drift.md) | 0.18.0 | 2026-10-08 |
| 99 | [Cérebro reutilizável: guia de uso e reuso do knowledge base](completed/prd-99-brain-reuse.md) | 0.23.0 | 2026-10-09 |
| 100 | [Geração de suíte a partir do package (scaffold avançado)](completed/prd-100-generate-test-suite.md) | 0.16.0 | 2026-10-09 |
| 101 | [Ciclo de vida de conexões: fechar pools ociosos após a execução](completed/prd-101-connection-pool-lifecycle.md) | 0.20.0 | 2026-10-09 |
| 102 | [Observabilidade: tracing e instrumentação de desempenho](completed/prd-102-trace-and-perf-instrumentation.md) | 0.20.0 | 2026-10-09 |
| 103 | [Reindexação incremental de fontes (watcher por-URI)](completed/prd-103-incremental-source-reindex.md) | 0.20.0 | 2026-10-09 |
| 104 | [Cadeia de suprimentos do CI: Dependabot, pin de actions e auditoria de dependências](completed/prd-104-ci-supply-chain.md) | 0.18.0 | 2026-10-09 |
| 105 | [Snippets utPLSQL: biblioteca de annotations e matchers](completed/prd-105-snippets.md) | 0.17.0 | 2026-10-09 |
| 106 | [Harness de performance: fixture em escala e medição por fases](completed/prd-106-perf-harness.md) | 0.20.0 | 2026-10-09 |
| 107 | [Fixture de integração endurecido: usuário sem privilégios e fallbacks](completed/prd-107-unprivileged-fixture.md) | 0.20.0 | 2026-10-09 |
| 108 | [Relatório HTML de cobertura aberto no navegador](completed/prd-108-coverage-html-report.md) | 0.17.0 | 2026-10-09 |
| 109 | [Identidade de linguagem PL/SQL ampliada e languageIds configuráveis](completed/prd-109-language-identity.md) | 0.17.0 | 2026-10-09 |
| 110 | [Hardening defensivo: identificador SQL, redaction de logs e scripts de desenvolvimento](completed/prd-110-defensive-hardening.md) | 0.18.0 | 2026-10-09 |
| 111 | [Decompor `executeRunOracle` e agrupar `OracleRunOptions`](completed/prd-111-decompose-oracle-runner.md) | 0.19.0 | 2026-10-10 |
| 112 | [Auditoria de tratamento de erros: `catch` silenciosos e robustez](completed/prd-112-error-handling-audit.md) | 0.23.0 | 2026-10-10 |
| 113 | [Ampliar o escopo do lint (Biome) para além de `src/`](completed/prd-113-lint-scope.md) | 0.18.0 | 2026-10-10 |
| 114 | [Modernizar o stub de `vscode` e reduzir `any` nos testes](completed/prd-114-vscode-stub-modernization.md) | 0.18.0 | 2026-10-10 |
| 115 | [Fatiar `i18nLocales.ts` por locale](completed/prd-115-split-i18n-locales.md) | 0.22.0 | 2026-10-10 |
| 116 | [Testes diretos dos módulos sem cobertura dedicada](completed/prd-116-direct-module-tests.md) | 0.23.0 | 2026-10-10 |
| 117 | [Testes de propriedade do parser de scripts (`splitScript`)](completed/prd-117-split-script-property-tests.md) | 0.23.0 | 2026-10-10 |
| 118 | [Assinatura de commits e verificação de origem no main](completed/prd-118-commit-signing.md) | 0.18.0 | 2026-10-13 |
| 119 | [Postura de segurança verificável: OSSF Scorecard e proteção de main](completed/prd-119-security-posture-scorecard.md) | 0.18.0 | 2026-10-13 |
| 120 | [Ativação enxuta e validação de setup preguiçosa](completed/prd-120-lean-activation-lazy-setup.md) | 0.20.0 | 2026-10-13 |
| 123 | [Suporte oficial ao Oracle 11g (11.2) em thick mode](completed/prd-123-oracle-11g-support.md) | 0.18.0 | 2026-10-17 |
| 124 | [Upgrade para node-oracledb 26 com matriz e packaging validados](completed/prd-124-oracledb-26-upgrade.md) | 0.19.0 | 2026-10-29 |
| 125 | [Suíte completa em thick e matriz de bancos no CI](completed/prd-125-thick-full-matrix-ci.md) | 0.20.0 | 2026-10-29 |
| 126 | [Cobertura de branches nos módulos críticos e CLIs de release](completed/prd-126-branch-coverage-cli-tests.md) | 0.23.0 | 2026-10-29 |
| 127 | [Piso de VS Code 1.125 e runtime Node 24](completed/prd-127-vscode-floor-1-125.md) | 0.19.0 | 2026-10-30 |
| 128 | [Event bus interno e desacoplamento de callbacks de execução](completed/prd-128-event-bus-internal.md) | 0.21.0 | 2026-10-30 |
| 129 | [Orquestrador de execução com Strategy](completed/prd-129-orchestration-strategy.md) | 0.21.0 | 2026-10-30 |
| 130 | [Validação de configuração e classes de erro tipadas](completed/prd-130-config-validation-typed-errors.md) | 0.21.0 | 2026-10-30 |
| 131 | [Resiliência na descoberta: retry, cache e limpeza de Memento](completed/prd-131-discovery-resilience-cache.md) | 0.21.0 | 2026-10-30 |
| 137 | [Vincular senha da wallet ao connection do perfil (PRD-81 RF3 para wallet)](completed/prd-137-wallet-password-binding.md) | 0.21.0 | 2026-10-30 |
| 138 | [Padrão Strategy para organização da árvore de testes (file/schema/tag)](completed/prd-138-organization-strategy-pattern.md) | 0.21.0 | 2026-10-30 |
| 139 | [Fatiamento do TestStateManager e LRU no coverageStore](completed/prd-139-state-store-slicing-lru.md) | 0.21.0 | 2026-10-30 |
| 146 | [Attestations de proveniência na publicação](completed/prd-146-attestations-publish.md) | 0.20.0 | 2026-11-05 |
| 147 | [Marketplace: superfície dedicada, screenshots e metadata de conversão](completed/prd-147-marketplace-listing-page.md) | 0.20.0 | 2026-11-05 |
| 148 | [Confiabilidade de execução e estado após a auditoria 0.20.0](completed/prd-148-execution-state-reliability.md) | 0.20.1 | 2026-11-07 |
| 149 | [Performance mensurável e qualidade de engenharia](completed/prd-149-performance-engineering-quality.md) | 0.23.0 | 2026-11-07 |
| 150 | [Thick-full verdadeiro: inicialização thick e recuperação do pool após break](completed/prd-150-thick-full-true-pool-recovery.md) | 0.20.1 | 2026-11-07 |

### 🟡 Em desenvolvimento

| # | PRD | Versão | Data |
|---|---|---|---|
| 153 | [Segurança de IA: injeção de prompt e vazamento de dados](in-progress/prd-153-ai-security-prompt-injection-data-egress.md) | 0.24.0 | 2026-11-27 |
| 154 | [AI disclosure e proveniência no desenvolvimento](in-progress/prd-154-ai-disclosure-provenance.md) | 0.24.0 | 2026-11-27 |

### ⚪ Propostos

| # | PRD | Versão | Data |
|---|---|---|---|
| 61 | [Auto-provisionamento do utPLSQL-cli](proposed/prd-61-cli-auto-provision.md) | Suspenso — a reavaliar (PRD-64 removeu o CLI) | 2026-09-06 |
| 121 | [Pacote auditável: source map do bundle no VSIX](proposed/prd-121-auditable-package-sourcemap.md) | 0.24.0 | 2026-10-13 |
| 122 | [Confiança na distribuição: publisher verificado e política de privacidade](proposed/prd-122-marketplace-trust-metadata.md) | 0.24.0 | 2026-10-13 |
| 132 | [UX de execução: dry-run, perfil ativo e jump-to-failure](proposed/prd-132-ux-execution-dryrun-jump.md) | 0.25.0 | 2026-10-30 |
| 133 | [Rate limiting e granularidade de atalhos](proposed/prd-133-rate-limiting-keybindings.md) | 0.25.0 | 2026-10-30 |
| 140 | [Indicador de conexão/perfil no status bar e agrupamento de settings](proposed/prd-140-statusbar-settings-grouping.md) | 0.25.0 | 2026-10-30 |
| 141 | [Walkthrough de onboarding e auditoria de acessibilidade](proposed/prd-141-onboarding-walkthrough-accessibility.md) | 0.25.0 | 2026-10-30 |
| 142 | [Proveniência (SLSA) no release e gate de typecheck no CI](proposed/prd-142-supply-chain-provenance-typecheck-gate.md) | 0.24.0 | 2026-10-30 |
| 143 | [Auditoria de ReDoS/regex e validação de entrada](proposed/prd-143-redos-regex-audit-input-validation.md) | 0.24.0 | 2026-10-30 |
| 144 | [Hardening de segurança do runtime: parsers de relatório, path traversal em views e redação de credenciais](proposed/prd-144-security-runtime-hardening.md) | 0.24.0 | 2026-11-05 |
| 145 | [Segurança do entregável: logging de credenciais, cadeia de build e triagem dos alertas do GitHub](proposed/prd-145-security-alerts-deliverable.md) | 0.24.0 | 2026-11-05 |
| 151 | [CodeLens de debug de teste e suíte](proposed/prd-151-codelens-debug-test.md) | 0.25.0 | 2026-11-07 |
| 155 | [Jev review: packs e profiles por domínio](proposed/prd-155-jev-review-packs-profiles.md) | 0.24.0 | 2026-11-27 |
| 156 | [Guardrail de produção: ambiente tipado, confirmação e status bar em perfis](proposed/prd-156-guardrail-producao-perfis.md) | 0.24.0 | 2026-12-13 |
| 157 | [Validate Setup: diagnósticos de descoberta e quick-fix para NNE](proposed/prd-157-validate-setup-discovery-nne.md) | 0.24.0 | 2026-12-13 |
| 158 | [Publicação no Open VSX Registry a partir do mesmo release](proposed/prd-158-open-vsx-publish.md) | 0.24.0 | 2026-12-13 |
<!-- prd:roadmap:end -->

---

## Estrutura

<!-- prd:estrutura:start -->
```
docs/prd/
├── index.md          ← este arquivo (catálogo + roadmap)
├── template.md       ← molde para novos PRDs
├── completed/        ← já implementados
│   ├── prd-01-java-mode.md
│   ├── prd-02-refactor-extension.md
│   ├── prd-03-ci-lint.md
│   ├── prd-04-expand-tests.md
│   ├── prd-05-progress-cancel.md
│   ├── prd-06-multiroot.md
│   ├── prd-07-upgrade-node-ts.md
│   ├── prd-08-cli-options.md
│   ├── prd-09-cli-info.md
│   ├── prd-10-dynamic-reporters.md
│   ├── prd-11-streaming-results.md
│   ├── prd-12-sql-coverage.md
│   ├── prd-13-oracle-infra.md
│   ├── prd-14-test-schema-packages.md
│   ├── prd-15-integration-tests-real-db.md
│   ├── prd-16-integration-test-invocation-modes.md
│   ├── prd-17-java-args-setting.md
│   ├── prd-18-engine-node-ci.md
│   ├── prd-19-normalize-prd-system.md
│   ├── prd-20-cleanup-deps-config.md
│   ├── prd-21-workflow-improvements.md
│   ├── prd-22-wiki-image-sync.md
│   ├── prd-23-auto-wiki-screenshots.md
│   ├── prd-24-codelens-integration.md
│   ├── prd-25-status-bar-indicator.md
│   ├── prd-26-inline-test-decorations.md
│   ├── prd-27-default-keybindings.md
│   ├── prd-28-plsql-compilation-diagnostics.md
│   ├── prd-29-jump-to-failing-assertion.md
│   ├── prd-30-schema-aware-organization.md
│   ├── prd-31-smart-rerun-patterns.md
│   ├── prd-32-quickfix-setup-diagnostics.md
│   ├── prd-33-plsql-debugger-integration.md
│   ├── prd-34-multi-connection-profiles.md
│   ├── prd-35-windows-coverage-fix.md
│   ├── prd-36-reporter-parse-fix.md
│   ├── prd-37-ts-coverage.md
│   ├── prd-38-connection-pooling.md
│   ├── prd-39-deduplicate-runners.md
│   ├── prd-40-options-object.md
│   ├── prd-41-utplsql-install-verification.md
│   ├── prd-42-suiteparser-annotations.md
│   ├── prd-43-schema-db-discovery.md
│   ├── prd-44-pure-matching.md
│   ├── prd-45-bundle-esbuild.md
│   ├── prd-46-dependency-majors.md
│   ├── prd-47-node-26-toolchain.md
│   ├── prd-48-function-coverage.md
│   ├── prd-49-internacionalizacao.md
│   ├── prd-50-auto-run-on-save.md
│   ├── prd-51-run-by-tag.md
│   ├── prd-52-inline-diff-expected-actual.md
│   ├── prd-53-debug-test-variants.md
│   ├── prd-54-coverage-toggle.md
│   ├── prd-55-tag-organization.md
│   ├── prd-56-duration-persistence.md
│   ├── prd-57-multiroot-root-resolution.md
│   ├── prd-58-run-related-tests.md
│   ├── prd-59-scaffold-suite.md
│   ├── prd-60-branch-coverage-investigation.md
│   ├── prd-62-run-scripts-against-profiles.md
│   ├── prd-63-diagram-i18n.md
│   ├── prd-64-oracle-only-migration.md
│   ├── prd-65-schema-mode-security-fixes.md
│   ├── prd-66-connection-robustness-logging.md
│   ├── prd-67-code-quality-cleanup.md
│   ├── prd-68-restore-oracle-diagnostics-and-reporter.md
│   ├── prd-69-oracle-runner-typed-binds.md
│   ├── prd-70-thick-mode-nne.md
│   ├── prd-71-debugger-dbms-debug-fix.md
│   ├── prd-72-db-test-matrix.md
│   ├── prd-73-compile-for-debug.md
│   ├── prd-74-db-first-discovery.md
│   ├── prd-75-lazy-test-tree.md
│   ├── prd-76-reporter-export.md
│   ├── prd-77-rebuild-annotation-cache.md
│   ├── prd-78-random-test-order.md
│   ├── prd-79-coverage-scope.md
│   ├── prd-80-virtual-db-source.md
│   ├── prd-81-security-hardening.md
│   ├── prd-82-tns-wallet.md
│   ├── prd-83-vsix-package-hygiene.md
│   ├── prd-84-oracle-122-support.md
│   ├── prd-85-brain-source-of-truth.md
│   ├── prd-86-debugger-stop-on-exception.md
│   ├── prd-87-suitepath-results-jump.md
│   ├── prd-88-locale-aware-formatting.md
│   ├── prd-89-pseudo-localization-gate.md
│   ├── prd-90-message-plurals-cldr.md
│   ├── prd-91-doc-parity-localized-distribution.md
│   ├── prd-92-rtl-new-locales.md
│   ├── prd-93-continuous-localization-pipeline.md
│   ├── prd-94-vscode-floor-1-101.md
│   ├── prd-95-esm-es2023-node22.md
│   ├── prd-96-public-landing-page-github-pages.md
│   ├── prd-97-doc-no-site.md
│   ├── prd-98-docs-anti-drift.md
│   ├── prd-99-brain-reuse.md
│   ├── prd-100-generate-test-suite.md
│   ├── prd-101-connection-pool-lifecycle.md
│   ├── prd-102-trace-and-perf-instrumentation.md
│   ├── prd-103-incremental-source-reindex.md
│   ├── prd-104-ci-supply-chain.md
│   ├── prd-105-snippets.md
│   ├── prd-106-perf-harness.md
│   ├── prd-107-unprivileged-fixture.md
│   ├── prd-108-coverage-html-report.md
│   ├── prd-109-language-identity.md
│   ├── prd-110-defensive-hardening.md
│   ├── prd-111-decompose-oracle-runner.md
│   ├── prd-112-error-handling-audit.md
│   ├── prd-113-lint-scope.md
│   ├── prd-114-vscode-stub-modernization.md
│   ├── prd-115-split-i18n-locales.md
│   ├── prd-116-direct-module-tests.md
│   ├── prd-117-split-script-property-tests.md
│   ├── prd-118-commit-signing.md
│   ├── prd-119-security-posture-scorecard.md
│   ├── prd-120-lean-activation-lazy-setup.md
│   ├── prd-123-oracle-11g-support.md
│   ├── prd-124-oracledb-26-upgrade.md
│   ├── prd-125-thick-full-matrix-ci.md
│   ├── prd-126-branch-coverage-cli-tests.md
│   ├── prd-127-vscode-floor-1-125.md
│   ├── prd-128-event-bus-internal.md
│   ├── prd-129-orchestration-strategy.md
│   ├── prd-130-config-validation-typed-errors.md
│   ├── prd-131-discovery-resilience-cache.md
│   ├── prd-137-wallet-password-binding.md
│   ├── prd-138-organization-strategy-pattern.md
│   ├── prd-139-state-store-slicing-lru.md
│   ├── prd-146-attestations-publish.md
│   ├── prd-147-marketplace-listing-page.md
│   ├── prd-148-execution-state-reliability.md
│   ├── prd-149-performance-engineering-quality.md
│   ├── prd-150-thick-full-true-pool-recovery.md
├── in-progress/        ← sendo implementados agora
│   ├── prd-153-ai-security-prompt-injection-data-egress.md
│   ├── prd-154-ai-disclosure-provenance.md
├── proposed/        ← em avaliação
│   ├── prd-61-cli-auto-provision.md
│   ├── prd-121-auditable-package-sourcemap.md
│   ├── prd-122-marketplace-trust-metadata.md
│   ├── prd-132-ux-execution-dryrun-jump.md
│   ├── prd-133-rate-limiting-keybindings.md
│   ├── prd-140-statusbar-settings-grouping.md
│   ├── prd-141-onboarding-walkthrough-accessibility.md
│   ├── prd-142-supply-chain-provenance-typecheck-gate.md
│   ├── prd-143-redos-regex-audit-input-validation.md
│   ├── prd-144-security-runtime-hardening.md
│   ├── prd-145-security-alerts-deliverable.md
│   ├── prd-151-codelens-debug-test.md
│   ├── prd-155-jev-review-packs-profiles.md
│   ├── prd-156-guardrail-producao-perfis.md
│   ├── prd-157-validate-setup-discovery-nne.md
│   ├── prd-158-open-vsx-publish.md
```
<!-- prd:estrutura:end -->

---

## Convenções

- **Nome da nota**: `prd-<NN>-<slug>` (NN = sequencial de 2 dígitos, slug em kebab-case).
- **Status**: `status:` no frontmatter é a fonte da verdade.
- **Versão alvo**: a `minor` seguinte se for feature, `patch` se for bugfix.
- **Rollout**: toda PRD concluída vira um entry no `CHANGELOG.md`. A publicação é
  **exclusivamente pelo workflow do GitHub** (criar release) — `npm run publish`
  local é bloqueado.

## Publicação

**NÃO usar `npm run publish` ou `npx vsce publish` localmente.** A publicação é
feita automaticamente pelo workflow `.github/workflows/publish.yml` quando uma
release é publicada no GitHub. O único comando local válido para distribuição é
`npm run package` (gera `.vsix` para testes internos).

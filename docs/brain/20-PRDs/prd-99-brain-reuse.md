---
tipo: prd
id: PRD-99
aliases: [PRD-99]
status: in-progress
titulo: "Cérebro reutilizável: guia de uso e reuso do knowledge base"
versao: "0.23.0"
data: "2026-10-09"
autor: "Gil Cleber"
versao_titulo: "0.23.0 — Docs e qualidade residual"
verificado: 2026-12-04
regras: ["BR-DOC-004"]
docs: ["CHANGELOG", "README", "wiki/Knowledge-base.md", "wiki/Contributing.md"]
tags: [prd]
---

# PRD-99 — Cérebro reutilizável: guia de uso e reuso do knowledge base

| Campo | Valor |
|---|---|
| Autor | Gil Cleber |
| Data | 2026-10-09 |
| Componente | Documentação pública (vault + README + wiki/site) |
| Versão alvo | 0.23.0 |
| Arquivos afetados | `docs/brain/README.md`, `docs/brain/60-README/README (extensão).md` (+ 23 variantes), `docs/brain/70-Wiki/Contributing.md` (ou nova página), `LICENSE`/`NOTICE`, `scripts/brain*.cjs` (documentação), `site/**` (fase 2) |
| Esforço estimado | 1–2 dias |
| Complexidade | Baixa-Média |

## 1. Resumo

O **second brain** (`docs/brain/`) é público (versionado no repo) e rico — mas está
documentado **para os contribuidores do próprio projeto** (abrir no Obsidian, MCP,
grafo). Falta orientar **quem quer usar o conteúdo**: o que é, como navegar, o que
é reutilizável (schema das camadas, rastreabilidade, templates, pipeline) e a
**licença/atribuição**. Esta PRD cria esse guia e torna o cérebro **descobrível** e
**reutilizável** por terceiros.

## 2. Contexto e problema

- `docs/brain/` tem **611 arquivos** versionados, com camadas de conhecimento
  (`BR-*`, `SEC-*`, `NFR-*`, `PAT-*`, `TPL-*`, `GLOSS-*`, `ERR-*`, `ADR-*`), PRDs,
  MOCs com Dataview e rastreabilidade código/teste (`implementacao:`/`testes:`).
- O `docs/brain/README.md` é um ótimo guia **interno**, mas:
  - não explica a um **terceiro** o valor nem como aproveitar;
  - não diz o que é **reutilizável** (e o que é específico deste projeto);
  - não trata **licença/atribuição** (o repo é MIT, mas os docs não são citados);
  - o **README principal não menciona o cérebro** — quem chega pelo repo/Marketplace
    não sabe que existe um knowledge base.
- O pipeline (`brain:sync`/`brain:build`/`check`/`rules`/`gaps`) e os templates
  (`_templates/`) são **reutilizáveis** por outros projetos, mas isso não está
  documentado.

## 3. Objetivos / Não-objetivos

**Objetivos**
- Dar um **guia de uso** (navegar/entender) e um **guia de reuso** (copiar/adaptar)
  do cérebro, voltados a **terceiros**.
- Tornar o cérebro **descobrível** (README principal e/ou wiki/site).
- Deixar explícita a **licença** (MIT) e um pedido **opcional** de atribuição.
- Documentar o **kit reutilizável**: estrutura de pastas, templates, scripts do
  pipeline e as convenções de frontmatter/IDs.

**Não-objetivos**
- Mudar o **schema** interno das camadas ou os IDs.
- Traduzir o guia para os 24 idiomas (no máximo EN; variantes depois).
- Transformar o cérebro num **repositório separado**.
- Extrair automaticamente o conhecimento para outros formatos (site/Docsify etc.).

## 4. Requisitos

### RF1 — Guia de reuso no `docs/brain/README.md`

Nova seção **"Reutilizar este cérebro (para outros projetos)"**, com:
- **o que é** (knowledge base versionado, fonte da verdade do texto humano) e
  **como navegar** (comece por `Home`; MOCs por camada; IDs como `BR-*`/`NFR-*`);
- **o que copiar** (estrutura de pastas, `_templates/`, os scripts
  `scripts/brain*.cjs`, as convenções de frontmatter e o pipeline);
- **o que adaptar** (nomes de camadas, MOCs, `brain:gaps`/`brain:rules` conforme o
  domínio);
- **licença e atribuição** (ver RF3).

### RF2 — Descoberta (README principal e wiki/site)

- Mencionar o cérebro na nota do vault `60-README/README (extensão).md` (logo do
  README), com link para `docs/brain/README.md` — e regenerar as **23 variantes**.
- Publicar o guia no **wiki** (página `70-Wiki/Knowledge-base.md`, via `publicar:`,
  com link cruzado em `Contributing.md`) e, na fase 2, no **site** (PRD-97).

### RF3 — Licença e atribuição

- Declarar explicitamente que **os documentos do cérebro são MIT** (como o repo),
  citando o `LICENSE`; adicionar um **`NOTICE`** (ou seção no README) com o pedido
  **opcional** de atribuição ("se reutilizar, cite o projeto e linke de volta").
- Deixar claro o que **não** é licenciado junto (marcas `utPLSQL`/`Oracle`,
  screenshots de terceiros, etc.).

### RF4 — Kit reutilizável (documentação + amostra)

- Documentar o **pipeline** (`brain:sync`/`build`/`check`/`rules`/`gaps`) e o que
  ele exige (Node, estrutura de pastas, blocos `brain:auto:*`).
- Apontar os **templates** (`_templates/template-*`) e as **MOCs** como ponto de
  partida; opcionalmente, um guia curto "**comece um cérebro no seu projeto**"
  (checklist passo a passo).

### RF5 — Publicação e rastreio

- A página de reuso entra no `brain:build` (`publicar:`) e é coberta por
  `docs:check`/`brain:gaps`.
- Opcional: post de feature no LinkedIn (`docs/linkedin/features/37-…`) sobre o
  cérebro reutilizável.

**Não-funcionais**
- RNF1 — Sem novas dependências; edição de notas do vault + `brain:build`.
- RNF2 — Manter o vault como fonte canônica e o CI de drift
  (`brain:ci` + `git diff --exit-code`).
- RNF3 — O guia deve ser útil **sem** exigir Obsidian (markdown puro navegável no
  GitHub), com o Obsidian como "bônus".

## 5. Solução proposta

- Editar a **nota** `docs/brain/README.md` (seção de reuso + licença/atribuição) e a
  nota do README principal (menção + link).
- Criar a página publicável `70-Wiki/Knowledge-base.md` (guia de uso/reuso, com
  `publicar: docs/wiki/Knowledge-base.md`) e linká-la em `Contributing.md`.
- Adicionar `NOTICE` (ou seção equivalente) para licença/atribuição.
- (Fase 2) publicar a página no **site** (junto da PRD-97).

## 6. Configuração

Nenhuma setting/comando da extensão. Eventual script de doc (nenhum obrigatório).

## 7. Plano de testes

- **Unitários**: `docsFidelity`/`brainBuild` (a nova página publicada entra nos
  checks); `brain:gaps` cobre os arquivos novos.
- **Integração**: não aplicável.
- **Validação manual**: abrir `docs/brain/README.md` e `docs/wiki/Knowledge-base.md`
  renderizados no GitHub e conferir links; rodar `brain:ci`/`docs:check`.

## 8. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Guia virar texto longo e desatualizar | Foco em "o que é/para que serve/como reusar"; o detalhe operacional fica nos MOCs/notas |
| Ambiguidade de licença (docs vs código) | Declarar MIT explicitamente + `NOTICE`; listar exceções (marcas/screenshots) |
| Duplicar o guia interno do `README.md` | Separar: "uso interno" (Obsidian/MCP) × "reuso por terceiros" |
| Tradução das 23 variantes | Limitar a EN neste escopo; variantes depois, se houver demanda |

## 9. Rollout

- **0.23.0** (docs e qualidade residual; junto de PRD-97).
- Registrar no `CHANGELOG.md`; opcional post de feature no LinkedIn.
- Publicação via **GitHub release** (`publish.yml`), como sempre.

## 10. Critérios de aceite

- `docs/brain/README.md` tem a seção de **reuso** (o que copiar/adaptar) e a de
  **licença/atribuição**.
- O **README principal** menciona o cérebro com link; as **23 variantes** também
  (via `brain:build`).
- Existe uma página **publicada** no wiki (e, na fase 2, no site) explicando uso e
  reuso.
- `NOTICE`/seção de licença deixa claro o MIT e as exceções.
- `brain:ci`/`docs:check`/`brain:gaps` verdes; sem drift.

## 11. Questões em aberto (resolvidas)

- Licença dos **docs**: **MIT** para texto e código, com pedido opcional de
  atribuição no `NOTICE`.
- Nível de detalhe do "kit": documentar o pipeline e apontar templates/MOCs,
  com um checklist curto; sem exemplo executável separado.
- Publicar o guia no site já na 0.23.0: **sim**, via PRD-97 (a página entra no
  `brain:build` e no `site/docs`).
- Marketplace: o README (e o link para o cérebro) já é a vitrine; sem ação extra.

## 12. Impacto no cérebro

Regra: [[BR-DOC-004 - Knowledge base publico, licenciado e documentado para reuso|BR-DOC-004]]
— RF1–RF4 (`implementacao:` + `testes:`), com vínculo bidirecional PRD ↔ regra.

RNFs sem regra: RNF1 (sem dependências), RNF2 (drift no CI) e RNF3 (markdown puro)
são verificados por `brain:ci`/`docs:check` e revisão manual.

## Impacto nas docs

O `README` (24 variantes) passa a apontar para o cérebro público; o guia de reuso
vive em `wiki/Knowledge-base.md` (publicado no site pela PRD-97) e é linkado em
`wiki/Contributing.md`; o `NOTICE` declara a licença MIT dos documentos e as
exceções. `CHANGELOG` é atualizado no release da 0.23.0.

<!-- prd:PRD-99 -->

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - PRDs]]
- 📐 Regras: [[BR-DOC-004 - Knowledge base publico, licenciado e documentado para reuso|BR-DOC-004]]
- 🔗 PRDs relacionados: [[prd-97-doc-no-site|PRD-97]]
- 🔗 Mesma versão (0.23.0): [[prd-97-doc-no-site|PRD-97]] · [[prd-112-error-handling-audit|PRD-112]] · [[prd-116-direct-module-tests|PRD-116]] · [[prd-117-split-script-property-tests|PRD-117]] · [[prd-126-branch-coverage-cli-tests|PRD-126]]
- 🎯 RF1 — Guia de reuso no `docs/brain/README.md` → [[BR-DOC-004 - Knowledge base publico, licenciado e documentado para reuso|BR-DOC-004]]
- 🎯 RF2 — Descoberta (README principal e wiki/site) → [[BR-DOC-004 - Knowledge base publico, licenciado e documentado para reuso|BR-DOC-004]]
- 🎯 RF3 — Licença e atribuição → [[BR-DOC-004 - Knowledge base publico, licenciado e documentado para reuso|BR-DOC-004]]
- 🎯 RF4 — Kit reutilizável (documentação + amostra) → [[BR-DOC-004 - Knowledge base publico, licenciado e documentado para reuso|BR-DOC-004]]
- 🚀 ⬅️ release anterior: [[prd-115-split-i18n-locales|PRD-115 (0.22.0)]] · ➡️ próxima release: [[prd-121-auditable-package-sourcemap|PRD-121 (0.24.0)]]
<!-- brain:auto:end -->

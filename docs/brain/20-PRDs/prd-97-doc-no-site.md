---
tipo: prd
id: PRD-97
aliases: [PRD-97]
status: in-progress
titulo: "Documentação no site (Fase 2 da PRD-96)"
versao: "0.23.0"
data: "2026-10-07"
autor: "Gil Cleber"
versao_titulo: "0.23.0 — Docs e qualidade residual"
verificado: 2026-12-04
regras: ["BR-SITE-001", "BR-SITE-002"]
docs: ["CHANGELOG", "wiki/Architecture.md"]
tags: [prd]
---

# PRD-97 — Documentação no site (Fase 2 da PRD-96)

| Campo | Valor |
|---|---|
| Autor | Gil Cleber |
| Data | 2026-10-07 |
| Componente | Site público (`site/`) |
| Versão alvo | 0.23.0 |
| Arquivos afetados | `scripts/brain-build.cjs`, `site/**`, `docs/brain/70-Wiki/**`, `.github/workflows/pages.yml` |
| Esforço estimado | 2–3 dias |
| Complexidade | Média |

## 1. Resumo

Segunda fase da PRD-96: levar a **documentação completa** para dentro do site
público. Hoje a landing page existe, mas as **26 páginas** de `docs/wiki/`
continuam só no GitHub Wiki — que é `noindex` e portanto não aparece em
buscadores. Esta PRD porta essas páginas para `site/docs/`, reescreve os links
(formato wiki → web), gera o `sitemap.xml` completo e avalia `hreflang`.

## 2. Contexto e problema

A PRD-96 entregou a landing page indexável, mas o conteúdo profundo (instalação,
conexão, cobertura, debugger, configuração…) permanece invisível: o GitHub
responde `x-robots-tag: none` nas páginas do Wiki. Sem portar a doc, o site
indexa apenas uma URL e a maior parte do material do projeto segue fora do
Google/Bing.

Os arquivos em `docs/wiki/**` são **gerados** do vault (`70-Wiki`) com links no
formato `[Texto](Pagina)` (sem `.md`), pensados para o Wiki — não funcionam como
estão num site estático.

## 3. Objetivos / Não-objetivos

**Objetivos**
- Publicar `docs/wiki/**` como `site/docs/**`, renderizados como páginas
  navegáveis, a partir da mesma fonte (vault `70-Wiki`)
- Reescrever links wiki → web (incl. `_Sidebar`) e gerar índice/navegação
- `sitemap.xml` completo (uma `<loc>` por página) e `lastmod`
- Avaliar `hreflang` reaproveitando os 23 READMEs de idioma
- Manter a governança: `docs:check` valida o site inteiro; `brain:gaps` idem

**Não-objetivos**
- Domínio próprio (fase 3, opcional)
- Reescrever o conteúdo da doc (só portar; o vault continua canônico)
- Traduzir as páginas de doc (apenas `hreflang` a partir dos READMEs)

## 4. Requisitos

### RF1 — Portar `docs/wiki/**` para `site/docs/**`

As 26 páginas (menos `_Sidebar`) viram páginas do site, geradas do vault (mesma
fonte que alimenta o Wiki), com um layout comum (navegação lateral + topo).

### RF2 — Reescrita de links wiki → web

Converter os links `[Texto](Pagina)` para caminhos relativos do site
(`docs/Pagina.html`), resolver a `_Sidebar` como navegação e o `README` como home.

### RF3 — Sitemap completo

`sitemap.xml` com todas as páginas (home + docs), com `lastmod`.

### RF4 — `hreflang` (avaliar)

Usar os 23 READMEs de idioma para `hreflang`/`x-default`; decidir se vale a pena
por página ou só na home.

### RF5 — Decisão sobre o GitHub Wiki

Manter o Wiki (`noindex`, arquivo) ou aposentar a publicação, com a doc pública
passando a ser o site. Se mantiver, apontar `canonical` do Wiki para o site.

**Não-funcionais**
- RNF1 — Nenhuma página do site entra no VSIX (`.vscodeignore` cobre `site/**`)
- RNF2 — `brain:ci` + `docs:check` verdes; `docs/wiki/**` continua íntegro
- RNF3 — Lighthouse mobile ≥ 90 nas páginas de doc

## 5. Solução proposta

- **Geração**: `scripts/site-docs.cjs` renderiza o `docs/wiki/**` (já gerado do
  vault) com **markdown-it** (devDependency) e layout comum; o `brain:build`
  chama a geração e o `-- check` detecta drift.
- **Estrutura**: `site/docs/<slug>.html` + `site/docs/docs.css`; a navegação vem
  da `_Sidebar`.
- **Links**: reescrita no renderer (`Page` → `Page.html`, `Home` → `index.html`,
  `.md` → `.html`, `../../prd` → GitHub, imagens preservadas).
- **Sitemap**: `site/sitemap.xml` completo (home + docs), com `lastmod` do
  frontmatter `verificado`.
- **Wiki**: mantido como arquivo `noindex`; a versão canônica/indexável é o site.

## 6. Configuração

Nenhuma setting/comando novo. `pages.yml` passa a publicar também `site/docs/**`
(já coberto por `site/**`).

## 7. Plano de testes

- **Unitários**: reescrita de links e geração de sitemap (funções puras no
  `brain-build`/`docs-check`).
- **CI**: `docs:check` valida cada página (title/canonical/h1) e o sitemap.
- **SEO**: Rich Results/Lighthouse por amostra; conferir indexação de algumas páginas.
- **Regressão**: `npm run brain:ci`, `npm run docs:check`.

## 8. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Links wiki quebrarem na conversão | testes unitários da reescrita + `docs:check` de links locais |
| Conteúdo duplicado Wiki ↔ site | `canonical` (site) ou aposentar o Wiki (RF5) |
| Crescimento da banda (>100 GB/mês soft) | conteúdo leve; SSG estático; CDN se preciso |
| Portar a doc virar reescrita | manter o vault canônico e só transformar no build |

## 9. Rollout

- 0.23.0: portar `docs/wiki/**` + sitemap completo; decidir `hreflang`/Wiki.
- Entry no `CHANGELOG.md`; regra nova (proposta: `BR-SITE-002`) na conclusão.

## 10. Critérios de aceite

- [ ] `site/docs/**` com as páginas da doc, navegáveis e sem links quebrados
- [ ] `sitemap.xml` lista home + todas as páginas
- [ ] `docs:check` valida cada página (title/canonical/h1) e o sitemap
- [ ] `brain:ci` + `docs:check` verdes; `brain:gaps` cobre `site/**`
- [ ] Decisão sobre o Wiki registrada (manter com `canonical` ou aposentar)

## 11. Questões em aberto (resolvidas)

- Markdown→HTML próprio vs SSG? **markdown-it** (CJS, build-time) + reescrita
  própria de links; sem SSG.
- `hreflang` por página ou só na home? **Adiado**: a doc é publicada só em
  inglês; os READMEs representam os idiomas da extensão, não traduções da doc.
- Busca no site (Pagefind/Lunr)? **Fora do escopo** desta fase.

## 12. Impacto no cérebro

Regras:

- [[BR-SITE-002 - Documentacao do projeto publicada no site com links reescritos|BR-SITE-002]]
  — RF1/RF2/RF3/RF5 (`implementacao:` + `testes:`).
- [[BR-SITE-001 - Landing page gerada de site e publicada no GitHub Pages, sem noindex|BR-SITE-001]]
  — ampliada para cobrir `site/docs` e o gerador `site-docs.cjs`.

RNFs sem regra: RNF1 (VSIX), RNF3 (Lighthouse) — verificados por `.vscodeignore`
e auditoria manual/CI.

## Impacto nas docs

`site/docs/**` publica as 26 páginas da wiki com navegação, links reescritos e
canonical; `site/sitemap.xml` passa a listar home + docs; o GitHub Wiki fica
como arquivo `noindex`. `wiki/Architecture.md` documenta o gerador e o
`docs-check` valida cada página. `CHANGELOG` entra no release da 0.23.0.

<!-- prd:PRD-97 -->

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - PRDs]]
- 📐 Regras: [[BR-SITE-001 - Landing page gerada de site e publicada no GitHub Pages, sem noindex|BR-SITE-001]] · [[BR-SITE-002 - Documentacao do projeto publicada no site com links reescritos|BR-SITE-002]]
- 🔗 PRDs relacionados: [[prd-96-public-landing-page-github-pages|PRD-96]]
- ⚙️ Pipelines: [[PIPE-pages - Deploy Pages|PIPE-pages]]
- 🔗 Mesma versão (0.23.0): [[prd-99-brain-reuse|PRD-99]] · [[prd-112-error-handling-audit|PRD-112]] · [[prd-116-direct-module-tests|PRD-116]] · [[prd-117-split-script-property-tests|PRD-117]] · [[prd-126-branch-coverage-cli-tests|PRD-126]]
- 🎯 RF1 — Portar `docs/wiki/**` para `site/docs/**` → [[BR-SITE-002 - Documentacao do projeto publicada no site com links reescritos|BR-SITE-002]]
- 🎯 RF2 — Reescrita de links wiki → web → [[BR-SITE-002 - Documentacao do projeto publicada no site com links reescritos|BR-SITE-002]]
- 🎯 RF3 — Sitemap completo → [[BR-SITE-002 - Documentacao do projeto publicada no site com links reescritos|BR-SITE-002]]
- 🎯 RF5 — Decisão sobre o GitHub Wiki → [[BR-SITE-002 - Documentacao do projeto publicada no site com links reescritos|BR-SITE-002]]
- 🎯 RNF2 — `brain:ci` + `docs:check` verdes; `docs/wiki/**` continua íntegro → [[BR-SITE-001 - Landing page gerada de site e publicada no GitHub Pages, sem noindex|BR-SITE-001]]
- 🚀 ⬅️ release anterior: [[prd-115-split-i18n-locales|PRD-115 (0.22.0)]] · ➡️ próxima release: [[prd-121-auditable-package-sourcemap|PRD-121 (0.24.0)]]
<!-- brain:auto:end -->

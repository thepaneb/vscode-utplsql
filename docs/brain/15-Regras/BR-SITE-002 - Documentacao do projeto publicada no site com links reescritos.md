---
id: BR-SITE-002
aliases: [BR-SITE-002]
tipo: regra
titulo: Documentação do projeto publicada no site com links reescritos
dominio: site
status: ativo
severidade: baixa
interno: true
fonte: codigo
verificado: 2026-12-04
implementacao: ["scripts/site-docs.cjs", "scripts/brain-build.cjs", "scripts/docs-check.cjs"]
testes: ["src/test/unit/siteDocs.test.ts"]
prds: ["PRD-97"]
requisitos: ["PRD-97/RF1", "PRD-97/RF2", "PRD-97/RF3", "PRD-97/RF5"]
relacionado: ["BR-SITE-001"]
tags: [site, docs, seo]
---

# BR-SITE-002 — Documentação do projeto publicada no site com links reescritos

## Enunciado

As páginas de `docs/wiki/**` são publicadas como `site/docs/<slug>.html` por
`scripts/site-docs.cjs` (chamado pelo `brain:build`), com layout/nav comuns. A
reescrita converte links wiki → `.html` (`Page`/`Page.md`, `Home` → `index.html`),
mantém imagens e manda links de repositório para o GitHub. O `site/sitemap.xml`
lista a home e todas as páginas de doc com `lastmod`; o `docs-check` valida
`title`, `description`, `canonical`, `h1`, links locais e presença no sitemap.

O GitHub Wiki permanece como arquivo `noindex`; a superfície canônica/indexável
da documentação é o site.

## Pré-condições

`docs/wiki/**` gerado do vault `70-Wiki` e `site/**` publicado pelo `pages.yml`.

## Exceções

Imagens referenciadas que não existem no wiki são exibidas como texto
`[alt]` no site, em vez de `<img>` quebrada. A doc é publicada apenas em inglês;
`hreflang` para os READMEs fica fora desta fase.

## Justificativa

O Wiki do GitHub responde `x-robots-tag: none`; sem a cópia estática a maior
parte da documentação fica fora de buscadores. A geração a partir da mesma fonte
evita drift e o `docs-check` mantém a navegação/sitemap honestos.

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Regras]]
- 📄 PRDs: [[prd-97-doc-no-site|PRD-97]]
- 🎯 Requisitos: [[prd-97-doc-no-site|PRD-97 RF1]] · [[prd-97-doc-no-site|PRD-97 RF2]] · [[prd-97-doc-no-site|PRD-97 RF3]] · [[prd-97-doc-no-site|PRD-97 RF5]]
- 🧩 Código: [[COD - site-docs.cjs]] · [[COD - brain-build.cjs]] · [[COD - docs-check.cjs]]
- 🧪 Testes: [[TST - siteDocs.test.ts]]
- 🔗 BR-SITE-001
- ↩️ Referenciada por: [[Architecture]] · [[prd-97-doc-no-site|PRD-97]]
<!-- brain:auto:end -->

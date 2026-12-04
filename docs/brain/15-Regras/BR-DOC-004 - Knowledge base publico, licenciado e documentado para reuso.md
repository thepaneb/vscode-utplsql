---
id: BR-DOC-004
aliases: [BR-DOC-004]
tipo: regra
titulo: Knowledge base publico, licenciado e documentado para reuso
dominio: documentacao
status: ativo
severidade: baixa
interno: true
fonte: prd
verificado: 2026-12-04
implementacao: ["docs/brain/README.md", "docs/brain/70-Wiki/Knowledge-base.md", "docs/brain/60-README/README (extensão).md", "NOTICE"]
testes: ["src/test/unit/brainBuild.test.ts", "src/test/unit/docsFidelity.test.ts"]
prds: ["PRD-99"]
requisitos: ["PRD-99/RF1", "PRD-99/RF2", "PRD-99/RF3", "PRD-99/RF4"]
tags: [docs, brain, licenca]
---

## Enunciado

O vault `docs/brain/` é um **knowledge base público**, versionado no repositório
e licenciado sob **MIT** (como o código). O `README` do projeto — a nota canônica
e as 23 variantes — aponta para [`docs/brain/README.md`](../../docs/brain/README.md),
e a página wiki `Knowledge-base` publica o guia de uso/reuso: o que copiar
(estrutura, `_templates/`, pipeline `brain*`, convenções de frontmatter/IDs), o
que adaptar e como começar um cérebro em outro projeto.

A licença e o pedido **opcional** de atribuição ficam no `NOTICE`; marcas e
conteúdo de terceiros não são relicenciados.

## Pré-condições

A nota `70-Wiki/Knowledge-base.md` tem `publicar: docs/wiki/Knowledge-base.md` e
`regras: ["BR-DOC-004"]`; o `brain:build` gera a página do wiki (e, com a PRD-97,
a versão do site). O `NOTICE` está na raiz do repositório.

## Exceções

O guia é publicado em inglês; a menção no README é uma linha curta em inglês nas
variantes (o guia completo não é traduzido). Obsidian/MCP/Dataview são opcionais:
o conteúdo precisa ser navegável em Markdown puro no GitHub.

## Justificativa

O cérebro tem valor para terceiros, mas estava documentado apenas para os
contribuidores internos. Explicitar o que é reutilizável, a licença e o caminho
de entrada torna o conhecimento descobrível sem duplicar o guia interno.

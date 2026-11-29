---
name: linkedin-audit
description: Run and interpret the deterministic audit of the local LinkedIn posts and articles (PT/EN parity, cards, fixed links, queue state, article status/cover, stale labels). Use before publishing, after changing features/settings, before a release, or when asked to "auditar posts", "checar LinkedIn", "posts em falta" or "conferir os artigos".
compatibility: opencode
---

# LinkedIn Audit

`scripts/linkedin-audit.cjs` cobre o que o check de perfil
(`linkedin-drift.cjs`) e o gate de features (`docs-features-check.cjs`) não
cobrem: o conteúdo e o estado dos posts e artigos.

## Comando

```sh
npm run linkedin:audit
# equivalente:
node scripts/linkedin-audit.cjs --check
node scripts/linkedin-audit.cjs --warn   # imprime e sai 0
```

Sem `docs/linkedin` (CI ou clone sem a pasta local), imprime `SKIP` e sai 0.

## O que verifica

- paridade numérica PT/EN dos 44 posts de feature;
- card 1200x627 presente e legível nos dois idiomas;
- links fixos (site, GitHub, Marketplace), hashtags e limite de 3000 caracteres;
- estado `published.json` / `published.pt.json`: arquivo existe, URN/URL/data,
  imagem e status pendente/falha;
- artigos: status/URL, capa 1200x644, crédito/legenda, imagens e links no
  markdown;
- avisos de conteúdo: gancho sem emoji, rótulos `Run*`/`Rerun*` em post PT,
  rascunho de artigo sem crédito/legenda;
- erros de conteúdo: termos obsoletos (`type_mapping`, `build_file_mappings`,
  `ut_file_mapper`).

## Como interpretar

- **Erro** (`✗`): corrija antes de publicar; `npm run linkedin:audit` sai 1.
- **Aviso** (`AVISO`): revise, mas não bloqueia. Pode ser histórico ou um ajuste
  de tom.
- `--warn` serve para ambiente/CI sem a pasta local; não use para esconder um
  erro numa publicação real.

## Fluxo de manutenção

1. Rode `npm run linkedin:check` (perfil/About) e `npm run linkedin:audit`.
2. Corrija erros de estrutura (post/card/estado/artigo).
3. Revise avisos de conteúdo (rótulos, ganchos, rascunhos).
4. Se for artigo, use a skill `linkedin-articles`.
5. Se for post/fila, use a skill `linkedin-posts`.
6. Se o índice do vault mudar, rode `npm run brain:sync` e `npm run brain:check`.

A auditoria é **read-only**: nunca publique ou edite o LinkedIn por causa de um
achado. Publicação exige instrução explícita do mantenedor.

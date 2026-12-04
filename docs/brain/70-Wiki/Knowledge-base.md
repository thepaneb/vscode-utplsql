---
tipo: wiki
status: ativo
titulo: "Knowledge base"
publicar: docs/wiki/Knowledge-base.md
verificado: 2026-12-04
regras: ["BR-DOC-004"]
tags: [wiki, brain, docs]
---

# Knowledge base

The project keeps a public **second brain** in
[`docs/brain/`](https://github.com/thepaneb/vscode-utplsql/tree/main/docs/brain):
a versioned Markdown knowledge base that is the source of truth for the text
artifacts (README, wiki, functional docs, PRDs and the site).

You can read it without Obsidian — every file is plain Markdown. Obsidian adds
the graph, backlinks and Dataview queries, but it is optional.

## What is inside

- **Rules** (`BR-*`, `SEC-*`), **NFRs** (`NFR-*`), **decisions** (`ADR-*`),
  **errors** (`ERR-*`), **glossary** (`GLOSS-*`), patterns and templates.
- **PRDs** with status, requirements and traceability to code and tests.
- **MOCs** (Maps of Content) that group notes by layer and topic.
- Generated artifacts: README variants, wiki pages, functional docs and PRDs
  under `docs/prd/`.

Start at
[`docs/brain/README.md`](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md)
and follow the MOCs linked there.

## What is reusable

The **method** is reusable, not the project facts:

- the folder layout and frontmatter/ID conventions (`BR-*`, `NFR-*`, `PRD-*`…);
- the [`_templates/`](https://github.com/thepaneb/vscode-utplsql/tree/main/docs/brain/_templates)
  for rules, NFRs, ADRs, errors, glossary, PRDs, bugs and daily notes;
- the pipeline in `scripts/`:
  [`brain.cjs`](https://github.com/thepaneb/vscode-utplsql/blob/main/scripts/brain.cjs)
  (sync/check),
  [`brain-build.cjs`](https://github.com/thepaneb/vscode-utplsql/blob/main/scripts/brain-build.cjs)
  (vault → artifacts),
  [`brain-rules.cjs`](https://github.com/thepaneb/vscode-utplsql/blob/main/scripts/brain-rules.cjs)
  (schema and links) and
  [`brain-gaps.cjs`](https://github.com/thepaneb/vscode-utplsql/blob/main/scripts/brain-gaps.cjs)
  (repo coverage);
- the automatic blocks (`<!-- brain:auto:* -->`) and the traceability fields
  (`implementacao:`, `testes:`, `prds:`, `requisitos:`).

Adapt the layer names, MOCs, source/target paths and rule set to your domain.
The content of this vault describes a VS Code extension for utPLSQL; copy the
process, not the facts.

## Pipeline

| Command | Purpose |
|---|---|
| `npm run brain:sync` | Code facts → vault (settings, commands, modules, MOCs) |
| `npm run brain:build` | Vault → READMEs, wiki, functional docs, PRDs, site |
| `npm run brain:check` | Validate vault links |
| `npm run brain:rules` | Validate rule schema and PRD ↔ rule links |
| `npm run brain:gaps` | Files without a reference in the brain (advisory) |
| `npm run brain:ci` | sync + build + check + rules + gaps (CI) |

Run `brain:ci` followed by `git diff --exit-code` in CI so the vault and the
generated artifacts cannot drift.

## License and attribution

The documents under `docs/` (including `docs/brain/`) are licensed under the
**MIT** License, the same as the code — see
[`LICENSE`](https://github.com/thepaneb/vscode-utplsql/blob/main/LICENSE) and
[`NOTICE`](https://github.com/thepaneb/vscode-utplsql/blob/main/NOTICE).

Reuse is free. If it is useful, please cite the project and link back — an
optional request, not a condition of the license. Trademarks (`utPLSQL`,
`Oracle`, `VS Code`) and third-party screenshots or quoted content are not
relicensed by this project.

## See also

- [Contributing](Contributing.md)
- [Architecture](Architecture.md)
- [PRDs and Roadmap](PRDs.md)

<!-- prd:PRD-99 -->

---
id: PIPE-semgrep
aliases: [PIPE-semgrep]
tipo: pipeline
titulo: "Semgrep"
arquivo: ".github/workflows/semgrep.yml"
gatilhos: [pull_request, push, schedule, workflow_dispatch]
jobs: [semgrep]
gerado: true
tags: [pipeline, ci]
---

# PIPE-semgrep — Semgrep

Workflow [`semgrep.yml`](../../../.github/workflows/semgrep.yml) — **gerado** por `npm run brain:sync`.

## Gatilhos

- `pull_request`
- `push`
- `schedule`
- `workflow_dispatch`

## Jobs

- `semgrep`

## Passos

- `uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7`
- `run: |`
- `run: |`
- `run: |`
- `uses: github/codeql-action/upload-sarif@1bd86f2fdb4b86187fa4059f16f31a3202acc9ea # v4.39.4`

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Stack]]
<!-- brain:auto:end -->

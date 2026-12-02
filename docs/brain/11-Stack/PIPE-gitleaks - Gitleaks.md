---
id: PIPE-gitleaks
aliases: [PIPE-gitleaks]
tipo: pipeline
titulo: "Gitleaks"
arquivo: ".github/workflows/gitleaks.yml"
gatilhos: [pull_request, push, schedule, workflow_dispatch]
jobs: [gitleaks]
gerado: true
tags: [pipeline, ci]
---

# PIPE-gitleaks — Gitleaks

Workflow [`gitleaks.yml`](../../../.github/workflows/gitleaks.yml) — **gerado** por `npm run brain:sync`.

## Gatilhos

- `pull_request`
- `push`
- `schedule`
- `workflow_dispatch`

## Jobs

- `gitleaks`

## Passos

- `uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7`
- `run: |`
- `uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7`
- `uses: github/codeql-action/upload-sarif@1bd86f2fdb4b86187fa4059f16f31a3202acc9ea # v4.39.4`

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Stack]]
<!-- brain:auto:end -->

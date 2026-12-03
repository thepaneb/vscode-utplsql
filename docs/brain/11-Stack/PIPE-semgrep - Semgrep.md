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
- `uses: github/codeql-action/upload-sarif@915412ff23e8b7659517e607487dbeae018f2934 # v4.39.5`

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Stack]]
<!-- brain:auto:end -->

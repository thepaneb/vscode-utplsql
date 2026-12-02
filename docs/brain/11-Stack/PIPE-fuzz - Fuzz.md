---
id: PIPE-fuzz
aliases: [PIPE-fuzz]
tipo: pipeline
titulo: "Fuzz"
arquivo: ".github/workflows/fuzz.yml"
gatilhos: [pull_request, push, schedule, workflow_dispatch]
jobs: [split-script]
gerado: true
tags: [pipeline, ci]
---

# PIPE-fuzz — Fuzz

Workflow [`fuzz.yml`](../../../.github/workflows/fuzz.yml) — **gerado** por `npm run brain:sync`.

## Gatilhos

- `pull_request`
- `push`
- `schedule`
- `workflow_dispatch`

## Jobs

- `split-script`

## Passos

- `uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7`
- `uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7`
- `run: npm ci`
- `run: npm run compile`
- `run: node --experimental-test-module-mocks --require ./scripts/test-setup.cjs --test out/test/fuzz/splitScript.test.js`

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Stack]]
<!-- brain:auto:end -->

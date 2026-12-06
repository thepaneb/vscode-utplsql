---
id: PIPE-ci
aliases: [PIPE-ci]
tipo: pipeline
titulo: "CI"
arquivo: ".github/workflows/ci.yml"
gatilhos: [push, pull_request]
jobs: [build, unit-windows]
gerado: true
tags: [pipeline, ci]
regras: [BR-PLAT-001]
---

# PIPE-ci — CI

Workflow [`ci.yml`](../../../.github/workflows/ci.yml) — **gerado** por `npm run brain:sync`.

## Gatilhos

- `push`
- `pull_request`

## Jobs

- `build`
- `unit-windows`

## Passos

- `uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7`
- `uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7`
- `run: npm ci`
- `run: npm run audit:prod`
- `run: npm run audit:dev`
- `run: npm run version:check`
- `run: npm run brain:ci`
- `run: git diff --exit-code`
- `run: npm run docs:check`
- `run: npm run docs:features-check`
- `run: npm run about:check`
- `run: npm run lint`
- `run: npm run typecheck`
- `run: npm run test:coverage`
- `run: npm run bundle`
- `run: npm run bundle:check`
- `run: npm run i18n:check`
- `uses: codecov/codecov-action@303a32d7a59b442fa8d48b6a1cc6825c09c847a5 # v7.1.1`
- `run: git config --global core.autocrlf false`
- `uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7`
- `uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7`
- `run: npm ci`
- `run: npm run compile`
- `run: npm run lint`
- `run: npm run typecheck`
- `run: npm run test:unit`

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Stack]]
- 📐 Regras: [[BR-PLAT-001 - Piso de VS Code e runtime Node do host sao coerentes|BR-PLAT-001]]
<!-- brain:auto:end -->

---
id: PIPE-dependency-review
aliases: [PIPE-dependency-review]
tipo: pipeline
titulo: "Dependency review"
arquivo: ".github/workflows/dependency-review.yml"
gatilhos: [pull_request]
jobs: [review]
gerado: true
tags: [pipeline, ci]
---

# PIPE-dependency-review — Dependency review

Workflow [`dependency-review.yml`](../../../.github/workflows/dependency-review.yml) — **gerado** por `npm run brain:sync`.

## Gatilhos

- `pull_request`

## Jobs

- `review`

## Passos

- `uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7`
- `uses: actions/dependency-review-action@bbc44d14a204704ccc493733616cd1e93a0321ec # v5.0.1`

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Stack]]
<!-- brain:auto:end -->

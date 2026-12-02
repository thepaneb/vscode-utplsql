---
id: PIPE-publish
aliases: [PIPE-publish]
tipo: pipeline
titulo: "Publish Extension"
arquivo: ".github/workflows/publish.yml"
gatilhos: [release]
jobs: [verify, sbom, publish]
gerado: true
tags: [pipeline, ci]
decisoes: [ADR-004]
---

# PIPE-publish — Publish Extension

Workflow [`publish.yml`](../../../.github/workflows/publish.yml) — **gerado** por `npm run brain:sync`.

## Gatilhos

- `release`

## Jobs

- `verify`
- `sbom`
- `publish`

## Passos

- `uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7`
- `uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7`
- `run: npm ci`
- `run: npm run audit:prod`
- `run: npm run version:check`
- `run: |`
- `run: npm run compile`
- `run: npm run lint`
- `run: npm run test:unit`
- `uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7`
- `uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7`
- `run: npm ci`
- `run: npx --yes @cyclonedx/cyclonedx-npm@7.0.1 --output-file sbom.cdx.json --output-format json --spec-version 1.6`
- `uses: actions/attest-build-provenance@4d101475d8b20a2381f78447822ac1eab6504dd8 # v4.2.2`
- `run: gh release upload ${{ github.event.release.tag_name }} sbom.cdx.json`
- `uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7`
- `uses: actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1 # v7`
- `run: npm ci`
- `run: npm run package:target -- ${{ matrix.target }}`
- `run: npm run publish -- --packagePath vscode-utplsql-*@${{ matrix.target }}.vsix`
- `run: gh release upload ${{ github.event.release.tag_name }} *.vsix`
- `uses: actions/attest-build-provenance@4d101475d8b20a2381f78447822ac1eab6504dd8 # v4.2.2`

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Stack]]
- 🧭 Decisões: [[ADR-004 - Bundling com esbuild e higiene do VSIX|ADR-004]]
<!-- brain:auto:end -->

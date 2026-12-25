---
id: PAT-001
aliases: [PAT-001]
tipo: padrao
titulo: "Módulos puros vs dependentes de vscode"
dominio: arquitetural
categoria: arquitetural
status: ativo
verificado: 2026-09-23
implementacao: []
testes: []
regras: []
relacionado: ["[[ADR-006 - Modulos puros vs dependentes de vscode]]", "[[10-development-tooling]]"]
tags: ["arquitetural"]
---
Sem vínculo: padrão arquitetural (classificação de módulos), sem arquivo único; ver `[[ADR-006 - Modulos puros vs dependentes de vscode]]` e a lista de módulos na Architecture.

## Intenção

Separar a lógica testável (parse, matching, tipos, i18n) da camada que depende da
API do VSCode, para permitir `node --test` sem Extension Host.

## Como se aplica

Módulos como `suiteParser`, `junit`, `cobertura`, `matching`, `plsqlDeclarations`,
`state`, `types`, `scriptRunner` e `logger` não importam `vscode`. Os que importam
(`extension`, `runner`, `config`, `discovery`, `coverage`, `oracleRunner`,
`results`, `testTree`, `decorations`, `statusBar`, `quickfix`, `commands/`) são
cobertos por teste de integração ou pelo stub.

## Consequências

- **Positivas:** maioria do domínio coberta por unitários rápidos.
- **Negativas:** exige disciplina e o stub de vscode.

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - Padroes]]
- 🔗 [[ADR-006 - Modulos puros vs dependentes de vscode]] · [[10-development-tooling]]
- ↩️ Referenciada por: [[10-development-tooling]] · [[BR-LOG-001 - Diagnostico vai para o LogOutputChannel utPLSQL|BR-LOG-001]] · [[BR-QUAL-004 - executeRunOracle e orquestrador e as etapas sao funcoes testaveis|BR-QUAL-004]] · [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas|BR-TEST-006]] · [[NFR-008 - Multi-root workspace|NFR-008]]
<!-- brain:auto:end -->

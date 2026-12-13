---
tipo: prd
id: PRD-158
aliases: [PRD-158]
status: proposed
titulo: "Publicação no Open VSX Registry a partir do mesmo release"
versao: "0.24.0"
versao_titulo: "0.24.0 - Segurança e distribuição"
data: "2026-12-13"
autor: "Gil Cleber Barboza"
verificado: "2026-12-13"
regras: []
docs: ["CHANGELOG", "wiki/Installation-and-requirements", "README"]
tags: [prd]
---

# PRD-158 - Publicação no Open VSX Registry a partir do mesmo release

| Campo | Valor |
|---|---|
| Autor | Gil Cleber Barboza |
| Data | 2026-12-13 |
| Componente | Distribuição (`publish.yml`, VSIX) |
| Versão alvo | 0.24.0 (onda de segurança e distribuição) |
| Arquivos afetados | `.github/workflows/publish.yml`, `README.*` (notas do vault), `wiki/Installation-and-requirements` (nota do vault), `CHANGELOG.md` |
| Esforço estimado | 0,5-1 dia (+ spike de namespace) |
| Complexidade | Baixa |
| Relaciona-se a | PRD-122 (confiança na distribuição), PRD-146 (attestations), BR-PKG-001, BR-PKG-002 |

## 1. Resumo

Publicar os mesmos VSIX da matriz de alvos no **Open VSX Registry** (namespace
`paneb`), no mesmo `publish.yml` que já publica no Marketplace do VS Code —
sem token no repositório (secret `OVSX_PAT`), CLI pinado por versão e os
mesmos atestados de proveniência. Isso atende usuários em forks de código
aberto do VS Code, que não acessam o Marketplace, sem custo de manutenção de
um segundo pipeline.

## 2. Contexto e problema

- O `publish.yml` atual já faz o trabalho pesado: job `verify`, job `sbom`
  (CycloneDX + attestation) e job `publish` em matriz de 9 alvos, cada um
  empacotando o VSIX do seu target, publicando no Marketplace (`VSCE_PAT`),
  anexando ao GitHub Release e atestando o artefato
  (`.github/workflows/publish.yml:48-133`).
- O que falta é só o segundo registry: nenhum passo publica no Open VSX
  (zero ocorrências de `ovsx` no repositório). Para quem usa VSCodium e
  derivados, a extensão simplesmente não aparece para instalar.
- O VSIX é o mesmo nos dois registries (o formato é o mesmo), então o custo
  marginal é um passo de publicação por target — desde que o namespace
  `paneb` exista no Open VSX e o CLI aceite os VSIX por plataforma, o que o
  spike da §11 precisa confirmar antes da implementação.

## 3. Objetivos / Não-objetivos

**Objetivos**

- Cada job da matriz `publish` publica também o seu VSIX no Open VSX
  (namespace `paneb`), logo após a publicação no Marketplace.
- CLI pinado por versão exata no workflow (mesmo padrão do passo CycloneDX,
  `npx --yes @cyclonedx/cyclonedx-npm@7.0.1`), sem action de terceiros nova
  sem necessidade.
- Token apenas via secret do GitHub (`OVSX_PAT`); nenhum valor no repo e
  nenhum eco do token em log.
- Sem o secret configurado, o passo é pulado com warning visível — o release
  não quebra em ambientes sem o segredo (ex.: fork do workflow).
- Link de instalação pelo Open VSX nas superfícies públicas de instalação.

**Não-objetivos**

- Publicar em outros registries ou lojas.
- Mudar o conteúdo dos VSIX, a matriz de alvos ou o fluxo de atestação/SBOM.
- Publicação local/manual fora do release (a regra do projeto continua:
  publicação só via GitHub release/`publish.yml`).
- Pré-release ou canais separados no Open VSX.

## 4. Requisitos

### RF1 - Passo de publicação no Open VSX

- No job `publish`, após "Publish to VS Code Marketplace" e antes/depois do
  upload ao GitHub Release (ordem a fechar no spike), passo
  "Publish to Open VSX" executando o CLI pinado sobre o VSIX do target:
  `npx --yes ovsx@<versão-fixada> publish <vsix> --namespace paneb -p ${{ secrets.OVSX_PAT }}`
  (flags finais confirmadas no spike da §11).
- O passo roda por target, dentro da matriz atual (`fail-fast: false`
  preservado): a falha de um target não derruba os demais.
- Secret ausente ⇒ passo pulado com `::warning::` explícito; secret presente
  ⇒ falha do CLI falha o passo (nada de sucesso silencioso).

### RF2 - Pré-requisitos operacionais (fora do código)

- Conta/namespace `paneb` no Open VSX sob controle do mantenedor e token de
  publicação (`OVSX_PAT`) cadastrado como secret do repositório.
- O spike confirma: namespace disponível/livre, login do CLI com o token,
  semântica do CLI para os 9 VSIX por plataforma (universal vs. `--target`,
  se existir) e idempotência ao republicar a mesma versão.

### RF3 - Superfícies públicas de instalação

- Nota do vault do README (extensão): link "Open VSX" ao lado do Marketplace
  nas instruções de instalação, com `<!-- prd:PRD-158 -->`; variantes
  regeneradas pelo `brain:build`.
- `wiki/Installation-and-requirements` (vault): mesma alternativa de
  instalação (com `<!-- prd:PRD-158 -->`).
- Copy pública de produto continua em inglês; nada de mudança de
  posicionamento (a narrativa é do `paneb-editorial`, `EDITORIAL.md`).

**Não-funcionais**

- RNF1 - Nenhum token em arquivo versionado; segredo só via secret do
  workflow e mascarado pelo runner.
- RNF2 - Nenhuma dependência nova de runtime/bundle; VSIX idênticos aos de hoje.
- RNF3 - Falha de um registry/target não impede os demais alvos da matriz nem
  o upload dos artefatos ao GitHub Release.
- RNF4 - `version:check`, `docs:check` e `brain:ci` verdes; workflow válido
  (YAML + actions pinadas por SHA, como as demais).

## 5. Solução proposta

1. **Spike** (antes de codar): reservar/confirmar o namespace `paneb` no Open
   VSX, testar o CLI pinado publicando um VSIX local de teste e levantar a
   semântica por target e de re-publicação.
2. Adicionar o passo ao job `publish` do `publish.yml`, espelhando o padrão
   do passo CycloneDX (`npx --yes <pkg>@<versão>`), com guard de secret
   ausente.
3. Cadastrar o secret `OVSX_PAT` no repositório (ação do mantenedor, fora do
   código) e registrar o passo no `CHANGELOG` da versão.
4. Atualizar as notas do vault (README, Installation) e regenerar com
   `brain:sync`/`brain:build`.

## 6. Configuração

Nenhuma setting/comando novo para o usuário final. Nova configuração
operacional do repositório: secret `OVSX_PAT` (GitHub Actions) e a versão
pinada do CLI no workflow.

## 7. Plano de testes

- **Unitários**: nenhum — mudança de workflow/docs; os gates existentes
  (`version:check`, `docs:check`, `brain:ci`) cobrem a parte versionada.
- **Validação manual (spike)**: publicar um VSIX de teste com o CLI pinado e
  confirmar a listagem no Open VSX; rodar o step com secret ausente simulado
  e conferir o warning sem falha; conferir que nenhum token aparece no log.
- **Release real**: na 0.24.0, conferir os 9 alvos listados no Open VSX na
  nova versão e os links públicos funcionando.

## 8. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Namespace `paneb` ocupado/inexistente no Open VSX | Spike antes de implementar; se ocupado sem posse, a PRD volta para decisão (namespace alternativo muda o `publisher` — fora de escopo) |
| CLI tratar VSIX por plataforma diferente do esperado | Spike publica os 9 targets e valida a listagem; ajustar flags antes de mergear |
| Republicar versão existente (re-run do workflow) falhar barulhento | Confirmar idempotência no spike; se o CLI falhar, documentar no runbook da release |
| Token vazar em log/artefato | Secret do Actions (mascarado), nunca echo; `gitleaks`/`semgrep` seguem rodando |
| Dois registries divergirem em conteúdo | Mesma matriz, mesmo job, mesmos VSIX — uma única fonte de artefato |

## 9. Rollout

- Release alvo: 0.24.0, junto da onda de segurança/distribuição (PRD-122,
  PRD-142); o primeiro publish real é o da própria 0.24.0.
- Entrada no `CHANGELOG.md` na conclusão, citando PRD-158.

## 10. Critérios de aceite

- `publish.yml` publica cada VSIX da matriz no Open VSX (namespace `paneb`)
  com CLI pinado, após o Marketplace.
- Sem `OVSX_PAT`, o passo é pulado com warning e o release segue.
- Os 9 alvos da 0.24.0 aparecem no Open VSX na versão correta.
- Nenhum segredo versionado; links públicos de instalação funcional.
- `version:check`, `docs:check`, `brain:ci` verdes.

## 11. Questões em aberto

- O namespace `paneb` está livre no Open VSX ou já existe sob outra conta?
- O CLI `ovsx` publica os VSIX por plataforma sem flag extra, ou exige
  tratamento por target (e cada um ganha entrada própria)?
- Republicar a mesma versão (re-run de job) é erro, no-op ou nova revisão?
- Se o passo do Open VSX falhar num target, o workflow deve falhar (release
  visível como parcial) ou seguir com warning? (Proposta inicial: falhar o
  passo — nada de sucesso silencioso.)

## 12. Impacto no cérebro

Na conclusão, criar `BR-PKG-003` — "Release publica o mesmo VSIX no
Marketplace e no Open VSX a partir do `publish.yml`" — com
`prds: ["PRD-158"]` e `implementacao:` em `.github/workflows/publish.yml`.
Nenhuma regra `SEC-*` nova (o token é segredo operacional comum).

## Impacto nas docs

- `CHANGELOG` — entrada da publicação no Open VSX citando PRD-158.
- `wiki/Installation-and-requirements` — instalação via Open VSX como
  alternativa (com `<!-- prd:PRD-158 -->`).
- `README` (nota do vault) — link do Open VSX nas instruções de instalação
  (com `<!-- prd:PRD-158 -->`).

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - PRDs]]
- 🔗 PRDs relacionados: [[prd-122-marketplace-trust-metadata|PRD-122]] · [[prd-142-supply-chain-provenance-typecheck-gate|PRD-142]] · [[prd-146-attestations-publish|PRD-146]]
- ⚙️ Pipelines: [[PIPE-publish - Publish Extension|PIPE-publish]]
- 🔗 Mesma versão (0.24.0 - Segurança e distribuição): [[prd-153-ai-security-prompt-injection-data-egress|PRD-153]] · [[prd-154-ai-disclosure-provenance|PRD-154]] · [[prd-155-jev-review-packs-profiles|PRD-155]] · [[prd-156-guardrail-producao-perfis|PRD-156]] · [[prd-157-validate-setup-discovery-nne|PRD-157]]
- 🚀 ⬅️ release anterior: [[prd-149-performance-engineering-quality|PRD-149 (0.23.0)]] · ➡️ próxima release: [[prd-132-ux-execution-dryrun-jump|PRD-132 (0.25.0)]]
<!-- brain:auto:end -->

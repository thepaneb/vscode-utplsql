---
tipo: prd
id: PRD-156
aliases: [PRD-156]
status: proposed
titulo: "Guardrail de produção: ambiente tipado, confirmação e status bar em perfis"
versao: "0.24.0"
versao_titulo: "0.24.0 - Segurança e distribuição"
data: "2026-12-13"
autor: "Gil Cleber Barboza"
verificado: "2026-12-13"
regras: []
docs: ["CHANGELOG", "wiki/Connection-profiles", "wiki/Configuration", "README"]
tags: [prd]
---

# PRD-156 - Guardrail de produção: ambiente tipado, confirmação e status bar em perfis

| Campo | Valor |
|---|---|
| Autor | Gil Cleber Barboza |
| Data | 2026-12-13 |
| Componente | Extensão `paneb.vscode-utplsql` (perfis de conexão, Script Runner, status bar) |
| Versão alvo | 0.24.0 (onda de segurança e distribuição) |
| Arquivos afetados | `package.json` (schema do perfil), `src/types.ts`, `src/connectionProfiles.ts`, `src/configValidation.ts`, `src/commands/profile.ts`, `src/commands/script.ts`, `src/commands/run.ts`, `src/statusBar.ts`, `src/test/vscode-stub.ts`, `src/i18n/locales/{en,pt-br}.ts`, testes unitários e de integração, `CHANGELOG.md` |
| Esforço estimado | 1-2 dias |
| Complexidade | Média |
| Relaciona-se a | PRD-62 (scripts contra perfil), PRD-65 (perfis e SecretStorage), PRD-144 (hardening de runtime), BR-CONN-025 |

## 1. Resumo

Dar tipo ao que a UI já promete: o `package.json` descreve os perfis como
"switch quickly between environments (DEV, TEST, PROD)", mas não existe campo
de ambiente — há só um `name` livre. Sem isso, o Script Runner executa arquivo
e **pasta inteira** de SQL no perfil ativo sem nenhuma confirmação, com
`autoCommit` ligado por padrão. Esta PRD adiciona `environment`
(`dev`/`test`/`prod`) ao perfil, confirmação modal antes de execuções
destrutivas em perfil `prod` e status bar vermelha enquanto um perfil `prod`
estiver ativo.

## 2. Contexto e problema

- A descrição de `utplsql.profiles` no `package.json` vende ambientes
  DEV/TEST/PROD, mas `ConnectionProfile` (`src/types.ts:30-46`) não tem campo
  algum de ambiente: a distinção é apenas o nome digitado pelo usuário.
- `src/commands/script.ts` resolve o perfil com `pickProfileOrGuide()` (picker
  a cada execução) e emenda direto para `runScriptFiles` — pasta inteira,
  recursiva, sem confirmar. A execução usa `scriptRunnerAutoCommit`, que tem
  default `true` no `readConfig()` (`src/config.ts:214`): um clique errado
  comete DML/DDL no banco do perfil escolhido.
- Os runs de teste (`utplsql.runAll` etc.) seguem o perfil ativo/default sem
  sinalização: `UtplsqlStatusBar.showIdle/showResults` mostram só o nome
  (`src/statusBar.ts:69-104`), sem cor ou marca de ambiente. Um perfil chamado
  "PROD" e um chamado "dev local" têm o mesmo peso visual.
- A correção não pode ser inferência por nome de perfil nem por host: nomes
  são livres e hosts são reutilizados entre ambientes. Tem de ser um campo
  explícito, opt-in, default seguro (ausente = não-prod).

## 3. Objetivos / Não-objetivos

**Objetivos**

- Tipar o ambiente do perfil: `environment?: 'dev' | 'test' | 'prod'`, com
  schema no `package.json`, sanitização na validação de config e prompt
  opcional no `utplsql.newProfile`.
- Exigir confirmação modal antes de executar scripts (editor, arquivo e
  pasta) quando o perfil escolhido for `prod`, **uma vez por invocação**
  (pasta confirma uma vez, não arquivo a arquivo).
- Aplicar a mesma confirmação aos runs de teste disparados por comando
  (`runAll`/`runFile`/`runFolder`/equivalentes) quando o perfil efetivo for
  `prod`.
- Sinalizar perfil `prod` ativo: status bar com fundo de erro do tema e
  sufixo de ambiente no picker/tooltip.
- Zero mudança de comportamento para perfis sem `environment` ou diferentes
  de `prod`.

**Não-objetivos**

- Modo somente-leitura transacional no Script Runner: contra DDL ele protege
  pouco (commit implícito) e o risco principal é clique errado, não sessão.
- Bloquear execução em produção: a confirmação informa e pede OK; ambientes
  de teste em produção continuam possíveis.
- Inferir ambiente por nome, usuário ou host (inclusive na importação do SQL
  Developer): perfil importado nasce sem `environment`.
- Mexer no SecretStorage (PRD-65) ou no formato das senhas.
- Confirmar operações de leitura (refresh/descoberta, validate setup).

## 4. Requisitos

### RF1 - Campo `environment` no perfil

- `ConnectionProfile.environment?: 'dev' | 'test' | 'prod'` em
  `src/types.ts`; ausente = comportamento atual (não-prod).
- Schema em `package.json` (`utplsql.profiles[].items.properties.environment`)
  com enum e descrição; `src/configValidation.ts` descarta valor fora do enum
  (fallback `undefined` + warn, no padrão das demais settings).
- `utplsql.newProfile` pergunta o ambiente em QuickPick **pulável** (Esc =
  sem campo), default `dev` apenas como sugestão de seleção — nunca grava
  `prod` sem escolha explícita.
- `saveProfiles`/importação preservam o campo; perfis existentes não são
  migrados à força.

### RF2 - Predicado puro e helper de confirmação

- `isProdProfile(profile): boolean` puro em `src/connectionProfiles.ts`
  (testável sem `vscode`).
- `confirmProdRun(action, detail): Promise<boolean>` ao lado do picker:
  `showWarningMessage` **modal** com botões localizados (executar/cancelar),
  texto com nome do perfil e, quando aplicável, contagem (statements do
  editor, arquivos da pasta). Cancelar retorna `false` e **nada** executa —
  inclusive, na pasta, nenhum arquivo pode rodar antes da confirmação.

### RF3 - Script Runner

- `utplsql.runScript`, `runScriptFile` e `runScriptFolder` chamam
  `confirmProdRun` após `pickProfileOrGuide()` e antes de qualquer execução,
  somente quando `isProdProfile(perfil)`.
- Na pasta, a confirmação mostra a contagem de arquivos que o
  `filterScriptFiles` selecionou e acontece uma única vez.
- Sem perfil `prod`, o fluxo atual fica byte-a-byte igual.

### RF4 - Runs de teste por comando

- `runWithProgress` (`src/commands/run.ts`) confirma uma vez por execução
  quando o perfil efetivo (ativo/default resolvido) é `prod`, antes de
  montar alvos. Cancelar aborta sem criar run.
- O escopo cobre os comandos registrados em `run.ts`; o botão nativo da Test
  Explorer é questão aberta (ver §11).

### RF5 - Sinalização visual

- `UtplsqlStatusBar`: com perfil `prod` ativo, o item esquerdo usa
  `backgroundColor` de erro do tema (`statusBarItem.errorBackground`) em
  `showIdle`/`showResults`/`showRunning`; nos demais casos, limpa o fundo.
- Tooltip do item inclui o ambiente quando definido; o picker de perfil
  (`selectProfile`) sufixa o ambiente ao nome (ex.: `PROD · prod`).
- `src/test/vscode-stub.ts` ganha `backgroundColor` no stub da status bar.

### RF6 - i18n e documentação de config

- Chaves novas em `src/i18n/locales/en.ts` e `pt-br.ts` (fonte); demais
  locales pelo pipeline (`npm run i18n:export/apply/check`).
- Descrição do schema no `package.json` em inglês, como as demais.

**Não-funcionais**

- RNF1 - Sem `environment: 'prod'`, nenhum prompt novo em nenhum caminho.
- RNF2 - Cancelamento é atômico: pasta não executa parcialmente.
- RNF3 - Nenhuma dependência nova; bundle dentro do budget (`bundle:check`).
- RNF4 - Thresholds do `.c8rc` mantidos; `brain:ci`, `docs:check`,
  `docs:fidelity` e `version:check` verdes.

## 5. Solução proposta

1. Adicionar o campo ao tipo, ao schema e à sanitização
   (`types.ts` → `package.json` → `configValidation.ts`), com teste de
   fallback para valor inválido.
2. Criar `isProdProfile` + `confirmProdRun` em `connectionProfiles.ts`,
   reutilizando mensagens via `t()` e o padrão modal já usado em
   `scaffold.ts`.
3. Ligar a confirmação em `script.ts` (3 comandos; pasta conta arquivos
   antes) e em `runWithProgress` (uma vez, antes de `collectRunTargets`).
4. Pintar a status bar conforme o perfil ativo resolvido por
   `activeProfileName()` + novo lookup de ambiente; limpar o fundo ao trocar
   de perfil/comando de resultados.
5. QuickPick pulável de ambiente no `newProfile`.
6. i18n en/pt-br + export/apply; docs do vault na conclusão (§Impacto nas docs).

## 6. Configuração

Nova propriedade opcional do item de `utplsql.profiles` (sem setting nova):

```jsonc
"environment": "prod" // 'dev' | 'test' | 'prod' — ausente = não-prod
```

Nenhum comando novo; sufixo de ambiente aparece no picker de perfil existente
e na tooltip da status bar.

## 7. Plano de testes

- **Unitários**: `isProdProfile` (prod/ausente/outros); sanitização de valor
  inválido no `configValidation`; status bar com fundo em perfil `prod` e
  limpo nos demais; picker sufixa ambiente; `runScript`/`runScriptFile`/
  `runScriptFolder` com stub de modal — cancela sem executar, confirma e
  executa uma única vez na pasta; `newProfile` pulando o QuickPick não grava
  `environment`.
- **Integração**: perfil `prod` de fixture — cancelar `runScriptFolder` não
  toca o banco (nenhum objeto criado); confirmar executa. Perfil sem
  `environment` segue executando sem prompt.
- **Manual**: marcar um perfil como `prod`, conferir status bar vermelha,
  rodar script da pasta cancelando e confirmando; trocar para perfil `dev` e
  conferir que o fundo some.

## 8. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| Fadiga de confirmação em quem testa em prod de propósito | Prompt só com `environment: 'prod'` explícito; uma vez por invocação |
| Usuário marca o perfil real de produção como `dev` | Documentar que o campo é a declaração do usuário; sem heurística por nome |
| Prompt no caminho de automação/testes | Só comandos interativos; suítes não definem `prod`, e o predicado é puro |
| Undo de fundo na status bar ao trocar de perfil | Limpar `backgroundColor` em todo `show*` conforme o perfil resolvido |
| Modal interromper fluxo de run legítimo (cancel = clique sem querer) | Texto com nome do perfil + contagem deixa o custo claro; cancelar é o default seguro |

## 9. Rollout

- Release alvo: 0.24.0 (onda de segurança e distribuição).
- Sem migração: perfis antigos seguem válidos; `environment` é aditivo.
- Entrada no `CHANGELOG.md` na conclusão, citando PRD-156.

## 10. Critérios de aceite

- Perfil com `environment: 'prod'` pede confirmação modal em script (editor,
  arquivo e pasta-uma-vez) e nos runs de teste por comando; cancelar não
  executa nada.
- Perfil sem o campo ou `dev`/`test` executa exatamente como hoje.
- Status bar vermelha só com perfil `prod` ativo; volta ao normal ao trocar.
- `newProfile` permite pular o ambiente e nunca grava `prod` por default.
- Valor inválido de `environment` é sanitizado com warn, sem quebrar a config.
- `npm run compile`, `npm run lint`, `npm run test:unit`,
  `npm run test:coverage`, `npm run brain:ci`, `npm run docs:check` e
  `npm run docs:fidelity` verdes.

## 11. Questões em aberto

- A confirmação de run deve cobrir também o botão nativo da Test Explorer
  (gate central em `executeRun`) ou só os comandos? Cobrir o botão protege
  mais, mas adiciona prompt a um caminho que hoje é silencioso.
- O picker do Script Runner já pede o perfil a cada execução: a confirmação
  deve ser fundida nesse passo (ex.: selo visual no item) em vez de um segundo
  modal?
- `environment` deve aparecer no `description` gerado das tabelas de config
  do README/vault ou só no schema do `package.json`?

## 12. Impacto no cérebro

Na conclusão, criar `BR-CONN-026` — "Execução em perfil `prod` exige
confirmação explícita antes de rodar" — com `prds: ["PRD-156"]`,
`implementacao:` em `src/connectionProfiles.ts`, `src/commands/script.ts` e
`src/statusBar.ts`, e `testes:` nos testes de script/status bar. Nenhuma
regra `SEC-*` nova: é guardrail de UX/execução, não controle criptográfico.

## Impacto nas docs

- `CHANGELOG` — entrada da feature citando PRD-156.
- `wiki/Connection-profiles` — campo `environment`, confirmação e quando ela
  aparece (com `<!-- prd:PRD-156 -->`).
- `wiki/Configuration` — propriedade do perfil e exemplos (com
  `<!-- prd:PRD-156 -->`).
- `README` (nota do vault) — linha/seção da proteção de produção na tabela de
  perfis, com `<!-- prd:PRD-156 -->`.

## Conexões

<!-- brain:auto:start:conexoes -->
- 🗺️ [[MOC - PRDs]]
- 🔗 PRDs relacionados: [[prd-62-run-scripts-against-profiles|PRD-62]] · [[prd-65-schema-mode-security-fixes|PRD-65]] · [[prd-144-security-runtime-hardening|PRD-144]]
- 🔗 Mesma versão (0.24.0 - Segurança e distribuição): [[prd-153-ai-security-prompt-injection-data-egress|PRD-153]] · [[prd-154-ai-disclosure-provenance|PRD-154]] · [[prd-155-jev-review-packs-profiles|PRD-155]] · [[prd-157-validate-setup-discovery-nne|PRD-157]] · [[prd-158-open-vsx-publish|PRD-158]]
- 🚀 ⬅️ release anterior: [[prd-149-performance-engineering-quality|PRD-149 (0.23.0)]] · ➡️ próxima release: [[prd-132-ux-execution-dryrun-jump|PRD-132 (0.25.0)]]
<!-- brain:auto:end -->

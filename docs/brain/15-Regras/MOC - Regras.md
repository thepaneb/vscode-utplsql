---
tipo: moc
status: ativo
verificado: 2026-09-23
tags: [moc, regras, br]
---

# MOC - Regras de Negócio

Uma nota por **regra atômica** (`BR-*`): uma afirmação verificável ("se X, então
Y"), com ID estável. A fonte primária é o **código** (`fonte: codigo`); PRDs
entram como contexto.

## Como criar

Nova nota em `15-Regras/` no formato `BR-<DOMINIO>-<NNN> - <título>.md`
(template `regra`). Domínios: `conexao`, `execucao`, `descoberta`, `parser`,
`resultados`, `ui`, `cobertura`, `diagnostico`, `schema`, `i18n`.

## Todas as regras

```dataview
TABLE dominio, severidade, status, fonte, file.mtime AS "Atualizado"
FROM "15-Regras"
WHERE tipo = "regra"
SORT id ASC
```

## Quantidade por domínio

```dataview
TABLE length(rows) AS "Qtd"
FROM "15-Regras"
WHERE tipo = "regra"
GROUP BY dominio
SORT dominio ASC
```

## Regras sem teste (lacuna)

```dataview
TABLE id, dominio, implementacao
FROM "15-Regras"
WHERE tipo = "regra" AND status = "ativo" AND (!testes OR length(testes) = 0)
SORT id ASC
```

## Índice (links)

<!-- brain:auto:start:moc-index -->
- [[BR-ARCH-001 - Modos de execução são estratégias, não condicionais no orquestrador]] — `BR-ARCH-001`
- [[BR-ARCH-002 - Efeitos colaterais da execução passam pelo event bus tipado]] — `BR-ARCH-002`
- [[BR-ARCH-003 - Organização da árvore de testes é selecionada por Strategy]] — `BR-ARCH-003`
- [[BR-ARCH-004 - Orquestrador separa conexao, pool e schema; scripts usam lib comum]] — `BR-ARCH-004`
- [[BR-COB-001 - Cobertura Oracle exige GRANT EXECUTE ON SYS.DBMS_PROFILER]] — `BR-COB-001`
- [[BR-COB-002 - resolveSourceUri tenta variantes de extensão e bloqueia path traversal]] — `BR-COB-002`
- [[BR-COB-003 - Cobertura de views via V$SQL é opt-in e best-effort]] — `BR-COB-003`
- [[BR-COB-004 - Fonte virtual do banco (utplsql-source) é read-only]] — `BR-COB-004`
- [[BR-COB-005 - XML Cobertura e cobertura por declaracao sao parseados de forma pura]] — `BR-COB-005`
- [[BR-COB-006 - Cobertura explicita ou coverageAlways e comandos Coverage forcam true]] — `BR-COB-006`
- [[BR-COB-007 - Cobertura resolve root e sourcePath pelo folder do pacote em execucao]] — `BR-COB-007`
- [[BR-COB-008 - Relatorio HTML de cobertura abre no navegador sem segurar o TestRun]] — `BR-COB-008`
- [[BR-COB-009 - Walks de workspace e HTML de cobertura são contidos na raiz]] — `BR-COB-009`
- [[BR-CONN-001 - Precedência de resolução da conexão]] — `BR-CONN-001`
- [[BR-CONN-002 - Prompt só ocorre quando nada está configurado e não persiste]] — `BR-CONN-002`
- [[BR-CONN-003 - Limpar conexão de sessão reseta o context key]] — `BR-CONN-003`
- [[BR-CONN-004 - Perfil sobrescreve apenas sourcePath, coverageOwner e includePatterns]] — `BR-CONN-004`
- [[BR-CONN-005 - Senha do perfil vai para o SecretStorage ao salvar]] — `BR-CONN-005`
- [[BR-CONN-006 - Recomposição da conexão usa cache-secret e preserva perfil legado]] — `BR-CONN-006`
- [[BR-CONN-007 - Migração de perfis legados é idempotente]] — `BR-CONN-007`
- [[BR-CONN-008 - Mascaramento da senha tolera @ e barra na senha]] — `BR-CONN-008`
- [[BR-CONN-009 - QuickPick de perfil mascara conexão e destaca charset-default]] — `BR-CONN-009`
- [[BR-CONN-010 - Guia de perfis quando não há perfis salvos]] — `BR-CONN-010`
- [[BR-CONN-011 - Importação do SQL Developer é restrita e tolerante a falhas]] — `BR-CONN-011`
- [[BR-CONN-012 - Thick opt-in, fixado na primeira chamada e idempotente]] — `BR-CONN-012`
- [[BR-CONN-013 - Parsing da connection string tolera @ e barra na senha]] — `BR-CONN-013`
- [[BR-CONN-014 - Log de debug é opt-in por variável de ambiente]] — `BR-CONN-014`
- [[BR-CONN-015 - Idioma efetivo - setting válida vence o idioma do editor]] — `BR-CONN-015`
- [[BR-CONN-016 - Settings de conexão machine-scoped e workspace confiável]] — `BR-CONN-016`
- [[BR-CONN-017 - Senha da wallet vai para o SecretStorage e ao pool]] — `BR-CONN-017`
- [[BR-CONN-018 - Alias TNS resolvido no thin por tnsAdminPath, SQL Developer e TNS_ADMIN]] — `BR-CONN-018`
- [[BR-CONN-019 - Oracle 11g (11.2) exige thick mode; thin tem piso 12.1]] — `BR-CONN-019`
- [[BR-CONN-020 - Credencial é redigida em todo log do ciclo de conexão]] — `BR-CONN-020`
- [[BR-CONN-021 - Major do driver Oracle so entra com matriz e packaging validados]] — `BR-CONN-021`
- [[BR-CONN-022 - Ativacao nao abre conexao e validacao de setup e preguicosa]] — `BR-CONN-022`
- [[BR-CONN-023 - Pool ocioso fecha ao fim da operacao e nunca conexao em uso]] — `BR-CONN-023`
- [[BR-CONN-024 - Abort em thick descarta conexoes e pool quebrados]] — `BR-CONN-024`
- [[BR-CONN-025 - Configuração é validada, cacheada e invalidada em cada mudança]] — `BR-CONN-025`
- [[BR-DEBUG-001 - Ciclo do debugger DBMS_DEBUG para no breakpoint e le o frame]] — `BR-DEBUG-001`
- [[BR-DEBUG-002 - stopOnException controla pausa em excecao (break_exception)]] — `BR-DEBUG-002`
- [[BR-DEBUG-003 - Function standalone depura no namespace toplevel]] — `BR-DEBUG-003`
- [[BR-DEBUG-004 - compileForDebug recompila com debug e mantem o objeto VALID]] — `BR-DEBUG-004`
- [[BR-DEBUG-005 - debugAtCursor-debugFailed-debugLast resolvem o alvo e chamam startDebugSession]] — `BR-DEBUG-005`
- [[BR-DEP-001 - Runtime deps em dependencies e nota DEP- para cada dep direta]] — `BR-DEP-001`
- [[BR-DISC-001 - mergeSuiteLists devolve a uniao sem mutar a entrada]] — `BR-DISC-001`
- [[BR-DISC-002 - Descoberta Oracle tem retry transitório, cache TTL e folder por schema]] — `BR-DISC-002`
- [[BR-DOC-001 - Tabelas de settings e comandos são geradas do package.json]] — `BR-DOC-001`
- [[BR-DOC-002 - PRD concluída vincula docs e registro de features]] — `BR-DOC-002`
- [[BR-DOC-003 - Marketplace usa MARKETPLACE.md gerado e README do GitHub segue como referencia]] — `BR-DOC-003`
- [[BR-DOC-004 - Knowledge base publico, licenciado e documentado para reuso]] — `BR-DOC-004`
- [[BR-ERR-001 - Erros de domínio são tipados e carregam chave de mensagem]] — `BR-ERR-001`
- [[BR-EXEC-001 - Execução usa duas conexões dedicadas (conn1 runner, conn2 poll)]] — `BR-EXEC-001`
- [[BR-EXEC-002 - Conexões do runner têm callTimeout zerado]] — `BR-EXEC-002`
- [[BR-EXEC-003 - Falha na segunda conexão libera a primeira (sem vazamento)]] — `BR-EXEC-003`
- [[BR-EXEC-004 - Prefixo de schema utPLSQL descoberto via ALL_SYNONYMS]] — `BR-EXEC-004`
- [[BR-EXEC-005 - Buffer de saída é limpo antes de cada run]] — `BR-EXEC-005`
- [[BR-EXEC-006 - Reporters gravam na mesma UT_OUTPUT_BUFFER_TMP; CLOB não é usada]] — `BR-EXEC-006`
- [[BR-EXEC-007 - Poll do buffer a cada 200ms por message_id incremental]] — `BR-EXEC-007`
- [[BR-EXEC-008 - Roteamento por output_id separa console XML e HTML]] — `BR-EXEC-008`
- [[BR-EXEC-009 - Separação do XML de cobertura do XML JUnit no mesmo buffer]] — `BR-EXEC-009`
- [[BR-EXEC-010 - Cancelamento dispara conn.break() nas duas conexões]] — `BR-EXEC-010`
- [[BR-EXEC-011 - Timeout opcional reusa o caminho de cancelamento]] — `BR-EXEC-011`
- [[BR-EXEC-012 - Binds tipados - nenhum valor de usuário concatenado no PL-SQL]] — `BR-EXEC-012`
- [[BR-EXEC-013 - Reporter de cobertura só entra se existir no banco]] — `BR-EXEC-013`
- [[BR-EXEC-014 - Reporters adicionais são validados e sanitizados antes do PL-SQL]] — `BR-EXEC-014`
- [[BR-EXEC-015 - Export com reporter não altera os resultados do Test Explorer]] — `BR-EXEC-015`
- [[BR-EXEC-016 - Auto-run on save - default off, debounce por arquivo e guarda de concorrencia]] — `BR-EXEC-016`
- [[BR-EXEC-017 - Prefixo de schema validado antes de concatenar no SQL]] — `BR-EXEC-017`
- [[BR-EXEC-018 - Runs e export sao serializados antes do proximo uso do buffer]] — `BR-EXEC-018`
- [[BR-I18N-001 - Resolução de locale e fallback de tradução]] — `BR-I18N-001`
- [[BR-I18N-002 - Números e durações exibidos respeitam o locale]] — `BR-I18N-002`
- [[BR-I18N-003 - Mensagens de UI passam por t e a varredura cobre literais]] — `BR-I18N-003`
- [[BR-I18N-004 - Mensagens plurais seguem as formas CLDR do locale]] — `BR-I18N-004`
- [[BR-I18N-005 - Variantes de README mantêm paridade estrutural e registro de locale]] — `BR-I18N-005`
- [[BR-I18N-006 - Locales RTL isolam identificadores técnicos com FSI-PDI]] — `BR-I18N-006`
- [[BR-I18N-007 - Pipeline de localização com round-trip e gate de i18n]] — `BR-I18N-007`
- [[BR-I18N-008 - Catálogos de locale em um arquivo por locale com barrel canônico]] — `BR-I18N-008`
- [[BR-LOG-001 - Diagnostico vai para o LogOutputChannel utPLSQL]] — `BR-LOG-001`
- [[BR-LOG-002 - Trace e perf sao opt-in e nunca registram credenciais]] — `BR-LOG-002`
- [[BR-LOG-003 - Catch best-effort registra a causa ou justifica a supressao]] — `BR-LOG-003`
- [[BR-PARSE-001 - Arquivo só é suite utPLSQL se tiver %suite E CREATE PACKAGE]] — `BR-PARSE-001`
- [[BR-PARSE-002 - RE_PACKAGE aceita schema qualificado, BODY e identificador entre aspas]] — `BR-PARSE-002`
- [[BR-PARSE-003 - %test só materializa teste quando seguido de PROCEDURE; órfão é sobrescrito]] — `BR-PARSE-003`
- [[BR-PARSE-004 - Annotations estendidas só valem após o primeiro %test]] — `BR-PARSE-004`
- [[BR-PARSE-005 - Normalização de %throws, %tags e %displayname]] — `BR-PARSE-005`
- [[BR-PARSE-006 - Descoberta por arquivo descarta suítes-testes disabled, vazios e ilegíveis]] — `BR-PARSE-006`
- [[BR-PARSE-007 - Fallback ALL_OBJECTS-ALL_SOURCE ignora UT_- e nunca lança]] — `BR-PARSE-007`
- [[BR-PARSE-008 - DB-first com gate de versão 3.1.3 e modos de fonte auto-database-file]] — `BR-PARSE-008`
- [[BR-PARSE-009 - Linhas de get_suites_info - 1-based para 0-based e filtros]] — `BR-PARSE-009`
- [[BR-PARSE-010 - Fusão arquivo+banco - arquivo prevalece em uri-linha, banco em descrição-tags]] — `BR-PARSE-010`
- [[BR-PARSE-011 - Precedência de status JUnit failure - error - skipped - passed]] — `BR-PARSE-011`
- [[BR-PARSE-012 - Stack trace - regex quoted-unquoted e filtro de frames do framework]] — `BR-PARSE-012`
- [[BR-PARSE-013 - Mapeamento resultado para teste por lastSegment+name-description com fallback]] — `BR-PARSE-013`
- [[BR-PARSE-014 - message.location só é definida para failed-error com frame de usuário resolvido]] — `BR-PARSE-014`
- [[BR-PARSE-015 - CodeLens gera dois lenses por annotation, na linha da annotation]] — `BR-PARSE-015`
- [[BR-PARSE-016 - Tags de suite (%tags no header) viram ParsedSuite.tags e SuiteFile.tags]] — `BR-PARSE-016`
- [[BR-PARSE-017 - Filtro por tag - inclusao e exclusao (!) case-insensitive; sem tag so sem inclusao]] — `BR-PARSE-017`
- [[BR-PARSE-018 - TestMessage de falha ganha expectedOutput-actualOutput quando ha Expected-Actual]] — `BR-PARSE-018`
- [[BR-PARSE-019 - Descoberta e CodeLens respeitam discovery.languageIds e files.associations]] — `BR-PARSE-019`
- [[BR-PARSE-020 - Mudanca de arquivo reindexa so o URI e caso incerto faz full refresh]] — `BR-PARSE-020`
- [[BR-PERF-001 - Bundle tem budget de tamanho no CI]] — `BR-PERF-001`
- [[BR-PERF-002 - Harness de performance mede fases reais e falha em regressao]] — `BR-PERF-002`
- [[BR-PKG-001 - VSIX nao inclui fontes, scripts nem segredos]] — `BR-PKG-001`
- [[BR-PKG-002 - VSIX publica apenas o README do Marketplace]] — `BR-PKG-002`
- [[BR-PLAT-001 - Piso de VS Code e runtime Node do host sao coerentes]] — `BR-PLAT-001`
- [[BR-PLAT-002 - CI usa actions pinadas por SHA, permissões mínimas e dependências auditadas]] — `BR-PLAT-002`
- [[BR-PLAT-003 - Commits no main são assinados e verificados]] — `BR-PLAT-003`
- [[BR-PLAT-004 - OSSF Scorecard é publicado e o main é protegido]] — `BR-PLAT-004`
- [[BR-PLAT-005 - Bundle de producao e ESM e os testes continuam CJS]] — `BR-PLAT-005`
- [[BR-QUAL-001 - Thresholds de cobertura (c8) sao globais e bloqueiam o CI]] — `BR-QUAL-001`
- [[BR-QUAL-002 - Formatacao e lint do codigo sao do Biome]] — `BR-QUAL-002`
- [[BR-QUAL-003 - Ultimo resultado persistido e restaurado com snapshot versionado]] — `BR-QUAL-003`
- [[BR-QUAL-004 - executeRunOracle e orquestrador e as etapas sao funcoes testaveis]] — `BR-QUAL-004`
- [[BR-QUAL-005 - tsconfig estrito separa producao e testes]] — `BR-QUAL-005`
- [[BR-SCHEMA-001 - organization bifurca file tree vs schema tree; suiteMap é o lookup canônico]] — `BR-SCHEMA-001`
- [[BR-SCHEMA-002 - extractSchemaFromPath - path.posix.relative e placeholder {schema}]] — `BR-SCHEMA-002`
- [[BR-SCHEMA-003 - collectAllItems usa cachedItems e, se vazio, percorre até 3 níveis]] — `BR-SCHEMA-003`
- [[BR-SCHEMA-004 - Árvore de testes resolvida por nível sob demanda (lazy)]] — `BR-SCHEMA-004`
- [[BR-SCHEMA-005 - organization tag monta Tag Suite Test com ids estaveis e grupo (sem tag)]] — `BR-SCHEMA-005`
- [[BR-SCRIPT-001 - Script run executa SQLPlus (split, PROMPT-SHOW ERRORS, thin por padrao)]] — `BR-SCRIPT-001`
- [[BR-SITE-001 - Landing page gerada de site e publicada no GitHub Pages, sem noindex]] — `BR-SITE-001`
- [[BR-SITE-002 - Documentacao do projeto publicada no site com links reescritos]] — `BR-SITE-002`
- [[BR-STATE-001 - Falhas persistidas restauram no schema mode sob demanda]] — `BR-STATE-001`
- [[BR-STATE-002 - IDs de suite e teste incluem o schema no schema mode]] — `BR-STATE-002`
- [[BR-STATE-003 - Snapshot do último run é podado por idade e tamanho]] — `BR-STATE-003`
- [[BR-STATE-004 - Estado da árvore, cobertura e snapshot são stores separados com LRU]] — `BR-STATE-004`
- [[BR-TEST-001 - Matriz de bancos Oracle cobre 12.2-23ai em thin e thick]] — `BR-TEST-001`
- [[BR-TEST-002 - Testes de integração exigem banco e são skip sem UTPLSQL_CONN]] — `BR-TEST-002`
- [[BR-TEST-003 - Stub de vscode é tipado e coberto pelo inventário de APIs]] — `BR-TEST-003`
- [[BR-TEST-004 - Fixture de privilegio e sessao usa usuario restrito e skip quando ausente]] — `BR-TEST-004`
- [[BR-TEST-005 - Harness de perf usa fixture por seed e fica fora do caminho critico]] — `BR-TEST-005`
- [[BR-TEST-006 - Modulos puros tem teste direto e isencoes sao documentadas]] — `BR-TEST-006`
- [[BR-TEST-007 - O parser de scripts e validado por testes de propriedade]] — `BR-TEST-007`
- [[BR-UI-001 - Context key utplsql-activated é setado na ativação]] — `BR-UI-001`
- [[BR-UI-002 - utplsql-running liga no início e desliga em todos os caminhos de saída]] — `BR-UI-002`
- [[BR-UI-003 - utplsql-connected reflete a resolução de conexão sem prompt]] — `BR-UI-003`
- [[BR-UI-004 - utplsql-hasFailures derivado de lastFailedItems (failed ou error)]] — `BR-UI-004`
- [[BR-UI-005 - Status bar - gating por setting, throttle de 200ms e ícone por falha-erro]] — `BR-UI-005`
- [[BR-UI-006 - CodeLens usa glob canonico e languageIds sem duplicar]] — `BR-UI-006`
- [[BR-UI-007 - Diagnósticos de setup e quick-fixes restritos ao source utPLSQL Setup]] — `BR-UI-007`
- [[BR-UI-008 - Diagnósticos de compilação mapeiam ALL_ERRORS e usam source utPLSQL Compilation]] — `BR-UI-008`
- [[BR-UI-009 - Handlers dos comandos utplsql registrados e com aviso]] — `BR-UI-009`
- [[BR-UI-010 - Decoracoes inline refletem o ultimo status e sao descartadas no dispose]] — `BR-UI-010`
- [[BR-UI-011 - utplsql.runByTag oferece QuickPick multi-selecao das tags; showTagsInTree sufixa o label]] — `BR-UI-011`
- [[BR-UI-012 - Item de status bar alterna o modo global de cobertura (sessao, nao persiste)]] — `BR-UI-012`
- [[BR-UI-013 - Integracao nativa ao Test Explorer via a API de testes do VS Code]] — `BR-UI-013`
- [[BR-UI-014 - Run Related Tests casa suites pela convencao ut_objeto e avisa sem match]] — `BR-UI-014`
- [[BR-UI-015 - Gerar suite nao sobrescreve spec existente e produz template parseavel]] — `BR-UI-015`
- [[BR-UI-016 - Snippets espelham annotations e matchers com JSON validado]] — `BR-UI-016`
<!-- brain:auto:end -->

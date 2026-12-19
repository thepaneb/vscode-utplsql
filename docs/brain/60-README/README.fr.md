---
tipo: readme
status: ativo
locale: fr
titulo: "README (fr)"
publicar: README.fr.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · **Français** · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

</div>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql"><img alt="Marketplace" src="https://vsmarketplacebadges.dev/version-short/paneb.vscode-utplsql.svg"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql"><img alt="Installs" src="https://vsmarketplacebadges.dev/installs-short/paneb.vscode-utplsql.svg"></a>
  <a href="https://marketplace.visualstudio.com/items?itemName=paneb.vscode-utplsql"><img alt="Downloads" src="https://vsmarketplacebadges.dev/downloads-short/paneb.vscode-utplsql.svg"></a>
  <a href="https://github.com/thepaneb/vscode-utplsql/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/thepaneb/vscode-utplsql/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://codecov.io/gh/thepaneb/vscode-utplsql"><img alt="Coverage" src="https://codecov.io/gh/thepaneb/vscode-utplsql/branch/main/graph/badge.svg"></a>
  <img alt="VS Code" src="https://img.shields.io/badge/VS%20Code-1.125%2B-007ACC">
  <img alt="Node" src="https://img.shields.io/badge/node-24-339933?logo=nodedotjs&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white">
  <img alt="Oracle" src="https://img.shields.io/badge/Oracle-12.1%2B-F80000?logo=oracle&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-blue">
  <a href="https://thepaneb.github.io/vscode-utplsql/"><img alt="Website" src="https://img.shields.io/badge/Website-vscode--utplsql-007ACC"></a>
</p>

# utPLSQL Test Runner

Exécutez et déboguez vos tests **utPLSQL** (Oracle PL/SQL) directement dans VS Code — **Test Explorer** natif, couverture visuelle, débogueur PL/SQL et exécution **Oracle directe** via `node-oracledb`. Disponible en **26 langues** ; nécessite **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer et exécution

- 🧪 **Explorateur de tests natif** — les suites et les tests apparaissent dans la vue de test ; exécutez par test, suite, fichier ou dossier.
- 🔍 **CodeLens** — boutons Exécuter/Exécuter avec couverture au-dessus des `%suite` et `%test` dans l'éditeur, sans quitter votre code.
- 🧬 **Identité PL/SQL** — la découverte, CodeLens et les décorations respectent `utplsql.discovery.languageIds` (par défaut `plsql`, `sql`, `oracle-sql`) et `files.associations` ; `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` et les extensions personnalisées fonctionnent aussi.
- ✂️ **Snippets** — snippets `ut-` pour les annotations utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) et les principaux matchers de `ut.expect`, disponibles en `sql` et `plsql`.
- ⌨️ **Raccourcis clavier** — préfixe `Ctrl+Shift+U` + touche pour les commandes principales (R = Tout exécuter, T = Exécuter le fichier, L = Réexécuter le dernier, etc.).
- 🖱️ **Menu contextuel** — clic droit sur un **dossier** ou un fichier **`.pks`/`.pkb`** (dans l'Explorateur ou dans l'éditeur) pour exécuter les tests.
- 🔁 **Ré-exécution intelligente** — Réexécuter le dernier, Exécuter sous le curseur, Exécuter uniquement les échecs avec un seul raccourci.
- 🧩 **Arborescence tenant compte du schéma** — organisez les tests par Schéma > Package > Suite > Test dans l'Explorateur de tests.
- 🏷️ **Balises et ordre aléatoire** — filtrez les tests avec `utplsql.tags` (par ex. `fast & !integration`) ou la commande `utPLSQL: Run Tests by Tag...` (QuickPick à sélection multiple ; `!tag` exclut), et exécutez dans un ordre aléatoire avec une graine reproductible (`utplsql.run.randomOrder`).
- 🧭 **Arborescence par balise** — organisez l'Explorateur de tests en **Tag > Suite > Test** avec `utplsql.organization = tag` (une suite avec plusieurs balises apparaît sous chaque balise) et affichez `[tag1, tag2]` sur les libellés avec `utplsql.showTagsInTree`.
- 🏗️ **Génération de suite** — génère `ut_<paquet>.pks` avec un `%test` par routine depuis un `.pks`/`.pkb` ou un objet de base de données, avec les options `utplsql.generate.*`.
- ⏱️ **Durée et persistance** — le résultat de la dernière exécution (statut, message et durée par test) survit au rechargement du workspace ; affiche en option `(1.2s)` sur les libellés (`utplsql.showTestDuration`).
- 🔗 **Tests liés** — sur un `.pks`/`.pkb`/`.sql` de production, exécute les suites selon la convention `ut_<objet>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Exécution automatique à l'enregistrement** — réexécutez les suites du `.pks` enregistré avec `utplsql.autoRun = onSave`, avec un debounce par fichier (`utplsql.autoRunDelayMs`) et une politique de file d'attente lorsqu'une exécution est en cours (`utplsql.autoRunQueue` : `skip`/`replace`).
- 🗄️ **Découverte DB-first** — construisez l'arbre depuis `ut_runner.get_suites_info` et reconstruisez le cache des annotations depuis la palette.
- 🌳 **Arbre de tests paresseux** — en mode `schema`, les packages/suites/tests sont résolus à la demande à l’expansion, donc les gros schémas s’ouvrent instantanément.
- 📁 **Espace de travail multi-racines** — chaque dossier de l’espace de travail a ses propres suites, avec découverte, exécution et couverture indépendantes.
- 🚀 **Oracle direct (via node-oracledb)** — streaming en temps réel, sans attendre la fin du lot.
- 📜 **Scripts SQL** — exécutez le script courant, un fichier de l'Explorateur ou un dossier entier sur le profil de connexion actif (charset respecté, avec `DBMS_OUTPUT` et `stopOnError`).

### Couverture

- 📊 **Couverture visuelle** — gouttières colorées par ligne (couvert/non couvert) et pourcentage par fichier dans l'onglet **Couverture**.
- 📈 **Couverture des instructions et des vues** — l'onglet Couverture affiche le `% d'instructions` (PROCEDURE/FUNCTION) par fichier et suit les vues exécutées via `V$SQL`.
- 🎯 **Portée de la couverture** — incluez/excluez des objets et des regex de schéma/objet (`utplsql.coverage.*`) pour retirer le bruit du framework et ajouter les objets atteints dynamiquement.
- 🗂️ **Source virtuelle de la base** — sans fichier local, le *jump to failure* et la couverture ouvrent un document en lecture seule résolu depuis `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **Rapport HTML de couverture** — avec `utplsql.coverage.htmlReport`, l’exécution écrit `test-results/coverage.html` et propose **Ouvrir dans le navigateur** / **Enregistrer dans un fichier…** sans bloquer le Test Explorer.

### Débogueur

- 🐛 **Débogage PL/SQL** — points d'arrêt et débogage pas à pas des tests utPLSQL via `DBMS_DEBUG` (adaptateur de débogage natif) ; déboguez **sous le curseur**, les tests **en échec** ou la **dernière exécution** depuis la palette (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Connexions et sécurité

- 🔌 **Profils de connexion** — enregistrez et basculez entre plusieurs environnements (DEV/TEST/PROD) avec des paramètres par profil, via la barre d'état ou la palette de commandes.
- 🔐 **TNS en thin + wallet** — `utplsql.connections.tnsAdminPath` résout les alias de `tnsnames.ora` dans le driver thin (repli vers SQL Developer/`TNS_ADMIN`) ; `walletLocation` du profil et `utPLSQL: Set wallet password` gardent le mot de passe du wallet dans le SecretStorage; Le secret du wallet est lié à la `connection` du profil ; la modifier supprime le mot de passe stocké (les anciens secrets sont migrés à la première lecture).
- ⚡ **Réindexation incrémentale** — en mode file, le watcher debounce par URI et ne réindexe que la suite modifiée ; tag/schema et les rafales retombent sur un full refresh (PRD-103).
- 🧹 **Nettoyage du pool inactif** — `utplsql.oraclePoolCloseAfterRun` ferme les connexions Oracle inactives après le dernier run/coverage/export/discovery ; désactivez-le pour garder le pool chaud.
- 🪶 **Activation allégée** — l'extension ne s'active que pour les workspaces PL/SQL ; la validation du setup est paresseuse, mémoïsée et n'ouvre jamais Oracle à l'activation.
- 🔎 **Trace et performance** — `utplsql.trace` et `utplsql.perf.enabled`/`perf.reportFile` (opt-in) mesurent discovery, tree build, run, polling et XML parsing ; désactivés par défaut et jamais de credentials dans les logs.
- 🔒 **Durcissement de la sécurité des connexions** — les réglages de connexion sont `machine`-scoped, l’extension est désactivée dans les espaces de travail non fiables et le mot de passe du profil est lié à la connexion.
- 🔧 **Diagnostics de configuration** — validation proactive de la connexion, des privilèges (grants) et de la version avec action rapide.

### Rapports

- 🧾 **Run with Reporter (Export)** — exécute la sélection avec n’importe quel reporter de la base et écrit la sortie dans Output ou dans un fichier (`utplsql.reporter.*`), sans modifier les résultats du Test Explorer.

### UX et diagnostics

- ✅ **Décorations en ligne** — icônes ✓/✗/⚠ dans l'éditeur après l'exécution, avec infobulle d'échec et règle d'aperçu.
- 🔬 **Diff inline attendu × réel** — en cas d'échec d'assertion, l'Explorateur de tests affiche le **diff natif** de VS Code avec les valeurs *Expected*/*Actual* extraites du message du reporter.
- 📌 **Barre d'état** — indicateur avec nombre de réussites/échecs, durée et progression en temps réel ; cliquez sur le **bouton de couverture** pour changer le mode de couverture de la session (`utPLSQL: Toggle Coverage`).
- 🎯 **Accès direct à l'échec** — navigation directe vers la ligne de l'assertion ayant échoué (via « Go to Error » natif).
- 🧱 **Diagnostics de compilation** — après chaque exécution, les erreurs de compilation PL/SQL (`ALL_ERRORS`) apparaissent dans le Problems Panel sous la source `utPLSQL Compilation` (réglage `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Progression et annulation** — les exécutions longues affichent une notification de progression avec compteur et bouton *Cancel* (plus `utplsql.timeoutMinutes` en option).
- 🌍 **i18n — 26 langues** — `utplsql.language` suit VSCode (26 locales : pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Installation

L'extension peut être installée de deux manières :

1. **Depuis le Marketplace :** recherchez **utPLSQL Test Runner** dans le panneau des extensions VSCode (`Ctrl+Shift+X`) et cliquez sur **Installer**.
2. **Manuellement (.vsix) :** téléchargez le fichier `.vsix` de la version souhaitée et installez-le dans VSCode :
   * **Via la ligne de commande :** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Via l'interface :** ouvrez le panneau Extensions (`Ctrl+Shift+X`), cliquez sur les trois points `...` (coin supérieur droit) et sélectionnez **Installer à partir du VSIX...**.

## Prérequis

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** installé dans la base de données Oracle.
- **VSCode 1.125+** (Node 24).

L'extension se connecte directement à la base de données Oracle via `node-oracledb` (pilote thin, sans Instant Client). Le VSIX inclut déjà le paquet `oracledb`.

**Compatibilité Oracle / utPLSQL :**

| Oracle | utPLSQL | Remarques |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Recommandé ; charset `AL32UTF8`. |
| 12.2 | v3.1.x uniquement | Le v3.2.x ne compile pas (`PLS-00222`). Le charset `WE8DEC` de l'image perd les caractères non représentables (par ex. `€`) ; le pilote thin ignore `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |

## Connexion

L'extension a besoin d'une chaîne de connexion Oracle pour exécuter les tests. La résolution suit cet ordre :

1. **Profil de connexion actif** — `utplsql.activeProfile` pointant vers un profil de `utplsql.profiles` (remplace tout ce qui suit).
2. **Paramètre `utplsql.connection`** — lu depuis le `settings.json` du projet/utilisateur.
3. **Variable d'environnement `UTPLSQL_CONN`** — définie avant d'ouvrir VSCode.
4. **Cache de session** — si l'utilisateur a déjà saisi la connexion via l'invite.
5. **Invite à l'utilisateur** — demande la connexion et ne la conserve que pour la session en cours.

Les profils de connexion (`utplsql.profiles`) peuvent également remplacer `sourcePath`, `coverageOwner`, etc. par environnement — voir `utplsql.activeProfile` dans le tableau de configuration.

⚠️ **Recommandation de sécurité :** la chaîne de connexion contient un mot de passe. **N'UTILISEZ PAS** le
paramètre `utplsql.connection` dans les environnements partagés (settings.json peut être versionné ou visible
par d'autres). Utilisez plutôt **la variable d'environnement `UTPLSQL_CONN`** :

```powershell
# PowerShell
$env:UTPLSQL_CONN = "user/password@//host:1521/service"
code .
```

```bash
# Bash
export UTPLSQL_CONN="user/password@//host:1521/service"
code .
```

Si ni le paramètre ni la variable d'environnement ne sont définis, l'extension demande la connexion et ne la
conserve qu'en mémoire pendant la session — utilisez la commande
**utPLSQL: Clear session connection** (palette de commandes) pour l'effacer.

**Formats acceptés :**
- **EZ Connect** : `user/pass@//host:1521/service`
- **Alias TNS** : `user/pass@tns_alias`
- **Wallet (Oracle Cloud)** : `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Réglages durcis :** les réglages de connexion sont **`machine`-scoped** ; l’extension est **désactivée dans les espaces de travail non approuvés** ; et le mot de passe d’un profil est **lié à sa connexion**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Fonctionnement

L'extension se connecte directement à la base de données Oracle via `node-oracledb`, diffuse les résultats en temps réel et les traduit dans les API natives de VSCode.

Pas de fichiers temporaires, pas d'attente de la fin du lot. Les résultats apparaissent dans
l'Explorateur de tests **au fur et à mesure que chaque test se termine**.

## Configuration

| Paramètre | Défaut | Description |
|---|---|---|
| `utplsql.connection` | `""` | Connexion Oracle. **Laissez vide** et utilisez la variable d'environnement `UTPLSQL_CONN` pour éviter de stocker le mot de passe. Si les deux sont vides, l'extension demande la connexion (conservée uniquement pour la session). |
| `utplsql.sourcePath` | `install` | Dossier du code de production (pour mapper la couverture vers les fichiers). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Globs pour découvrir les specs contenant `%suite`/`%test`. Si vos tests sont dans des `.sql`, utilisez `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Language IDs traités comme PL/SQL pour la découverte, CodeLens et décorations. Les extensions sont résolues depuis les extensions installées et `files.associations` ; utilisez `["plsql"]` pour éviter d'analyser les `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Tentatives supplémentaires pour les échecs transitoires de découverte (réseau/timeout). 0 désactive ; les erreurs d'authentification/permission ne sont jamais réessayées. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL en secondes du cache mémoire des métadonnées Oracle (`get_suites_info`, reporters et préfixe du schéma utPLSQL). 0 désactive le cache. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Préfixe du nom du paquet de tests généré. |
| `utplsql.generate.testPackageSuffix` | `""` | Suffixe du nom du paquet de tests généré. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` générés par routine du paquet de production. |
| `utplsql.generate.generateComments` | `true` | Ajoute `-- TODO` à chaque `%test` généré. |
| `utplsql.showTestDuration` | `false` | Ajoute la durée de la dernière exécution aux libellés des tests (ex. : `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Schéma propriétaire des objets couverts. Vide = utilise l'utilisateur de la connexion (en majuscules). |
| `utplsql.coverage.schemes` | `[]` | Schémas couverts (`a_coverage_schemes`). Vide = utilisateur de la connexion (ou `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Objets à inclure dans la couverture, au format `OWNER.NAME` (par ex. `["APP.MON_PKG"]`). Utile pour les objets atteints uniquement dynamiquement. |
| `utplsql.coverage.excludeObjects` | `[]` | Objets à exclure de la couverture, au format `OWNER.NAME` (par ex. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex de schémas à inclure dans la couverture (par ex. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex d'objets à inclure dans la couverture. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex de schémas à exclure de la couverture. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex d'objets à exclure de la couverture (par ex. `^UT_` pour le framework utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Écrit le rapport HTML de couverture dans `test-results/coverage.html` et propose **Ouvrir dans le navigateur** / **Enregistrer dans un fichier…** après l’exécution (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Délai d'expiration en minutes pour l'exécution des tests. |
| `utplsql.dbmsOutput` | `false` | Active `DBMS_OUTPUT` dans la session de test. Utile pour le débogage. |
| `utplsql.additionalReporters` | `[]` | Reporters supplémentaires à inclure à chaque exécution (par ex. `["ut_coverage_html_reporter"]`). Les reporters par défaut (documentation, junit) sont toujours inclus et n'ont pas besoin d'être listés. |
| `utplsql.reporter.clientCharacterSet` | `""` | Jeu de caractères client (`a_client_character_set`) pour **Run with Reporter (Export)**. Vide = valeur par défaut du reporter. |
| `utplsql.reporter.colorConsole` | `false` | Active la couleur ANSI (`a_color_console`) pour les reporters console textuels à l’export. |
| `utplsql.tags` | `""` | Expression de balises utPLSQL pour filtrer les tests exécutés (par ex. `fast & !integration`). Vide exécute tout. |
| `utplsql.run.randomOrder` | `false` | Exécute les tests dans un ordre aléatoire pour révéler les dépendances d'ordre entre eux. |
| `utplsql.run.randomOrderSeed` | `0` | Graine de l'ordre aléatoire. `0` = choisie par la base (non reproductible) ; > 0 reproduit le même ordre. |
| `utplsql.codeLens.enabled` | `true` | Affiche les boutons CodeLens Exécuter/Exécuter avec couverture au-dessus des `%suite` et `%test`. |
| `utplsql.statusBar.enabled` | `true` | Affiche l'indicateur d'état des tests dans la barre d'état. |
| `utplsql.decorations.enabled` | `true` | Affiche les décorations réussite/échec sur les lignes `%suite` et `%test` après l'exécution. |
| `utplsql.oraclePoolMin` | `2` | Nombre minimum de connexions conservées dans le pool du runner Oracle (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Nombre maximum de connexions dans le pool du runner Oracle (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Incrément lors de l'expansion du pool du runner Oracle (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Secondes entre les vérifications de santé des connexions inactives du pool (node-oracledb). `0` = ping à chaque extraction. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Mode du pilote : `thin` (JavaScript pur, sans client natif) ou `thick` (utilise l'Oracle Instant Client). Utilisez `thick` uniquement pour les bases nécessitant NNE (Native Network Encryption) ; nécessite `utplsql.oracleClientLibDir` et un rechargement de la fenêtre. |
| `utplsql.oracleClientLibDir` | `""` | Répertoire de l'Oracle Instant Client. Obligatoire lorsque `utplsql.oracleClientMode` vaut `thick` (ex. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Le débogage ne s'arrête pas au point d'arrêt | Package compilé sans infos de débogage, ou grants de débogage manquants | Compilez avec `PLSQL_OPTIMIZE_LEVEL <= 1` (ou `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) et accordez `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. Les points d'arrêt dans `test_*.pkb` peuvent ne pas se déclencher (utPLSQL exécute les tests via SQL dynamique) ; placez-les dans le code testé. |
| `utplsql.oracleClientConfigDir` | `""` | Répertoire de configuration Oracle (TNS_ADMIN) contenant `sqlnet.ora`/`tnsnames.ora`. Facultatif ; utilisé uniquement par le pilote thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Répertoire contenant `tnsnames.ora` pour résoudre les **alias TNS dans le pilote thin**. Ordre : ce réglage → valeur user/machine de `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Organisation de l'arborescence : `file` (par chemin), `schema` (Schéma > Package > Suite > Test) ou `tag` (Tag > Suite > Test). En mode `schema`, les suites sont également découvertes depuis la base de données (`ut_runner.get_suites_info`, avec repli sur `ALL_OBJECTS`/`ALL_SOURCE`) lorsque les fichiers `.pks` ne sont pas dans l'espace de travail — URI virtuel `utplsql-db:/` (exécution et accès à l'échec fonctionnent ; sans CodeLens/décorations). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Glob pour extraire le schéma du chemin. Utilisez `{schema}` comme espace réservé. En mode `schema`, les dossiers sous la base du motif (par ex. `db/*`) définissent les schémas interrogés dans la base de données. |
| `utplsql.discovery.source` | `auto` | Source de l'arbre en mode `schema` : `auto` utilise l'API de la base (`ut_runner.get_suites_info`) et bascule sur `ALL_SOURCE`/fichiers si indisponible ; `database` exige l'API ; `file` désactive la découverte via la base. |
| `utplsql.refreshDebounceMs` | `300` | Anti-rebond (ms) pour regrouper les événements du watcher de fichiers `.pks`/`.pkb` avant de rafraîchir le Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Affiche les erreurs de compilation PL/SQL de la base de données (`ALL_ERRORS`) sous forme de soulignements dans l'éditeur et dans le Problems Panel (source « utPLSQL Compilation »). |
| `utplsql.setupDiagnostics.enabled` | `true` | Affiche les diagnostics de configuration (connexion, privilèges, version) et **l'intégrité de l'installation utPLSQL** (objets invalides dans le schéma UT3, avec action rapide « Recompile UT3 ») avec des actions rapides. |
| `utplsql.showTagsInTree` | `false` | Ajoute les `%tags` de chaque suite/test sous forme de suffixe `[tag1, tag2]` sur le libellé du Test Explorer. |
| `utplsql.autoRun` | `off` | Exécution automatique à l’enregistrement (mode watch) : `off` ou `onSave` (réexécute les suites du `.pks` enregistré). |
| `utplsql.autoRunDelayMs` | `500` | Délai (ms) par fichier pour l’exécution automatique ; des enregistrements rapides du même fichier déclenchent une seule exécution. |
| `utplsql.autoRunQueue` | `skip` | Que faire quand l’exécution automatique se déclenche pendant une exécution : `skip` l’ignore, `replace` la replanifie. |
| `utplsql.profiles` | `[]` | Profils de connexion Oracle enregistrés (nom, connexion et remplacements de `sourcePath`/`coverageOwner`/etc.) pour basculer entre les environnements. **Les mots de passe sont conservés dans le trousseau du système d'exploitation (VS Code SecretStorage), pas dans les paramètres** — le champ `connection` ne stocke que `user@//host:port/service`. Les profils hérités avec un mot de passe en ligne sont migrés automatiquement à la première utilisation. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID du profil actif (`utplsql.profiles`). Lorsqu'il est défini, remplace `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Suit les vues exécutées via `V$SQL` (couverture booléenne). Nécessite `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Active le débogage des tests PL/SQL (`DBMS_DEBUG`). Nécessite `node-oracledb` + privilèges. Compilez le package cible avec les infos de débogage (`PLSQL_OPTIMIZE_LEVEL <= 1`) et accordez `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Pause sur les exceptions PL/SQL pendant le débogage. |
| `utplsql.debugger.timeoutSeconds` | `300` | Délai d'expiration (s) de la session de débogage. |
| `utplsql.debugger.compileOnDebug` | `false` | Compile l’objet avec les informations de débogage (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) avant de démarrer la session de débogage. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Langue des messages d'exécution. `auto` suit VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb ; sinon en). Couvre les **26 locales**. |

Exemple (`.vscode/settings.json` du projet) :

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

Et, avant d'ouvrir VSCode (ou dans le profil PowerShell) :

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Pour les contributeurs

Créez un fichier `.env` à la racine du projet (gitignoré) avec les variables
d'environnement utilisées par les tests d'intégration :

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Utilisation

1. Ouvrez le projet PL/SQL (avec le code et les packages de test).
2. Compilez le code et les tests dans la base de données (extension Oracle / SQLcl).
3. Ouvrez la vue **Testing** → les suites apparaissent.
4. Exécutez :
   - Via **CodeLens** — boutons ▶ Exécuter/Exécuter avec couverture au-dessus de chaque `%suite` et `%test` dans l'éditeur.
   - Via la **gouttière** à côté de chaque test/suite, ou
   - Via les **raccourcis clavier** (`Ctrl+Shift+U R` = Tout exécuter, `Ctrl+Shift+U T` = Exécuter le fichier, etc.), ou
   - Le bouton **Exécuter les tests** de la vue Explorateur de tests, ou
   - **Clic droit** sur un dossier/fichier → *utPLSQL: Run tests…* (avec ou sans couverture).
5. Après l'exécution, consultez :
   - **Décorations en ligne** (✓/✗/⚠) dans l'éditeur à côté des annotations de test.
   - **Barre d'état** avec le nombre de réussites/échecs et la durée totale.
   - **Explorateur de tests** avec les résultats détaillés.
6. Pour la couverture, utilisez le profil **Exécuter avec couverture** (ou l'élément de menu « avec couverture »).
7. Pour répéter rapidement les exécutions :
   - `Ctrl+Shift+U L` — **Réexécuter le dernier** (répète la dernière exécution, avec ou sans couverture).
   - `Ctrl+Shift+U U` — **Exécuter sous le curseur** (exécute le `%test`/`%suite` sous le curseur).
   - `Ctrl+Shift+U X` — **Exécuter uniquement les échecs** (exécute uniquement les tests ayant échoué).
8. Pour les diagnostics, utilisez `utPLSQL: Show information` dans la palette — affiche les versions API/DB avec une option de copie.
9. **utPLSQL: Select additional reporter...** — QuickPick avec les reporters disponibles dans la base de données.
10. **utPLSQL: Cancel run** — arrête l'exécution en cours (`Escape` pendant l'exécution).
11. **utPLSQL: Refresh tests** — force la redécouverte des `.pks`.

> 💡 **Lors de l'écriture des tests :** le parseur est piloté par les jetons — il suffit d'avoir `%suite`
> et la déclaration `create package` dans le fichier, ainsi que chaque `%test` suivi de son
> `PROCEDURE`. Aucune ligne vide n'est requise.

### Annotations prises en charge (v0.10.0+)

En plus de `%suite` et `%test`, la découverte comprend :

| Annotation | Effet sur l'Explorateur de tests |
|---|---|
| `-- %disabled` | Suite ou test **n'apparaît pas** dans l'arborescence (ignoré lors de la découverte) |
| `-- %throws(-20001)` | Indique que le test s'attend à l'exception 20001 (métadonnée `expectedError`) |
| `-- %tags(fast, critical)` | Balises du test ; filtrez l'exécution avec le réglage `utplsql.tags` (par ex. `fast & !integration`) |
| `-- %displayname(Name)` | Nom personnalisé affiché à la place de la description du `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Marque la suite avec des hooks de cycle de vie (métadonnées) |

Les annotations sont insensibles à la casse. Dans l'en-tête de la suite (entre `%suite` et le
premier `%test`), elles s'appliquent à la suite ; après `%test`, elles s'appliquent au test.

## Commandes

Toutes les commandes de l'extension (palette `Ctrl+Shift+P` préfixe `utPLSQL:`) :

| Commande | Description | Raccourci d'interface |
|---|---|---|
| `utPLSQL: Run all tests` | Exécute toutes les suites de l'espace de travail | Bouton ▶ de la vue Testing |
| `utPLSQL: Run tests in this file` | Exécute les suites du `.pks`/`.pkb` actif | Clic droit → fichier |
| `utPLSQL: Run tests in this file with coverage` | Identique, avec profil de couverture | Clic droit → fichier |
| `utPLSQL: Run tests in this folder` | Exécute les suites du dossier sélectionné | Clic droit → dossier |
| `utPLSQL: Run tests in this folder with coverage` | Identique, avec profil de couverture | Clic droit → dossier |
| `utPLSQL: Refresh tests` | Force la redécouverte des `.pks` | — |
| `utPLSQL: Cancel run` | Arrête l'exécution en cours | — |
| `utPLSQL: Show utPLSQL info` | Versions API/DB avec option de copie | — |
| `utPLSQL: Select additional reporter...` | QuickPick avec les reporters de la base | — |
| `utPLSQL: Clear session connection` | Supprime la connexion du cache de session | — |
| `utPLSQL: Rerun Last` | Répète la dernière exécution | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Exécute le test sous le curseur | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Ré-exécute uniquement les tests ayant échoué | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Lance la validation complète de la configuration (connexion, installation UT3) et affiche les résultats | — |
| `utPLSQL: Configure connection` | Ouvre les paramètres sur `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Copie le SQL des privilèges dans le presse-papiers | — |
| `utPLSQL: Show Test Explorer` | Met la vue Testing au premier plan | — |
| `utPLSQL: Switch connection profile...` | Bascule le profil de connexion actif (QuickPick) | Clic sur la barre d'état (avec profil actif) |
| `utPLSQL: New connection profile...` | Assistant pour créer et activer un profil | — |
| `utPLSQL: Manage connection profiles` | Ouvre les paramètres sur `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Importe les connexions depuis SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Démarre une session de débogage du test du fichier actif | — |
| `utPLSQL: Reconstruire le cache des annotations` | Reconstruit le cache des annotations utPLSQL dans la base et actualise l'arbre | — |
| `utPLSQL: Déboguer le test au curseur` | Démarre une session de débogage du `%test`/`%suite` sous le curseur | — |
| `utPLSQL: Déboguer les tests en échec` | Démarre une session de débogage des tests échoués lors de la dernière exécution (QuickPick si plusieurs) | — |
| `utPLSQL: Déboguer la dernière exécution` | Démarre une session de débogage de la dernière exécution | — |
| `utPLSQL: Compiler pour le débogage` | Compile l’objet du fichier/dossier sélectionné avec les informations de débogage | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Générer la suite de tests…` | génère `ut_<paquet>.pks` avec un `%test` par routine depuis un `.pks`/`.pkb` ou un objet de base de données, avec les options `utplsql.generate.*` | — |
| `utPLSQL: Exécuter les tests liés` | sur un `.pks`/`.pkb`/`.sql` de production, exécute les suites selon la convention `ut_<objet>` | — |
| `utPLSQL : Définir le mot de passe du wallet` | Définit/efface le mot de passe du wallet du profil actif (SecretStorage) | — |
| `utPLSQL : Exécuter avec un reporter (export)` | Exécute la sélection avec un reporter choisi et écrit la sortie dans Output/fichier (ne change pas les résultats) | Test Explorer → menu do item |
| `utPLSQL : Basculer la couverture` | Bascule le mode de couverture de la session (clic sur la barre d’état). | — |
| `utPLSQL : Exécuter les tests par tag...` | Exécute les suites/tests correspondant aux tags sélectionnés (`!tag` exclut). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) **n'est pas** une commande de palette — c'est
> une action rapide interne du diagnostic « utPLSQL Setup » (objets invalides dans le
> schéma utPLSQL).

## Raccourcis clavier

Tous les raccourcis utilisent le préfixe `Ctrl+Shift+U` (`Cmd+Shift+U` sur Mac) :

| Raccourci | Commande |
|---|---|
| `Ctrl+Shift+U R` | Exécuter tous les tests |
| `Ctrl+Shift+U T` | Exécuter les tests du fichier |
| `Ctrl+Shift+U Shift+T` | Exécuter les tests du fichier avec couverture |
| `Ctrl+Shift+U F` | Actualiser les tests |
| `Ctrl+Shift+U I` | Afficher les informations utPLSQL |
| `Ctrl+Shift+U C` | Effacer la connexion de session |
| `Ctrl+Shift+U L` | Réexécuter le dernier |
| `Ctrl+Shift+U U` | Exécuter sous le curseur |
| `Ctrl+Shift+U X` | Exécuter uniquement les échecs |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Exécuter les tests liés |
| `Ctrl+Shift+U D` | Déboguer le test au curseur |
| `Ctrl+Shift+U Shift+D` | Déboguer les tests en échec |
| `Escape` | Annuler l'exécution |

## Couverture

- Les lignes **exécutées** deviennent vertes dans la gouttière ; les lignes **non exécutées** deviennent rouges.
- L'onglet **Test Coverage** affiche le **pourcentage par fichier/dossier**.



La couverture est rapportée via `ut_coverage_cobertura_reporter` et mappée vers les fichiers
sources automatiquement en utilisant le paramètre `utplsql.sourcePath` et le schéma
`utplsql.coverageOwner`. L'extension résout les objets `package`, `package body`, `function`,
`procedure`, `type body`, `trigger` et `view`, en essayant `.sql`, `.pks`, `.pkb`, `.prc`, `.fnc`,
`.trg`, `.tpb`, `.bdy` et `.typ` sous les dossiers sources.

## Reporters

L'extension inclut toujours **deux** reporters par défaut :
`ut_documentation_reporter` (stdout) et
`ut_junit_reporter` (résultats → Explorateur de tests). Le
`ut_coverage_cobertura_reporter` est ajouté **uniquement lors de l'exécution avec couverture**.

**Validation dynamique** — avant d'exécuter avec couverture, l'extension interroge
la base de données via `TABLE(ut_runner.get_reporters_list())` pour vérifier que `UT_COVERAGE_COBERTURA_REPORTER`
existe. Si ce n'est pas le cas (par ex. utPLSQL
obsolète), la couverture est ignorée avec un avertissement dans la sortie. L'exécution des tests
n'est jamais bloquée.

**Reporters fixes supplémentaires** — paramètre `utplsql.additionalReporters` :
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Les reporters par défaut sont automatiquement dédupliqués, même s'ils sont
listés ici.

**Reporter volatil par session** — la commande **Sélectionner un reporter supplémentaire...** ouvre un QuickPick avec la liste dynamique ; le reporter choisi est gardé en session et **appliqué à la prochaine exécution**.

## Prérequis de la base de données

**Couverture** (toujours) — active le profileur :
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Sans cela, les tests s'exécutent mais la couverture ressort **vide**.

**Découverte des tests dans d'AUTRES schémas** (installation **partagée** d'utPLSQL, par ex. propriétaire `UT3`) :
pour que le framework voie et analyse les tests des schémas applicatifs, le propriétaire d'utPLSQL doit
**lire le dictionnaire** de ces schémas :
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` seul n'est PAS suffisant** — il faut les privilèges **directs** sur ces vues
  (à cause de `dbms_assert.sql_object_name` en contexte définisseur).
- Le **trigger DDL** d'utPLSQL doit également être installé (maintient le cache d'annotations à jour).
- Vérification (en tant que propriétaire) : `SELECT ut_metadata.get_source_view_name FROM dual;` doit retourner `dba_source`.

> Dans les installations **par schéma** (utPLSQL dans le même schéma que les tests), ces privilèges
> inter-schémas **ne sont pas** nécessaires — le framework lit sa propre source.

## Limitations connues

- Le mapping résultat→test se fait par nom de package + nom/description du test ;
  des descriptions identiques dans des packages différents peuvent créer une ambiguïté (l'index est
  limité au package pour minimiser cela).
- La découverte lit les `.pks` (spécifications) ; conservez les annotations `%suite`/`%test` dans la spec.

## Dépannage

| Symptôme | Cause probable | Solution |
|---|---|---|
| Les suites n'apparaissent pas | Problème de connexion | Exécutez `utPLSQL: Validate setup` pour obtenir des diagnostics |
| Couverture vide | `GRANT EXECUTE ON DBMS_PROFILER` manquant | Exécutez les privilèges de [Prérequis de la base de données](#prérequis-de-la-base-de-données) ou utilisez `utPLSQL: Copy coverage grants to clipboard` |
| Couverture vide | Oracle 12.2+ nécessite des privilèges supplémentaires | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Erreur de compilation sans indication | Code avec erreur de syntaxe PL/SQL | Laissez `utplsql.compilationDiagnostics.enabled` activé (par défaut) ; les erreurs de `ALL_ERRORS` apparaissent dans le Problems Panel après une exécution |
| Erreur de connexion | Chaîne mal formée ou base inaccessible | Utilisez `utPLSQL: Validate setup` |
| Délai d'expiration pendant l'exécution | Les tests prennent plus de temps que `timeoutMinutes` | Augmentez `utplsql.timeoutMinutes` |
| `%suite` non reconnu | `%suite`/`create package` manquant dans le fichier, ou `%test` sans `PROCEDURE` | Vérifiez la spec ; exécutez `utPLSQL: Refresh tests` |
| CodeLens n'apparaît pas | `editor.codeLens` désactivé ou conflit | Activez `"editor.codeLens": true` ; vérifiez `utplsql.codeLens.enabled` |
| Les raccourcis ne fonctionnent pas | Conflit avec une autre extension ou un raccourci VSCode | Allez dans Fichier → Préférences → Raccourcis clavier et recherchez `utplsql` pour redéfinir |
| Besoin de diagnostics | On ne sait pas ce que fait l'extension en interne | Définissez `UTPLSQL_DEBUG=1` avant de lancer VSCode pour obtenir des journaux de diagnostic opt-in (contexte des échecs de connexion/discovery/couverture) dans la console de l'Extension Host |

## Avertissement

Il s'agit d'un projet communautaire indépendant. Il n'est ni affilié à l'équipe du framework utPLSQL ni à Oracle Corporation, ni approuvé ou sponsorisé par eux. utPLSQL et Oracle sont des marques déposées de leurs propriétaires respectifs.

## Soutenir le projet

Si cette extension vous aide, vous pouvez soutenir sa maintenance avec un café — entièrement facultatif. ☕

[☕ Offrez-moi un café](https://buymeacoffee.com/gilclebera)

## Licence

MIT © Gil Cleber Barboza

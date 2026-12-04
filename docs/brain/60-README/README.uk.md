---
tipo: readme
status: ativo
locale: uk
titulo: "README (uk)"
publicar: README.uk.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · **Українська** · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Запускайте та налагоджуйте тести **utPLSQL** (Oracle PL/SQL) прямо у VS Code — нативний **Test Explorer**, візуальне покриття, налагоджувач PL/SQL і **пряме виконання Oracle** через `node-oracledb`. Доступно **26 мовами**; потрібен **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer і виконання

- 🧪 **Нативний Test Explorer** — набори та тести з'являються у поданні тестування; запуск за тестом, набором, файлом або папкою.
- 🔍 **CodeLens** — кнопки Run/Run with Coverage над `%suite` та `%test` у редакторі, не виходячи з коду.
- 🧬 **Ідентичність PL/SQL** — виявлення, CodeLens і декорації враховують `utplsql.discovery.languageIds` (типово `plsql`, `sql`, `oracle-sql`) і `files.associations`; також працюють `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` і власні розширення.
- ✂️ **Сніпети** — `ut-` сніпети для annotations utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) і основних matchers `ut.expect`, доступні в `sql` і `plsql`.
- ⌨️ **Гарячі клавіші** — префікс `Ctrl+Shift+U` + клавіша для основних команд (R = Run All, T = Run File, L = Rerun Last тощо).
- 🖱️ **Контекстне меню** — правий клік на **папці** або файлі **`.pks`/`.pkb`** (у Explorer або в редакторі) для запуску тестів.
- 🔁 **Розумний повторний запуск** — Rerun Last, Run at Cursor, Run Failed Only одним сполученням клавіш.
- 🧩 **Дерево з урахуванням схем** — організація тестів у Test Explorer за схемою Schema > Package > Suite > Test.
- 🏷️ **Теги та випадковий порядок** — фільтруйте тести через `utplsql.tags` (напр. `fast & !integration`) або командою `utPLSQL: Run Tests by Tag...` (QuickPick з множинним вибором; `!tag` виключає) і запускайте у випадковому порядку з відтворюваним seed (`utplsql.run.randomOrder`).
- 🧭 **Дерево за тегами** — організуйте Test Explorer як **Tag > Suite > Test** з `utplsql.organization = tag` (набір із кількома тегами з'являється під кожним тегом) і показуйте `[tag1, tag2]` на мітках із `utplsql.showTagsInTree`.
- 🏗️ **Каркас набору тестів** — створює `ut_<пакет>.pks` з одним `%test` на підпрограму з `.pks`/`.pkb` або об’єкта бази даних, з параметрами `utplsql.generate.*`.
- ⏱️ **Тривалість і збереження** — результат останнього запуску (статус, повідомлення та тривалість кожного тесту) зберігається після перезавантаження робочої області; за бажанням показує `(1.2s)` на позначках тестів (`utplsql.showTestDuration`).
- 🔗 **Пов’язані тести** — у робочому `.pks`/`.pkb`/`.sql` запускає набори за конвенцією `ut_<об’єкт>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Автозапуск при збереженні** — перезапускайте набори збереженого `.pks` за допомогою `utplsql.autoRun = onSave`, з debounce для кожного файлу (`utplsql.autoRunDelayMs`) та політикою черги, коли запуск уже триває (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **Виявлення DB-first** — будуйте дерево з `ut_runner.get_suites_info` і перебудовуйте кеш анотацій з палітри.
- 🌳 **Ліниве дерево тестів** — у режимі `schema` пакети/набори/тести розв’язуються в міру розгортання, тож великі схеми відкриваються миттєво.
- 📁 **Багатокореневий робочий простір** — кожна тека робочого простору має власні набори тестів, з незалежним пошуком, запуском і покриттям.
- 🚀 **Прямий режим Oracle (через node-oracledb)** — потокове виконання в реальному часі, без очікування завершення пакету.
- 📜 **SQL-скрипти** — виконання поточного скрипту, файлу з Explorer або цілої папки на активному профілі підключення (з урахуванням charset, з `DBMS_OUTPUT` і `stopOnError`).

### Покриття

- 📊 **Візуальне покриття** — кольорові поля біля кожного рядка (покрито/не покрито) та відсоток по кожному файлу у вкладці **Coverage**.
- 📈 **Покриття інструкцій та представлень** — вкладка Coverage показує `% of statements` (PROCEDURE/FUNCTION) по кожному файлу та відстежує представлення, виконані через `V$SQL`.
- 🎯 **Обсяг покриття** — включайте/виключайте об'єкти та regex схеми/об'єкта (`utplsql.coverage.*`), щоб прибрати шум фреймворку й додати динамічно досяжні об'єкти.
- 🗂️ **Віртуальне джерело з БД** — без локального файлу *jump to failure* і покриття відкривають документ лише для читання з `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **HTML-звіт покриття** — з `utplsql.coverage.htmlReport` запуск записує `test-results/coverage.html` і пропонує **Відкрити в браузері** / **Зберегти у файл…** без блокування Test Explorer.

### Налагоджувач

- 🐛 **PL/SQL Debug** — точки зупину та покрокове налагодження тестів utPLSQL через `DBMS_DEBUG` (нативний Debug Adapter); налагоджуйте **під курсором**, **провалені** тести або **останній запуск** з палітри (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### З'єднання та безпека

- 🔌 **Профілі підключення** — збереження та перемикання між кількома середовищами (DEV/TEST/PROD) із налаштуваннями на профіль, через рядок стану або палітру команд.
- 🔐 **TNS у thin + wallet** — `utplsql.connections.tnsAdminPath` розв’язує аліаси `tnsnames.ora` у thin-драйвері (fallback: SQL Developer/`TNS_ADMIN`); `walletLocation` профілю та `utPLSQL: Set wallet password` зберігають пароль wallet у SecretStorage; Секрет wallet прив’язаний до `connection` профілю; зміна відкидає збережений пароль (старі секрети мігрують під час першого читання).
- ⚡ **Інкрементальна переіндексація** — у режимі file watcher робить debounce за URI і переіндексує лише змінену suite; tag/schema та серії змін переходять на full refresh (PRD-103).
- 🧹 **Очищення неактивного pool** — `utplsql.oraclePoolCloseAfterRun` закриває неактивні з’єднання Oracle після останнього run/coverage/export/discovery; вимкніть, щоб тримати pool теплим.
- 🪶 **Легка активація** — розширення активується лише для PL/SQL workspace; перевірка setup є лінивою, мемоізованою і ніколи не відкриває Oracle під час активації.
- 🔎 **Trace і продуктивність** — opt-in `utplsql.trace` та `utplsql.perf.enabled`/`perf.reportFile` вимірюють discovery, tree build, run, polling і XML parsing; вимкнені за замовчуванням і ніколи не логують облікові дані.
- 🔒 **Посилення безпеки з’єднань** — налаштування з’єднання тепер `machine`-scoped, розширення вимкнено в недовірених робочих просторах, а пароль профілю прив’язано до з’єднання.
- 🔧 **Діагностика налаштувань** — проактивна перевірка підключення, привілеїв та версії зі швидким виправленням.

### Звіти

- 🧾 **Run with Reporter (Export)** — запускає вибірку з будь-яким репортером БД і пише вивід в Output або у файл (`utplsql.reporter.*`), не змінюючи результати в Test Explorer.

### UX і діагностика

- ✅ **Вбудовані декорації** — значки ✓/✗/⚠ у редакторі після виконання, з підказкою про помилку та індикатором у смузі огляду.
- 🔬 **Вбудований diff очікуваного × фактичного** — у разі збоїв перевірок Test Explorer показує **нативний diff** VS Code зі значеннями *Expected*/*Actual*, витягнутими з повідомлення репортера.
- 📌 **Рядок стану** — індикатор із кількістю пройдених/провалених тестів, тривалістю та прогресом у реальному часі; натисніть **перемикач покриття**, щоб змінити режим покриття сесії (`utPLSQL: Toggle Coverage`).
- 🎯 **Перехід до помилки** — пряма навігація до рядка перевірки, яка не вдалася (через нативну функцію "Go to Error").
- 🧱 **Діагностика компіляції** — після кожного запуску помилки компіляції PL/SQL (`ALL_ERRORS`) з’являються в Problems Panel під джерелом `utPLSQL Compilation` (налаштування `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Прогрес і скасування** — довгі запуски показують сповіщення про прогрес із лічильником і кнопкою *Cancel* (плюс опційний `utplsql.timeoutMinutes`).
- 🌍 **i18n — 26 мови** — `utplsql.language` слідує за VSCode (26 локалі: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Встановлення

Розширення можна встановити двома способами:

1. **З Marketplace:** Знайдіть **utPLSQL Test Runner** у панелі розширень VSCode (`Ctrl+Shift+X`) і натисніть **Install**.
2. **Вручну (.vsix):** Завантажте файл `.vsix` потрібної версії та встановіть його у VSCode:
   * **Через командний рядок:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Через інтерфейс:** Відкрийте панель розширень (`Ctrl+Shift+X`), натисніть три крапки `...` (у верхньому правому куті) та оберіть **Install from VSIX...**.

## Вимоги

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** встановлений у базі даних Oracle.
- **VSCode 1.125+** (Node 24).

Розширення — це лише "графічний клієнт": тести виконує база даних безпосередньо (node-oracledb).

## Підключення

Розширенню потрібен рядок підключення до Oracle для запуску тестів. Визначення відбувається в такому порядку:

1. **Активний профіль підключення** — `utplsql.activeProfile`, що вказує на профіль у `utplsql.profiles` (перевизначає все, що нижче).
2. **Налаштування `utplsql.connection`** — зчитується з `settings.json` проєкту/користувача.
3. **Змінна середовища `UTPLSQL_CONN`** — задана перед запуском VSCode.
4. **Кеш сесії** — якщо користувач уже ввів підключення через запит.
5. **Запит користувачеві** — запитує та зберігає лише в поточній сесії.

Профілі підключення (`utplsql.profiles`) також можуть перевизначати `sourcePath`, `coverageOwner` тощо для кожного середовища — див. `utplsql.activeProfile` у таблиці конфігурації.

⚠️ **Рекомендація щодо безпеки:** рядок підключення містить пароль. **НЕ використовуйте** налаштування `utplsql.connection` у спільних середовищах (settings.json може зберігатися в системі контролю версій або бути видимим для інших). Натомість **використовуйте змінну середовища `UTPLSQL_CONN`**:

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

Якщо ні налаштування, ні змінна середовища не визначені, розширення запитує підключення та
зберігає його лише в пам'яті під час сесії — скористайтеся командою
**utPLSQL: Clear session connection** (палітра команд), щоб очистити його.

**Підтримувані формати:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS alias**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Посилені налаштування:** налаштування підключення мають область **`machine`**; розширення **вимкнено в недовірених робочих просторах**; пароль профілю **прив’язано до його підключення**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Як це працює

### Прямий режим Oracle (v0.9.0)

Жодних тимчасових файлів, жодного очікування завершення пакету. Результати з'являються в
Test Explorer **у міру завершення кожного тесту**. VSIX вже містить тонкий драйвер `oracledb` (без Instant Client).

**Сумісність Oracle / utPLSQL:**

| Oracle | utPLSQL | Примітки |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Рекомендовано; charset `AL32UTF8`. |
| 12.2 | лише v3.1.x | v3.2.x не компілюється (`PLS-00222`). `WE8DEC` образу втрачає невідтворювані символи (напр. `€`); тонкий драйвер ігнорує `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |

## Конфігурація

| Параметр | За замовчуванням | Опис |
|---|---|---|
| `utplsql.connection` | `""` | Підключення до Oracle. **Залиште порожнім** і використовуйте змінну середовища `UTPLSQL_CONN`, щоб не зберігати пароль. Якщо обидва значення порожні, розширення запитає підключення (зберігає його лише в сесії). |
| `utplsql.sourcePath` | `install` | Папка виробничого коду (для зіставлення покриття з файлами). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Globs для пошуку специфікацій із `%suite`/`%test`. Якщо ваші тести у `.sql`, використовуйте `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Мовні ID, які вважаються PL/SQL під час виявлення, CodeLens і декорацій. Розширення беруться з інстальованих розширень і `files.associations`; використовуйте `["plsql"]`, щоб не сканувати `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Додаткові спроби для тимчасових збоїв виявлення (мережа/таймаут). 0 вимикає; помилки автентифікації/дозволів не повторюються. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL у секундах для кешу метаданих Oracle у пам’яті (`get_suites_info`, репортери та префікс схеми utPLSQL). 0 вимикає кеш. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Префікс назви створюваного пакета тестів. |
| `utplsql.generate.testPackageSuffix` | `""` | Суфікс назви створюваного пакета тестів. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` на кожну підпрограму робочого пакета. |
| `utplsql.generate.generateComments` | `true` | Додає `-- TODO` до кожного створеного `%test`. |
| `utplsql.showTestDuration` | `false` | Додає тривалість останнього запуску до позначок тестів (напр. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Схема-власник покритих об'єктів. Порожньо = використовується користувач підключення (великими літерами). |
| `utplsql.coverage.schemes` | `[]` | Покриті схеми (`a_coverage_schemes`). Порожньо = користувач підключення (або `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Об'єкти для включення в покриття, як `OWNER.NAME` (напр. `["APP.MY_PKG"]`). Корисно для об'єктів, доступних лише динамічно. |
| `utplsql.coverage.excludeObjects` | `[]` | Об'єкти для виключення з покриття, як `OWNER.NAME` (напр. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex схем для включення в покриття (напр. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex об'єктів для включення в покриття. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex схем для виключення з покриття. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex об'єктів для виключення з покриття (напр. `^UT_` для фреймворку utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Записує HTML-звіт покриття у `test-results/coverage.html` і після запуску пропонує **Відкрити в браузері** / **Зберегти у файл…** (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Час очікування у хвилинах. |
| `utplsql.dbmsOutput` | `false` | Увімкнення `DBMS_OUTPUT` у сесії тестування. |
| `utplsql.additionalReporters` | `[]` | Додаткові репортери, які включаються в кожен запуск (напр. `["ut_coverage_html_reporter"]`). Стандартні (documentation, junit) завжди включаються, їх не потрібно перелічувати. |
| `utplsql.reporter.clientCharacterSet` | `""` | Клієнтське кодування (`a_client_character_set`) для **Run with Reporter (Export)**. Порожньо — типове значення reporter. |
| `utplsql.reporter.colorConsole` | `false` | Вмикає ANSI-колір (`a_color_console`) для текстових консольних reporter під час експорту. |
| `utplsql.tags` | `""` | Вираз тегів utPLSQL для фільтрації тестів, які виконуються (напр. `fast & !integration`). Порожньо — виконуються всі. |
| `utplsql.run.randomOrder` | `false` | Виконує тести у випадковому порядку, щоб виявити залежності порядку між ними. |
| `utplsql.run.randomOrderSeed` | `0` | Seed випадкового порядку. `0` = обирається базою (не відтворюється); > 0 відтворює той самий порядок. |
| `utplsql.codeLens.enabled` | `true` | Показує кнопки CodeLens Run/Run with Coverage над `%suite` та `%test`. |
| `utplsql.statusBar.enabled` | `true` | Показує індикатор статусу тестів у рядку стану. |
| `utplsql.decorations.enabled` | `true` | Показує декорації пройдено/не пройдено на рядках `%suite` та `%test` після виконання. |
| `utplsql.oraclePoolMin` | `2` | Мінімальна кількість з'єднань у пулі Oracle runner (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Максимальна кількість з'єднань у пулі Oracle runner (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Приріст при розширенні пулу Oracle runner (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Інтервал у секундах між перевірками стану простаючих з'єднань пулу (node-oracledb). `0` = ping при кожній перевірці з'єднання. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Режим драйвера: `thin` (чистий JavaScript, без нативного клієнта) або `thick` (використовує Oracle Instant Client). Використовуйте `thick` лише для баз, що потребують NNE (Native Network Encryption); потрібні `utplsql.oracleClientLibDir` і перезавантаження вікна. |
| `utplsql.oracleClientLibDir` | `""` | Каталог Oracle Instant Client. Обов'язковий, коли `utplsql.oracleClientMode` дорівнює `thick` (напр. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Налагодження не зупиняється на точці зупину | Пакет без налагоджувальної інформації або бракує привілеїв | Скомпілюйте з `PLSQL_OPTIMIZE_LEVEL <= 1` (або `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) і надайте `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. Точки зупину в `test_*.pkb` можуть не спрацьовувати (utPLSQL виконує тести через динамічний SQL); ставте їх у коді, що тестується. |
| `utplsql.oracleClientConfigDir` | `""` | Каталог конфігурації Oracle (TNS_ADMIN) з `sqlnet.ora`/`tnsnames.ora`. Необов'язковий; використовується лише в режимі thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Каталог з `tnsnames.ora` для **TNS-аліасів у thin-драйвері**. Порядок: це налаштування → user/machine-значення `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Організація дерева: `file` (за шляхом), `schema` (Schema > Package > Suite > Test) або `tag` (Tag > Suite > Test). У режимі `schema` набори також виявляються з бази даних (`ut_runner.get_suites_info`, з відкатом до `ALL_OBJECTS`/`ALL_SOURCE`), коли у робочій області немає файлів `.pks` — з віртуальним URI `utplsql-db:/` (виконання та перехід до помилки працюють; без CodeLens/декорацій). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Glob-шаблон для вилучення схеми зі шляху. Використовуйте `{schema}` як заповнювач. У режимі `schema` каталоги нижче бази шаблону (напр. `db/*`) визначають схеми, які запитуються в базі даних. |
| `utplsql.discovery.source` | `auto` | Джерело дерева в режимі `schema`: `auto` використовує API бази (`ut_runner.get_suites_info`) і переходить до `ALL_SOURCE`/файлів за недоступності; `database` вимагає API; `file` вимикає виявлення через базу. |
| `utplsql.refreshDebounceMs` | `300` | Затримка (мс) для об'єднання подій спостерігача файлів `.pks`/`.pkb` перед оновленням Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Показує помилки компіляції PL/SQL з бази даних (`ALL_ERRORS`) як підкреслення в редакторі та в панелі «Проблеми» (джерело "utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Показує діагностику конфігурації (підключення, привілеї, версія) та **цілісність інсталяції utPLSQL** (недійсні об'єкти у схемі UT3, зі швидким виправленням "Recompile UT3") з діями швидкого виправлення. |
| `utplsql.showTagsInTree` | `false` | Додає теги `%tags` кожного suite/тесту як суфікс `[tag1, tag2]` до мітки в Test Explorer. |
| `utplsql.autoRun` | `off` | Автозапуск при збереженні (режим watch): `off` або `onSave` (перезапускає набори збереженого `.pks`). |
| `utplsql.autoRunDelayMs` | `500` | Затримка (мс) на файл під час автозапуску; швидкі збереження одного файлу дають один запуск. |
| `utplsql.autoRunQueue` | `skip` | Що робити, якщо автозапуск спрацьовує під час запуску: `skip` ігнорує, `replace` переносить. |
| `utplsql.profiles` | `[]` | Збережені профілі підключення Oracle (ім'я, підключення та перевизначення `sourcePath`/`coverageOwner` тощо) для перемикання між середовищами. **Паролі зберігаються у сховищі ключів ОС (VS Code SecretStorage), а не в налаштуваннях** — поле `connection` зберігає лише `user@//host:port/service`. Старі профілі з вбудованим паролем автоматично переносяться під час першого використання. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID активного профілю (`utplsql.profiles`). Якщо встановлено, перевизначає `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Відстежує представлення, виконані через `V$SQL` (boolean-покриття). Потребує `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Увімкнення налагодження тестів PL/SQL (`DBMS_DEBUG`). Потребує `node-oracledb` + привілеї. Скомпілюйте цільовий пакет з налагоджувальною інформацією (`PLSQL_OPTIMIZE_LEVEL <= 1`) і надайте `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Зупинка на винятках PL/SQL під час налагодження. |
| `utplsql.debugger.timeoutSeconds` | `300` | Час очікування (с) сеансу налагодження. |
| `utplsql.debugger.compileOnDebug` | `false` | Компілює об’єкт з налагоджувальною інформацією (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) перед запуском сеансу налагодження. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Мова повідомлень під час виконання. `auto` слідує за VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; інакше en). Покриває **26 локалі**. |

Приклад (`.vscode/settings.json` проєкту):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

І, перед запуском VSCode (або в профілі PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Для контриб'юторів

Створіть файл `.env` у корені проєкту (gitignored) із змінними
середовища, які використовуються інтеграційними тестами:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Використання

1. Відкрийте проєкт PL/SQL (з кодом і тестовими пакетами).
2. Скомпілюйте код і тести в базі даних (розширення Oracle / SQLcl).
3. Відкрийте подання **Testing** → з'являться набори.
4. Запустіть:
   - Через **CodeLens** — ▶ кнопки Run/Run with Coverage над кожним `%suite` та `%test` у редакторі.
   - Через **полоску ліворуч** біля кожного тесту/набору, або
   - Через **гарячі клавіші** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File тощо), або
   - Кнопку **Run Tests** подання Test Explorer, або
   - **Правий клік** на папці/файлі → *utPLSQL: Run tests…* (з покриттям або без).
5. Після виконання перегляньте:
   - **Вбудовані декорації** (✓/✗/⚠) у редакторі біля анотацій тестів.
   - **Рядок стану** з кількістю пройдених/провалених та загальною тривалістю.
   - **Test Explorer** з детальними результатами.
6. Для покриття використовуйте профіль **Run with Coverage** (або пункт меню "with coverage").
7. Для швидкого повторення виконань:
   - `Ctrl+Shift+U L` — **Rerun Last** (повторює останнє виконання, з покриттям або без).
   - `Ctrl+Shift+U U` — **Run at Cursor** (запускає `%test`/`%suite` під курсором).
   - `Ctrl+Shift+U X` — **Run Failed Only** (запускає лише тести, які не пройшли).
8. **Для прямого режиму Oracle (streaming):** нічого встановлювати не потрібно — VSIX вже містить тонкий драйвер `oracledb`.
9. Для діагностики використовуйте `utPLSQL: Show information` у палітрі — показує версії API/DB з опцією копіювання.
10. **utPLSQL: Select additional reporter...** — QuickPick із репортерами, доступними в базі даних.
11. **utPLSQL: Cancel run** — зупиняє виконання, що триває (`Escape` під час виконання).
12. **utPLSQL: Refresh tests** — примусове повторне виявлення `.pks`.

> 💡 **Під час написання тестів:** парсер керується токенами — достатньо мати `%suite`
> та оголошення `create package` у файлі, і кожен `%test`, за яким іде його
> `PROCEDURE`. Вимог до порожніх рядків немає.

### Підтримувані анотації (v0.10.0+)

Окрім `%suite` та `%test`, виявлення розуміє:

| Анотація | Вплив на Test Explorer |
|---|---|
| `-- %disabled` | Набір або тест **не з'являється** у дереві (пропускається під час виявлення) |
| `-- %throws(-20001)` | Позначає, що тест очікує виняток 20001 (метадані `expectedError`) |
| `-- %tags(fast, critical)` | Теги тесту; фільтруйте запуск налаштуванням `utplsql.tags` (напр. `fast & !integration`) |
| `-- %displayname(Name)` | Власне ім'я, що відображається замість опису `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Позначає набір хуками життєвого циклу (метадані) |

Анотації нечутливі до регістру. У заголовку набору (між `%suite` та першим
`%test`) вони застосовуються до набору; після `%test` — до тесту.

## Команди

Усі команди розширення (палітра `Ctrl+Shift+P`, префікс `utPLSQL:`):

| Команда | Опис | Сполучення в інтерфейсі |
|---|---|---|
| `utPLSQL: Run all tests` | Запускає всі набори у робочій області | ▶ кнопка у поданні Testing |
| `utPLSQL: Run tests in this file` | Запускає набори активного `.pks`/`.pkb` | Правий клік → файл |
| `utPLSQL: Run tests in this file with coverage` | Те саме, з профілем покриття | Правий клік → файл |
| `utPLSQL: Run tests in this folder` | Запускає набори вибраної папки | Правий клік → папка |
| `utPLSQL: Run tests in this folder with coverage` | Те саме, з профілем покриття | Правий клік → папка |
| `utPLSQL: Refresh tests` | Примусове повторне виявлення `.pks` | — |
| `utPLSQL: Cancel run` | Зупиняє запущене виконання | — |
| `utPLSQL: Show utPLSQL info` | Версії API/DB з опцією копіювання | — |
| `utPLSQL: Select additional reporter...` | QuickPick із репортерами бази даних | — |
| `utPLSQL: Clear session connection` | Видаляє підключення з кешу сесії | — |
| `utPLSQL: Rerun Last` | Повторює останнє виконання | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Запускає тест під курсором | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Повторно запускає лише невдалі тести | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Виконує повну перевірку налаштувань (підключення, інсталяція UT3) і показує результати | — |
| `utPLSQL: Configure connection` | Відкриває налаштування на `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Копіює SQL привілеїв у буфер обміну | — |
| `utPLSQL: Show Test Explorer` | Фокусує подання Testing | — |
| `utPLSQL: Switch connection profile...` | Перемикає активний профіль підключення (QuickPick) | Клік у рядку стану (з активним профілем) |
| `utPLSQL: New connection profile...` | Майстер створення та активації профілю | — |
| `utPLSQL: Manage connection profiles` | Відкриває налаштування на `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Імпортує підключення з SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Запускає сеанс налагодження тесту в активному файлі | — |
| `utPLSQL: Перебудувати кеш анотацій` | Перебудовує кеш анотацій utPLSQL у базі та оновлює дерево | — |
| `utPLSQL: Налагодити тест під курсором` | Запускає сеанс налагодження `%test`/`%suite` під курсором | — |
| `utPLSQL: Налагодити невдалі тести` | Запускає сеанс налагодження тестів, що впали в останньому запуску (QuickPick, якщо їх кілька) | — |
| `utPLSQL: Налагодити останній запуск` | Запускає сеанс налагодження останнього запуску | — |
| `utPLSQL: Скомпілювати для налагодження` | Компілює об’єкт вибраного файлу/папки з налагоджувальною інформацією | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Встановити пароль гаманця` | Встановлює/очищає пароль гаманця активного профілю (SecretStorage) | — |
| `utPLSQL: Запустити з reporter (експорт)` | Запускає вибір з обраним reporter і записує вивід у Output/файл (не змінює результати) | Test Explorer → menu do item |
| `utPLSQL: Створити набір тестів…` | створює `ut_<пакет>.pks` з одним `%test` на підпрограму з `.pks`/`.pkb` або об’єкта бази даних, з параметрами `utplsql.generate.*` | — |
| `utPLSQL: Запустити пов’язані тести` | у робочому `.pks`/`.pkb`/`.sql` запускає набори за конвенцією `ut_<об’єкт>` | — |
| `utPLSQL: Перемкнути покриття` | Перемикає режим покриття сеансу (клацніть на рядку стану). | — |
| `utPLSQL: Запустити тести за тегом...` | Запускає suites/тести, що відповідають вибраним тегам (`!tag` виключає). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) — **не** команда палітри: це
> внутрішнє швидке виправлення діагностики "utPLSQL Setup" (недійсні об'єкти у
> схемі utPLSQL).

## Гарячі клавіші

Усі сполучення використовують префікс `Ctrl+Shift+U` (`Cmd+Shift+U` на Mac):

| Сполучення | Команда |
|---|---|
| `Ctrl+Shift+U R` | Запустити всі тести |
| `Ctrl+Shift+U T` | Запустити тести у файлі |
| `Ctrl+Shift+U Shift+T` | Запустити тести у файлі з покриттям |
| `Ctrl+Shift+U F` | Оновити тести |
| `Ctrl+Shift+U I` | Показати інформацію utPLSQL |
| `Ctrl+Shift+U C` | Очистити підключення сесії |
| `Ctrl+Shift+U L` | Повторити останній запуск |
| `Ctrl+Shift+U U` | Запустити під курсором |
| `Ctrl+Shift+U X` | Запустити лише невдалі |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Запустити пов’язані тести |
| `Ctrl+Shift+U D` | Налагодити тест під курсором |
| `Ctrl+Shift+U Shift+D` | Налагодити невдалі тести |
| `Escape` | Скасувати виконання |

## Покриття

- **Виконані** рядки стають зеленими у полі ліворуч; **не виконані** рядки — червоними.
- Вкладка **Test Coverage** показує **відсоток по файлу/папці**.



## Репортери

Розширення завжди включає **два** репортери за замовчуванням:
`ut_documentation_reporter` (stdout) і
`ut_junit_reporter` (результати → Test Explorer).
`ut_coverage_cobertura_reporter` додається **лише під час запуску з покриттям**.

**Динамічна перевірка** — перед запуском із покриттям розширення запитує
базу даних через `TABLE(ut_runner.get_reporters_list())`. Якщо
`UT_COVERAGE_COBERTURA_REPORTER` не існує в базі даних (напр. застарілий
utPLSQL), покриття пропускається з попередженням у виводі. Виконання тестів
ніколи не блокується.

**Додаткові фіксовані репортери** — параметр `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Репортери за замовчуванням автоматично дедуплікуються, навіть якщо
перелічені тут.

**Сession reporter** — команда **Вибрати додатковий reporter...** відкриває QuickPick зі списком із БД; обраний reporter зберігається в сесії та **застосовується під час наступного запуску**.

## Вимоги до бази даних

**Покриття** (завжди) — увімкнення профілювальника:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Без цього тести виконуються, але покриття виходить **порожнім**.

**Виявлення тестів в ІНШИХ схемах** (utPLSQL **спільна** інсталяція, напр. власник `UT3`):
щоб фреймворк бачив і розбирав тести схем застосунків, власнику utPLSQL потрібно
**читати словник** цих схем:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **Лише `SELECT ANY DICTIONARY` НЕ достатньо** — потрібні **прямі** привілеї на ці представлення
  (через `dbms_assert.sql_object_name` у контексті визначника).
- Також має бути встановлений **DDL-тригер** utPLSQL (підтримує кеш анотацій в актуальному стані).
- Перевірка (від імені власника): `SELECT ut_metadata.get_source_view_name FROM dual;` має повертати `dba_source`.

> При інсталяції **у кожній схемі** (utPLSQL у тій самій схемі, що й тести) ці міжсхемні привілеї **не**
> потрібні — фреймворк читає власний вихідний код.

## Відомі обмеження

- Зіставлення результат→тест виконується за ім'ям пакета + ім'ям/описом тесту;
  однакові описи в різних пакетах можуть створювати неоднозначність (індекс
  обмежений пакетом, щоб звести її до мінімуму).
- Виявлення читає `.pks` (специфікації); тримайте анотації `%suite`/`%test` у специфікації.

## Усунення неполадок

| Симптом | Ймовірна причина | Рішення |
|---|---|---|
| Набори не з'являються | Немає покритих `.pks` файлів | Виконайте `utPLSQL: Validate setup` для діагностики |
| Порожнє покриття | Відсутній `GRANT EXECUTE ON DBMS_PROFILER` | Виконайте привілеї з [Вимоги до бази даних](#вимоги-до-бази-даних) або використайте `utPLSQL: Copy coverage grants to clipboard` |
| Порожнє покриття | Oracle 12.2+ потребує додаткові привілеї | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Помилка компіляції без пояснення | Код із синтаксичною помилкою PL/SQL | Залиште `utplsql.compilationDiagnostics.enabled` увімкненим (за замовчуванням); помилки з `ALL_ERRORS` з'являються в панелі «Проблеми» після виконання |
| Помилка підключення | Некоректний рядок або недоступна БД | Використайте `utPLSQL: Validate setup` |
| Тайм-аут під час виконання | Тести виконуються довше, ніж `timeoutMinutes` | Збільште `utplsql.timeoutMinutes` |
| `%suite` не розпізнано | Відсутні `%suite`/`create package` у файлі, або `%test` без `PROCEDURE` | Перевірте специфікацію; виконайте `utPLSQL: Refresh tests` |
| CodeLens не з'являється | `editor.codeLens` вимкнено або конфлікт | Увімкніть `"editor.codeLens": true`; перевірте `utplsql.codeLens.enabled` |
| Гарячі клавіші не працюють | Конфлікт з іншим розширенням або сполученням VSCode | Відкрийте File → Preferences → Keyboard Shortcuts і знайдіть `utplsql`, щоб переназначити |
| Потрібна діагностика | Незрозуміло, що розширення робить усередині | Установіть `UTPLSQL_DEBUG=1` перед запуском VSCode, щоб увімкнути діагностичні логи (контекст збоїв підключення/виявлення/покриття) в консолі Extension Host |

## Примітка

Це незалежний спільнотний проєкт. Він не афілійований з командою фреймворку utPLSQL та корпорацією Oracle, не схвалений і не спонсорований ними. utPLSQL та Oracle є товарними знаками відповідних власників.

## Підтримка

Якщо це розширення вам допомагає, ви можете підтримати його розвиток чашкою кави — цілком необов'язково. ☕

[☕ Пригостити мене кавою](https://buymeacoffee.com/gilclebera)

## Ліцензія

MIT © Gil Cleber Barboza

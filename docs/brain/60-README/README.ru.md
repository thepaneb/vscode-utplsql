---
tipo: readme
status: ativo
locale: ru
titulo: "README (ru)"
publicar: README.ru.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · [[README.es|Español]] · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · **Русский** · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Запускайте и отлаживайте тесты **utPLSQL** (Oracle PL/SQL) прямо в VS Code — нативный **Test Explorer**, визуальное покрытие, отладчик PL/SQL и **прямое выполнение Oracle** через `node-oracledb`. Доступно на **26 языках**; требуется **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer и выполнение

- 🧪 **Нативный Test Explorer** — наборы и тесты отображаются в представлении тестирования; запуск по тесту, набору, файлу или папке.
- 🔍 **CodeLens** — кнопки Run/Run with Coverage над `%suite` и `%test` в редакторе, не покидая ваш код.
- 🧬 **Идентичность PL/SQL** — обнаружение, CodeLens и оформление учитывают `utplsql.discovery.languageIds` (по умолчанию `plsql`, `sql`, `oracle-sql`) и `files.associations`; также работают `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` и собственные расширения.
- ✂️ **Сниппеты** — `ut-` сниппеты для annotations utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) и основных matchers `ut.expect`, доступны в `sql` и `plsql`.
- ⌨️ **Горячие клавиши** — префикс `Ctrl+Shift+U` + клавиша для основных команд (R = Run All, T = Run File, L = Rerun Last и т. д.).
- 🖱️ **Контекстное меню** — щелчок правой кнопкой мыши по **папке** или файлу **`.pks`/`.pkb`** (в Explorer или в редакторе) для запуска тестов.
- 🔁 **Умный повторный запуск** — Rerun Last, Run at Cursor, Run Failed Only одним сочетанием клавиш.
- 🧩 **Дерево с учётом схем** — организация тестов по схеме Schema > Package > Suite > Test в Test Explorer.
- 🏷️ **Теги и случайный порядок** — фильтруйте тесты через `utplsql.tags` (например, `fast & !integration`) или командой `utPLSQL: Run Tests by Tag...` (QuickPick с множественным выбором; `!tag` исключает) и запускайте в случайном порядке с воспроизводимым seed (`utplsql.run.randomOrder`).
- 🧭 **Дерево по тегам** — организуйте Test Explorer как **Tag > Suite > Test** с `utplsql.organization = tag` (набор с несколькими тегами появляется под каждым тегом) и показывайте `[tag1, tag2]` в метках с `utplsql.showTagsInTree`.
- 🏗️ **Создание набора тестов** — создаёт `ut_<пакет>.pks` с одним `%test` на подпрограмму из `.pks`/`.pkb` или объекта базы данных, с параметрами `utplsql.generate.*`.
- ⏱️ **Длительность и сохранение** — результат последнего запуска (статус, сообщение и длительность по тестам) сохраняется после перезагрузки рабочей области; опционально показывает `(1.2s)` на метках тестов (`utplsql.showTestDuration`).
- 🔗 **Связанные тесты** — в рабочем `.pks`/`.pkb`/`.sql` запускает наборы по соглашению `ut_<объект>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Автозапуск при сохранении** — перезапускайте наборы сохранённого `.pks` с `utplsql.autoRun = onSave`, с debounce для каждого файла (`utplsql.autoRunDelayMs`) и политикой очереди, когда запуск уже идёт (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **Обнаружение DB-first** — стройте дерево из `ut_runner.get_suites_info` и перестраивайте кэш аннотаций из палитры.
- 🌳 **Ленивое дерево тестов** — в режиме `schema` пакеты/наборы/тесты разрешаются по мере раскрытия, поэтому большие схемы открываются мгновенно.
- 📁 **Многораневое рабочее пространство** — каждая папка рабочего пространства получает свои наборы тестов, с независимым поиском, запуском и покрытием.
- 🚀 **Oracle напрямую (через node-oracledb)** — потоковая передача в реальном времени, без ожидания завершения пакетного запуска.
- 📜 **SQL-скрипты** — выполнение текущего скрипта, файла из Explorer или целой папки на активном профиле подключения (с учётом charset, с `DBMS_OUTPUT` и `stopOnError`).

### Покрытие

- 📊 **Визуальное покрытие** — цветные поля у каждой строки (покрыто/не покрыто) и процент по каждому файлу во вкладке **Coverage**.
- 📈 **Покрытие операторов и представлений** — вкладка Coverage показывает `% of statements` (PROCEDURE/FUNCTION) по каждому файлу и отслеживает представления, выполненные через `V$SQL`.
- 🎯 **Область покрытия** — включайте/исключайте объекты и regex схем/объектов (`utplsql.coverage.*`), чтобы убрать шум фреймворка и добавить динамически достигаемые объекты.
- 🗂️ **Виртуальный источник из БД** — без локального файла *jump to failure* и покрытие открывают документ только для чтения из `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **HTML-отчёт покрытия** — с `utplsql.coverage.htmlReport` запуск записывает `test-results/coverage.html` и предлагает **Открыть в браузере** / **Сохранить в файл…** без блокировки Test Explorer.

### Отладчик

- 🐛 **Отладка PL/SQL** — точки останова и пошаговая отладка тестов utPLSQL через `DBMS_DEBUG` (нативный Debug Adapter); отлаживайте **под курсором**, **упавшие** тесты или **последний запуск** из палитры (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Подключения и безопасность

- 🔌 **Профили подключения** — сохранение и переключение между несколькими окружениями (DEV/TEST/PROD) с настройками для каждого профиля через строку состояния или палитру команд.
- 🔐 **TNS в thin + wallet** — `utplsql.connections.tnsAdminPath` разрешает алиасы `tnsnames.ora` в thin-драйвере (fallback: SQL Developer/`TNS_ADMIN`); `walletLocation` профиля и `utPLSQL: Set wallet password` хранят пароль wallet в SecretStorage; Секрет wallet привязан к `connection` профиля; при её изменении сохранённый пароль отбрасывается (старые секреты мигрируют при первом чтении).
- ⚡ **Инкрементальная переиндексация** — в режиме file watcher делает debounce по URI и переиндексирует только изменённую suite; tag/schema и серии изменений переходят на full refresh (PRD-103).
- 🧹 **Очистка простаивающего pool** — `utplsql.oraclePoolCloseAfterRun` закрывает простаивающие соединения Oracle после последнего run/coverage/export/discovery; отключите, чтобы держать pool тёплым.
- 🪶 **Лёгкая активация** — расширение активируется только для PL/SQL workspace; проверка setup ленивая, мемоизированная и никогда не открывает Oracle при активации.
- 🔎 **Trace и производительность** — opt-in `utplsql.trace` и `utplsql.perf.enabled`/`perf.reportFile` измеряют discovery, tree build, run, polling и XML parsing; по умолчанию выключены и никогда не логируют учётные данные.
- 🔒 **Усиление безопасности соединений** — настройки соединения теперь `machine`-scoped, расширение отключено в недоверенных рабочих пространствах, а пароль профиля привязан к соединению.
- 🔧 **Диагностика настройки** — упреждающая проверка подключения, привилегий и версии с быстрым исправлением.

### Отчёты

- 🧾 **Run with Reporter (Export)** — запускает выборку с любым репортером БД и пишет вывод в Output или в файл (`utplsql.reporter.*`), не меняя результаты в Test Explorer.

### UX и диагностика

- ✅ **Встроенные декорации** — значки ✓/✗/⚠ в редакторе после выполнения, с подсказкой об ошибке и индикатором в линейке обзора.
- 🔬 **Встроенный diff ожидаемого × фактического** — при сбоях проверок Test Explorer показывает **нативный diff** VS Code со значениями *Expected*/*Actual*, извлечёнными из сообщения репортера.
- 📌 **Строка состояния** — индикатор с количеством пройденных/проваленных тестов, длительностью и прогрессом в реальном времени; нажмите **переключатель покрытия**, чтобы сменить режим покрытия сессии (`utPLSQL: Toggle Coverage`).
- 🎯 **Переход к ошибке** — прямая навигация к строке упавшей проверки (через нативное «Go to Error»).
- 🧱 **Диагностика компиляции** — после каждого запуска ошибки компиляции PL/SQL (`ALL_ERRORS`) появляются в Problems Panel под источником `utPLSQL Compilation` (настройка `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Прогресс и отмена** — долгие запуски показывают уведомление о прогрессе со счётчиком и кнопкой *Cancel* (плюс опциональный `utplsql.timeoutMinutes`).
- 🌍 **i18n — 26 языка** — `utplsql.language` следует за VSCode (26 локали: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Установка

Расширение можно установить двумя способами:

1. **Из Marketplace:** найдите **utPLSQL Test Runner** в панели расширений VSCode (`Ctrl+Shift+X`) и нажмите **Install**.
2. **Вручную (.vsix):** скачайте файл `.vsix` нужной версии и установите его в VSCode:
   * **Через командную строку:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Через интерфейс:** откройте панель Extensions (`Ctrl+Shift+X`), нажмите на три точки `...` (в правом верхнем углу) и выберите **Install from VSIX...**.

## Требования

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** установлен в базе данных Oracle.
- Ничего, кроме базы данных, — в VSIX уже входит тонкий драйвер `oracledb` (без Instant Client).

**Совместимость Oracle / utPLSQL:**

| Oracle | utPLSQL | Примечания |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Рекомендуется; charset `AL32UTF8`. |
| 12.2 | только v3.1.x | v3.2.x не компилируется (`PLS-00222`). `WE8DEC` образа теряет непредставимые символы (например, `€`); тонкий драйвер игнорирует `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |
- **VSCode 1.125+** (Node 24).

Расширение — это лишь «графический клиент»; тесты выполняет сама база данных: напрямую через node-oracledb.

## Подключение

Расширению нужна строка подключения к Oracle для запуска тестов. Разрешение выполняется в следующем порядке:

1. **Активный профиль подключения** — `utplsql.activeProfile`, указывающий на профиль в `utplsql.profiles` (переопределяет всё нижеперечисленное).
2. **Параметр `utplsql.connection`** — считывается из `settings.json` проекта/пользователя.
3. **Переменная окружения `UTPLSQL_CONN`** — заданная до открытия VSCode.
4. **Кэш сессии** — если пользователь уже вводил подключение через запрос.
5. **Запрос пользователю** — спрашивает и сохраняет подключение только в текущей сессии.

Профили подключения (`utplsql.profiles`) также могут переопределять `sourcePath`, `coverageOwner` и т. д. для каждого окружения — см. `utplsql.activeProfile` в таблице конфигурации.

⚠️ **Рекомендация по безопасности:** строка подключения содержит пароль. **НЕ** используйте параметр
`utplsql.connection` в общих окружениях (settings.json может храниться в системе контроля версий или быть
виден другим). Вместо этого **используйте переменную окружения `UTPLSQL_CONN`**:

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

Если ни параметр, ни переменная окружения не заданы, расширение запрашивает подключение и
хранит его только в памяти в течение сессии — используйте команду
**utPLSQL: Clear session connection** (палитра команд), чтобы очистить его.

**Допустимые форматы:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **TNS-алиас**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Ужесточённые настройки:** настройки подключения имеют область **`machine`**; расширение **отключено в недоверенных рабочих пространствах**; пароль профиля **привязан к его подключению**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Как это работает

Расширение подключается напрямую к базе данных Oracle через node-oracledb для запуска тестов.

Никаких временных файлов, никакого ожидания завершения пакета. Результаты появляются в
Test Explorer **по мере завершения каждого теста**.

## Конфигурация

| Параметр | По умолчанию | Описание |
|---|---|---|
| `utplsql.connection` | `""` | Подключение к Oracle. **Оставьте пустым** и используйте переменную окружения `UTPLSQL_CONN`, чтобы не хранить пароль. Если оба значения пусты, расширение запросит подключение (сохраняет его только в сессии). |
| `utplsql.sourcePath` | `install` | Папка с производственным кодом (для сопоставления покрытия с файлами). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Глобы для поиска спецификаций с `%suite`/`%test`. Если ваши тесты в `.sql`, используйте `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Языковые ID, рассматриваемые как PL/SQL при обнаружении, CodeLens и оформлении. Расширения берутся из установленных расширений и `files.associations`; используйте `["plsql"]`, чтобы не сканировать `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Дополнительные попытки при временных сбоях обнаружения (сеть/таймаут). 0 отключает повторы; ошибки аутентификации/доступа не повторяются. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL в секундах для кэша метаданных Oracle в памяти (`get_suites_info`, репортеры и префикс схемы utPLSQL). 0 отключает кэш. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Префикс имени создаваемого пакета тестов. |
| `utplsql.generate.testPackageSuffix` | `""` | Суффикс имени создаваемого пакета тестов. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` на каждую подпрограмму рабочего пакета. |
| `utplsql.generate.generateComments` | `true` | Добавляет `-- TODO` в каждый созданный `%test`. |
| `utplsql.showTestDuration` | `false` | Добавляет длительность последнего запуска к меткам тестов (например, `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Схема-владелец покрываемых объектов. Пусто = используется пользователь подключения (в верхнем регистре). |
| `utplsql.coverage.schemes` | `[]` | Покрываемые схемы (`a_coverage_schemes`). Пусто = пользователь подключения (или `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Объекты для включения в покрытие, в формате `OWNER.NAME` (например, `["APP.MY_PKG"]`). Полезно для объектов, достигаемых только динамически. |
| `utplsql.coverage.excludeObjects` | `[]` | Объекты для исключения из покрытия, в формате `OWNER.NAME` (например, `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex схем для включения в покрытие (например, `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex объектов для включения в покрытие. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex схем для исключения из покрытия. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex объектов для исключения из покрытия (например, `^UT_` для фреймворка utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Записывает HTML-отчёт покрытия в `test-results/coverage.html` и после запуска предлагает **Открыть в браузере** / **Сохранить в файл…** (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Тайм-аут в минутах для выполнения. |
| `utplsql.dbmsOutput` | `false` | Включает `DBMS_OUTPUT` в тестовой сессии. |
| `utplsql.additionalReporters` | `[]` | Дополнительные репортеры для каждого запуска (например, `["ut_coverage_html_reporter"]`). Стандартные (documentation, junit) всегда включаются, и их не нужно перечислять. |
| `utplsql.reporter.clientCharacterSet` | `""` | Клиентская кодировка (`a_client_character_set`) для **Run with Reporter (Export)**. Пусто — значение по умолчанию reporter. |
| `utplsql.reporter.colorConsole` | `false` | Включает ANSI-цвет (`a_color_console`) для текстовых консольных reporter при экспорте. |
| `utplsql.tags` | `""` | Выражение тегов utPLSQL для фильтрации выполняемых тестов (например, `fast & !integration`). Пусто — выполняются все. |
| `utplsql.run.randomOrder` | `false` | Выполняет тесты в случайном порядке, чтобы выявить зависимости порядка между ними. |
| `utplsql.run.randomOrderSeed` | `0` | Seed случайного порядка. `0` = выбирается базой (не воспроизводится); > 0 воспроизводит тот же порядок. |
| `utplsql.codeLens.enabled` | `true` | Показывает кнопки CodeLens Run/Run with Coverage над `%suite` и `%test`. |
| `utplsql.statusBar.enabled` | `true` | Показывает индикатор состояния тестов в строке состояния. |
| `utplsql.decorations.enabled` | `true` | Показывает декорации пройден/провален на строках `%suite` и `%test` после выполнения. |
| `utplsql.oraclePoolMin` | `2` | Минимум подключений, хранимых в пуле Oracle runner (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Максимум подключений в пуле Oracle runner (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Приращение при расширении пула Oracle runner (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Секунды между проверками работоспособности простаивающих подключений пула (node-oracledb). `0` = пинг при каждой выдаче из пула. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Режим драйвера: `thin` (чистый JavaScript, без нативного клиента) или `thick` (использует Oracle Instant Client). Используйте `thick` только для баз, требующих NNE (Native Network Encryption); требует `utplsql.oracleClientLibDir` и перезагрузки окна. |
| `utplsql.oracleClientLibDir` | `""` | Каталог Oracle Instant Client. Обязателен, когда `utplsql.oracleClientMode` имеет значение `thick` (например, `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| Отладка не останавливается на точке останова | Пакет без отладочной информации или отсутствуют привилегии отладки | Скомпилируйте с `PLSQL_OPTIMIZE_LEVEL <= 1` (или `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) и выдайте `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. Точки останова в `test_*.pkb` могут не срабатывать (utPLSQL выполняет тесты через динамический SQL); ставьте их в тестируемом коде. |
| `utplsql.oracleClientConfigDir` | `""` | Каталог конфигурации Oracle (TNS_ADMIN) с `sqlnet.ora`/`tnsnames.ora`. Необязателен; используется только в режиме thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Каталог с `tnsnames.ora` для разрешения **алиасов TNS в thin-драйвере**. Порядок: эта настройка → user/machine-значение `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Организация дерева: `file` (по пути), `schema` (Schema > Package > Suite > Test) или `tag` (Tag > Suite > Test). В режиме `schema` наборы также обнаруживаются в базе данных (`ut_runner.get_suites_info`, с откатом к `ALL_OBJECTS`/`ALL_SOURCE`), когда файлов `.pks` нет в рабочей области, — с виртуальным URI `utplsql-db:/` (работают выполнение и переход к ошибке; без CodeLens/декораций). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Глоб-шаблон для извлечения схемы из пути. Используйте `{schema}` в качестве плейсхолдера. В режиме `schema` каталоги ниже базового шаблона (например, `db/*`) определяют схемы, по которым выполняется запрос в базе данных. |
| `utplsql.discovery.source` | `auto` | Источник дерева в режиме `schema`: `auto` использует API базы (`ut_runner.get_suites_info`) и переходит к `ALL_SOURCE`/файлам при недоступности; `database` требует API; `file` отключает обнаружение через базу. |
| `utplsql.refreshDebounceMs` | `300` | Задержка (мс) для объединения событий наблюдателя файлов `.pks`/`.pkb` перед обновлением Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Показывает ошибки компиляции PL/SQL из базы данных (`ALL_ERRORS`) в виде подчёркиваний в редакторе и в панели «Проблемы» (источник "utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Показывает диагностику конфигурации (подключение, привилегии, версия) и **целостность установки utPLSQL** (недействительные объекты в схеме UT3, с быстрым исправлением «Recompile UT3») с действиями быстрого исправления. |
| `utplsql.showTagsInTree` | `false` | Добавляет теги `%tags` каждой suite/теста как суффикс `[tag1, tag2]` к метке в Test Explorer. |
| `utplsql.autoRun` | `off` | Автозапуск при сохранении (режим watch): `off` или `onSave` (перезапускает наборы сохранённого `.pks`). |
| `utplsql.autoRunDelayMs` | `500` | Задержка (мс) на файл при автозапуске; быстрые сохранения одного файла дают один запуск. |
| `utplsql.autoRunQueue` | `skip` | Что делать, если автозапуск срабатывает во время запуска: `skip` игнорирует, `replace` переносит. |
| `utplsql.profiles` | `[]` | Сохранённые профили подключения к Oracle (имя, подключение и переопределения `sourcePath`/`coverageOwner`/и т. д.) для переключения между окружениями. **Пароли хранятся в связке ключей ОС (VS Code SecretStorage), а не в настройках** — поле `connection` хранит только `user@//host:port/service`. Старые профили со встроенным паролем автоматически переносятся при первом использовании. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID активного профиля (`utplsql.profiles`). Если задан, переопределяет `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Отслеживает представления, выполненные через `V$SQL` (логическое покрытие). Требуется `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Включает отладку тестов PL/SQL (`DBMS_DEBUG`). Требуется `node-oracledb` + привилегии. Скомпилируйте целевой пакет с отладочной информацией (`PLSQL_OPTIMIZE_LEVEL <= 1`) и выдайте `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Останавливается на исключениях PL/SQL во время отладки. |
| `utplsql.debugger.timeoutSeconds` | `300` | Тайм-аут (с) сеанса отладки. |
| `utplsql.debugger.compileOnDebug` | `false` | Компилирует объект с отладочной информацией (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) перед запуском сеанса отладки. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Язык сообщений среды выполнения. `auto` следует за VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; в остальных случаях en). Охватывает **26 локали**. |

Пример (`.vscode/settings.json` проекта):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

И перед открытием VSCode (или в профиле PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Для контрибьюторов

Создайте файл `.env` в корне проекта (gitignored) с переменными
окружения, используемыми интеграционными тестами:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Использование

1. Откройте проект PL/SQL (с кодом и тестовыми пакетами).
2. Скомпилируйте код и тесты в базе данных (расширение Oracle / SQLcl).
3. Откройте представление **Testing** — появятся наборы.
4. Запуск:
   - Через **CodeLens** — кнопки ▶ Run/Run with Coverage над каждым `%suite` и `%test` в редакторе.
   - Через **поле (gutter)** рядом с каждым тестом/набором, или
   - Через **горячие клавиши** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File и т. д.), или
   - Кнопку **Run Tests** в представлении Test Explorer, или
   - **Правый щелчок** по папке/файлу → *utPLSQL: Run tests…* (с покрытием или без).
5. После выполнения смотрите:
   - **Встроенные декорации** (✓/✗/⚠) в редакторе рядом с аннотациями тестов.
   - **Строку состояния** с количеством пройденных/проваленных тестов и общей длительностью.
   - **Test Explorer** с подробными результатами.
6. Для покрытия используйте профиль **Run with Coverage** (или пункт меню «with coverage»).
7. Для быстрого повторения запусков:
   - `Ctrl+Shift+U L` — **Rerun Last** (повторяет последний запуск, с покрытием или без).
   - `Ctrl+Shift+U U` — **Run at Cursor** (запускает `%test`/`%suite` под курсором).
   - `Ctrl+Shift+U X` — **Run Failed Only** (запускает только проваленные тесты).
8. **Для прямого подключения к Oracle (потоковая передача):** ничего устанавливать не нужно — в VSIX уже входит тонкий драйвер `oracledb`.
9. Для диагностики используйте `utPLSQL: Show information` в палитре — показывает версии с возможностью копирования.
10. **utPLSQL: Select additional reporter...** — QuickPick с репортерами, доступными в базе данных.
11. **utPLSQL: Cancel run** — останавливает выполняющийся запуск (`Escape` во время выполнения).
12. **utPLSQL: Refresh tests** — принудительно перевыполняет поиск `.pks`.

> 💡 **При написании тестов:** парсер управляется токенами — достаточно `%suite`
> и объявления `create package` в файле, а также каждого `%test` с последующим
> `PROCEDURE`. Требования к пустым строкам нет.

### Поддерживаемые аннотации (v0.10.0+)

Помимо `%suite` и `%test`, поиск понимает:

| Аннотация | Эффект в Test Explorer |
|---|---|
| `-- %disabled` | Набор или тест **не отображается** в дереве (пропускается при поиске) |
| `-- %throws(-20001)` | Указывает, что тест ожидает исключение 20001 (метаданные `expectedError`) |
| `-- %tags(fast, critical)` | Теги теста; фильтруйте запуск настройкой `utplsql.tags` (например, `fast & !integration`) |
| `-- %displayname(Name)` | Пользовательское имя, отображаемое вместо описания `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Отмечает набор хуками жизненного цикла (метаданные) |

Аннотации не чувствительны к регистру. В заголовке набора (между `%suite` и первым
`%test`) они применяются к набору; после `%test` — к тесту.

## Команды

Все команды расширения (палитра `Ctrl+Shift+P`, префикс `utPLSQL:`):

| Команда | Описание | Сочетание клавиш в UI |
|---|---|---|
| `utPLSQL: Run all tests` | Запускает все наборы в рабочей области | ▶ кнопка в представлении Testing |
| `utPLSQL: Run tests in this file` | Запускает наборы активного `.pks`/`.pkb` | Правый щелчок → файл |
| `utPLSQL: Run tests in this file with coverage` | То же, с профилем покрытия | Правый щелчок → файл |
| `utPLSQL: Run tests in this folder` | Запускает наборы выбранной папки | Правый щелчок → папка |
| `utPLSQL: Run tests in this folder with coverage` | То же, с профилем покрытия | Правый щелчок → папка |
| `utPLSQL: Refresh tests` | Принудительно перевыполняет поиск `.pks` | — |
| `utPLSQL: Cancel run` | Останавливает выполняющийся запуск | — |
| `utPLSQL: Show utPLSQL info` | Версии с возможностью копирования | — |
| `utPLSQL: Select additional reporter...` | QuickPick с репортерами базы данных | — |
| `utPLSQL: Clear session connection` | Удаляет подключение из кэша сессии | — |
| `utPLSQL: Rerun Last` | Повторяет последний запуск | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Запускает тест под курсором | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Повторно запускает только проваленные тесты | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Выполняет полную проверку настройки (подключение, установка UT3) и показывает результаты | — |
| `utPLSQL: Configure connection` | Открывает настройки в `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Копирует SQL-привилегии покрытия в буфер обмена | — |
| `utPLSQL: Show Test Explorer` | Переводит фокус на представление Testing | — |
| `utPLSQL: Switch connection profile...` | Переключает активный профиль подключения (QuickPick) | Щелчок по строке состояния (при активном профиле) |
| `utPLSQL: New connection profile...` | Мастер создания и активации профиля | — |
| `utPLSQL: Manage connection profiles` | Открывает настройки в `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Импортирует подключения из SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Запускает сеанс отладки теста в активном файле | — |
| `utPLSQL: Перестроить кэш аннотаций` | Перестраивает кэш аннотаций utPLSQL в базе и обновляет дерево | — |
| `utPLSQL: Отладка теста под курсором` | Запускает сеанс отладки `%test`/`%suite` под курсором | — |
| `utPLSQL: Отладка неудачных тестов` | Запускает сеанс отладки тестов, упавших в последнем запуске (QuickPick, если их несколько) | — |
| `utPLSQL: Отладка последнего запуска` | Запускает сеанс отладки последнего запуска | — |
| `utPLSQL: Скомпилировать для отладки` | Компилирует объект выбранного файла/папки с отладочной информацией | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Задать пароль кошелька` | Задаёт/очищает пароль кошелька активного профиля (SecretStorage) | — |
| `utPLSQL: Запустить с reporter (экспорт)` | Запускает выбор с выбранным reporter и пишет вывод в Output/файл (не меняет результаты) | Test Explorer → menu do item |
| `utPLSQL: Создать набор тестов…` | создаёт `ut_<пакет>.pks` с одним `%test` на подпрограмму из `.pks`/`.pkb` или объекта базы данных, с параметрами `utplsql.generate.*` | — |
| `utPLSQL: Запустить связанные тесты` | в рабочем `.pks`/`.pkb`/`.sql` запускает наборы по соглашению `ut_<объект>` | — |
| `utPLSQL: Переключить покрытие` | Переключает режим покрытия сеанса (щелчок по строке состояния). | — |
| `utPLSQL: Запустить тесты по тегу...` | Запускает suites/тесты, соответствующие выбранным тегам (`!tag` исключает). | — |

> **Recompile UT3** (`utplsql.recompileUt3`) **не является** командой палитры — это
> внутреннее быстрое исправление диагностики «utPLSQL Setup» (недействительные объекты в
> схеме utPLSQL).

## Горячие клавиши

Все сочетания используют префикс `Ctrl+Shift+U` (`Cmd+Shift+U` на Mac):

| Сочетание | Команда |
|---|---|
| `Ctrl+Shift+U R` | Запустить все тесты |
| `Ctrl+Shift+U T` | Запустить тесты в файле |
| `Ctrl+Shift+U Shift+T` | Запустить тесты в файле с покрытием |
| `Ctrl+Shift+U F` | Обновить тесты |
| `Ctrl+Shift+U I` | Показать информацию utPLSQL |
| `Ctrl+Shift+U C` | Очистить подключение сессии |
| `Ctrl+Shift+U L` | Повторить последний запуск |
| `Ctrl+Shift+U U` | Запустить под курсором |
| `Ctrl+Shift+U X` | Запустить только проваленные |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Запустить связанные тесты |
| `Ctrl+Shift+U D` | Отладка теста под курсором |
| `Ctrl+Shift+U Shift+D` | Отладка неудачных тестов |
| `Escape` | Отменить выполнение |

## Покрытие

- **Выполненные** строки становятся зелёными в поле (gutter); **не выполненные** строки — красными.
- Вкладка **Test Coverage** показывает **процент по файлу/папке**.



Расширение сопоставляет покрытие с исходными файлами через `utplsql.sourcePath`. `-owner`
выводится из подключения (или из `utplsql.coverageOwner`).

## Репортеры

Расширение всегда включает **два** репортера по умолчанию:
`ut_documentation_reporter` (stdout) и
`ut_junit_reporter` (результаты → Test Explorer).
`ut_coverage_cobertura_reporter` добавляется **только при запуске с покрытием**.

**Динамическая проверка** — перед запуском с покрытием расширение запрашивает
базу данных через `TABLE(ut_runner.get_reporters_list())`. Если
`UT_COVERAGE_COBERTURA_REPORTER` не существует в базе данных (например, устаревший
utPLSQL), покрытие пропускается с предупреждением в выводе. Выполнение тестов
никогда не блокируется.

**Дополнительные фиксированные репортеры** — параметр `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Репортеры по умолчанию автоматически дедуплицируются, даже если они
перечислены здесь.

**Сессионный reporter** — команда **Выбрать дополнительный reporter...** открывает QuickPick со списком из БД; выбранный reporter сохраняется в сессии и **применяется при следующем запуске**.

## Требования к базе данных

**Покрытие** (всегда) — включает профилировщик:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Без этого тесты выполняются, но покрытие получается **пустым**.

**Обнаружение тестов в ДРУГИХ схемах** (**общая** установка utPLSQL, например, владелец `UT3`):
чтобы фреймворк видел и разбирал тесты схем приложений, владельцу utPLSQL нужно
**читать словарь** этих схем:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` в одиночку НЕ достаточно** — нужны **прямые** привилегии на эти представления
  (из-за `dbms_assert.sql_object_name` в контексте определителя).
- Также должен быть установлен **DDL-триггер** utPLSQL (поддерживает кэш аннотаций в актуальном состоянии).
- Проверка (от имени владельца): `SELECT ut_metadata.get_source_view_name FROM dual;` должна возвращать `dba_source`.

> При установке **в каждой схеме** (utPLSQL в той же схеме, что и тесты) эти межсхемные привилегии **не**
> нужны — фреймворк читает собственный исходный код.

## Известные ограничения

- Сопоставление результат→тест выполняется по имени пакета + имени/описанию теста;
  одинаковые описания в разных пакетах могут создавать неоднозначность (индекс
  ограничен пакетом, чтобы свести её к минимуму).
- Поиск читает `.pks` (спецификации); держите аннотации `%suite`/`%test` в спецификации.

## Устранение неполадок

| Симптом | Вероятная причина | Решение |
|---|---|---|
| Наборы не отображаются | База данных не найдена | Выполните `utPLSQL: Validate setup` для диагностики |
| Пустое покрытие | Отсутствует `GRANT EXECUTE ON DBMS_PROFILER` | Выполните привилегии из [Требования к базе данных](#требования-к-базе-данных) или используйте `utPLSQL: Copy coverage grants to clipboard` |
| Пустое покрытие | Oracle 12.2+ требует дополнительные привилегии | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Ошибка компиляции без указания причины | Код с синтаксической ошибкой PL/SQL | Оставьте `utplsql.compilationDiagnostics.enabled` включённым (по умолчанию); ошибки из `ALL_ERRORS` появляются в панели «Проблемы» после выполнения |
| Ошибка подключения | Некорректная строка или недоступная БД | Используйте `utPLSQL: Validate setup` |
| Тайм-аут при выполнении | Тесты выполняются дольше, чем `timeoutMinutes` | Увеличьте `utplsql.timeoutMinutes` |
| `%suite` не распознан | Отсутствует `%suite`/`create package` в файле или `%test` без `PROCEDURE` | Проверьте спецификацию; выполните `utPLSQL: Refresh tests` |
| CodeLens не появляется | `editor.codeLens` отключён или конфликт | Включите `"editor.codeLens": true`; проверьте `utplsql.codeLens.enabled` |
| Горячие клавиши не работают | Конфликт с другим расширением или сочетанием VSCode | Откройте File → Preferences → Keyboard Shortcuts и найдите `utplsql`, чтобы переназначить |
| Нужна диагностика | Неясно, что расширение делает внутри | Установите `UTPLSQL_DEBUG=1` перед запуском VSCode для включения диагностических логов (контекст сбоев подключения/обнаружения/покрытия) в консоли Extension Host |

## Примечание

Это независимый общественный проект. Он не аффилирован с командой фреймворка utPLSQL и корпорацией Oracle, не одобрен и не спонсируется ими. utPLSQL и Oracle являются товарными знаками соответствующих владельцев.

## Поддержка

Если это расширение вам помогает, вы можете поддержать его развитие чашкой кофе — совершенно необязательно. ☕

[☕ Угостить меня кофе](https://buymeacoffee.com/gilclebera)

## Лицензия

MIT © Gil Cleber Barboza

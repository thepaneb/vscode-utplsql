---
tipo: readme
status: ativo
locale: es
titulo: "README (es)"
publicar: README.es.md
origem: ["README (extensão)","MOC - I18n"]
verificado: 2026-12-04
tags: [readme]
---

<p align="center">
  <img src="images/icon.png" alt="utPLSQL Test Runner Logo" width="128" height="128">
</p>

<div align="center">

[[README (extensão)|English]] · [[README.ar|العربية]] · [[README.he|עברית]] · [[README.zh-CN|中文(简体)]] · [[README.zh-TW|中文(繁體)]] · [[README.ja|日本語]] · [[README.ko|한국어]] · **Español** · [[README.fr|Français]] · [[README.pt-BR|Português]] · [[README.it|Italiano]] · [[README.ro|Română]] · [[README.de|Deutsch]] · [[README.ru|Русский]] · [[README.pl|Polski]] · [[README.uk|Українська]] · [[README.cs|Čeština]] · [[README.bg|Български]] · [[README.sr|Српски]] · [[README.tr|Türkçe]] · [[README.el|Ελληνικά]] · [[README.hu|Magyar]] · [[README.id|Bahasa Indonesia]] · [[README.vi|Tiếng Việt]] · [[README.th|ไทย]] · [[README.en-GB|English (UK)]]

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

Ejecuta y depura pruebas **utPLSQL** (Oracle PL/SQL) directamente en VS Code — **Test Explorer** nativo, cobertura visual, depurador PL/SQL y ejecución **directa a Oracle** vía `node-oracledb`. Disponible en **26 idiomas**; requiere **VS Code 1.125+** (Node 24).

> 📚 **Knowledge base:** rules, PRDs, ADRs, glossary and templates live in [docs/brain/README.md](https://github.com/thepaneb/vscode-utplsql/blob/main/docs/brain/README.md) and are reusable under the MIT license.

### Test Explorer y ejecución

- 🧪 **Test Explorer nativo** — las suites y los tests aparecen en la vista de pruebas; ejecute por test, suite, archivo o carpeta.
- 🔍 **CodeLens** — botones Run/Run with Coverage sobre `%suite` y `%test` en el editor, sin salir del código.
- 🧬 **Identidad PL/SQL** — el descubrimiento, CodeLens y las decoraciones respetan `utplsql.discovery.languageIds` (por defecto `plsql`, `sql`, `oracle-sql`) y `files.associations`; `.pls`, `.plb`, `.tps`, `.tpb`, `.vw` y extensiones propias también funcionan.
- ✂️ **Snippets** — snippets `ut-` para las annotations de utPLSQL (`%suite`, `%test`, `%context`, lifecycle, `%tags`/`%throws`) y los principales matchers de `ut.expect`, disponibles en `sql` y `plsql`.
- ⌨️ **Atajos de teclado** — prefijo `Ctrl+Shift+U` + tecla para los comandos principales (R = Run All, T = Run File, L = Rerun Last, etc.).
- 🖱️ **Menú contextual** — clic derecho en una **carpeta** o en un archivo **`.pks`/`.pkb`** (en el Explorer o en el editor) para ejecutar los tests.
- 🔁 **Smart Re-run** — Rerun Last, Run at Cursor, Run Failed Only con un único atajo.
- 🧩 **Árbol consciente del esquema** — organice los tests por Schema > Package > Suite > Test en el Test Explorer.
- 🏷️ **Etiquetas y orden aleatorio** — filtra tests con `utplsql.tags` (p. ej. `fast & !integration`) o el comando `utPLSQL: Run Tests by Tag...` (QuickPick de selección múltiple; `!tag` excluye), y ejecuta en orden aleatorio con semilla reproducible (`utplsql.run.randomOrder`).
- 🧭 **Árbol por etiqueta** — organiza el Test Explorer como **Tag > Suite > Test** con `utplsql.organization = tag` (una suite con varias etiquetas aparece bajo cada etiqueta) y muestra `[tag1, tag2]` en los rótulos con `utplsql.showTagsInTree`.
- 🏗️ **Generación de suite** — genera `ut_<paquete>.pks` con un `%test` por rutina desde un `.pks`/`.pkb` o un objeto de la base de datos, con las opciones `utplsql.generate.*`.
- ⏱️ **Duración y persistencia** — el resultado de la última ejecución (estado, mensaje y duración por test) sobrevive a la recarga del workspace; opcionalmente muestra `(1.2s)` en las etiquetas (`utplsql.showTestDuration`).
- 🔗 **Tests relacionados** — en un `.pks`/`.pkb`/`.sql` de producción, ejecuta las suites por la convención `ut_<objeto>` (`Ctrl+Shift+U Shift+R`).
- ♻️ **Ejecución automática al guardar** — vuelve a ejecutar las suites del `.pks` guardado con `utplsql.autoRun = onSave`, con un debounce por archivo (`utplsql.autoRunDelayMs`) y una política de cola cuando ya hay una ejecución en curso (`utplsql.autoRunQueue`: `skip`/`replace`).
- 🗄️ **Descubrimiento DB-first** — construye el árbol desde `ut_runner.get_suites_info` y reconstruye la caché de anotaciones desde la paleta.
- 🌳 **Árbol de tests perezoso** — en modo `schema`, los packages/suites/tests se resuelven bajo demanda al expandir, así los esquemas grandes se abren al instante.
- 📁 **Espacio de trabajo multi-root** — cada carpeta del espacio de trabajo tiene sus propias suites, con descubrimiento, ejecución y cobertura independientes.
- 🚀 **Oracle directo (vía node-oracledb)** — streaming en tiempo real, sin esperar a que termine el lote.
- 📜 **Scripts SQL** — ejecuta el script actual, un archivo del Explorer o una carpeta completa contra el perfil de conexión activo (respeta el charset, con `DBMS_OUTPUT` y `stopOnError`).

### Cobertura

- 📊 **Cobertura visual** — gutters coloreados por línea (cubierta/no cubierta) y porcentaje por archivo en la pestaña **Coverage**.
- 📈 **Cobertura por declaración y de vistas** — la pestaña Coverage muestra `% de declaraciones` (PROCEDURE/FUNCTION) por archivo y rastrea las vistas ejecutadas vía `V$SQL`.
- 🎯 **Alcance de cobertura** — incluye/excluye objetos y regex de esquema/objeto (`utplsql.coverage.*`) para quitar ruido del framework y añadir objetos alcanzados dinámicamente.
- 🗂️ **Fuente virtual de la base** — sin archivo local, el *jump to failure* y la cobertura abren un documento de solo lectura resuelto desde `ALL_SOURCE` (`utplsql-source:/…`).
- 🧾 **Informe HTML de cobertura** — con `utplsql.coverage.htmlReport`, la ejecución escribe `test-results/coverage.html` y ofrece **Abrir en el navegador** / **Guardar en archivo…** sin bloquear el Test Explorer.

### Depurador

- 🐛 **Depuración PL/SQL** — breakpoints y depuración paso a paso de tests utPLSQL vía `DBMS_DEBUG` (Debug Adapter nativo); depura **en el cursor**, los tests **fallidos** o la **última ejecución** desde la paleta (`utPLSQL: Debug Test at Cursor`, `Debug Failed Tests`, `Debug Last Run`).

### Conexiones y seguridad

- 🔌 **Perfiles de conexión** — guarde y alterne entre múltiples entornos (DEV/TEST/PROD) con configuración por perfil, desde la barra de estado o la paleta de comandos.
- 🔐 **TNS en thin + wallet** — `utplsql.connections.tnsAdminPath` resuelve alias de `tnsnames.ora` en el driver thin (fallback a SQL Developer/`TNS_ADMIN`); `walletLocation` del perfil y `utPLSQL: Set wallet password` guardan la contraseña de la wallet en el SecretStorage; El secreto de la wallet está vinculado a la `connection` del perfil; cambiarla descarta la contraseña guardada (los secretos antiguos se migran en la primera lectura).
- ⚡ **Reindexación incremental** — en modo file el watcher hace debounce por URI y reindexa solo la suite cambiada; tag/schema y las ráfagas caen en un full refresh (PRD-103).
- 🧹 **Limpieza del pool inactivo** — `utplsql.oraclePoolCloseAfterRun` cierra las conexiones inactivas del pool Oracle tras el último run/coverage/export/discovery; desactívelo para mantener el pool caliente.
- 🪶 **Activación ligera** — la extensión solo se activa para workspaces PL/SQL; la validación de setup es lazy, memoizada y nunca abre Oracle durante la activación.
- 🔎 **Trace y rendimiento** — `utplsql.trace` y `utplsql.perf.enabled`/`perf.reportFile` (opt-in) miden discovery, tree build, run, polling y XML parsing; desactivados por defecto y nunca registran credenciales.
- 🔒 **Endurecimiento de seguridad de las conexiones** — los ajustes de conexión son `machine`-scoped, la extensión se deshabilita en espacios de trabajo no confiables y la contraseña del perfil queda vinculada a la conexión.
- 🔧 **Diagnósticos de configuración** — validación proactiva de conexión, grants y versión con quick-fix.

### Informes

- 🧾 **Run with Reporter (Export)** — ejecuta la selección con cualquier reporter de la base y guarda la salida en Output o en un archivo (`utplsql.reporter.*`), sin cambiar los resultados del Test Explorer.

### UX y diagnósticos

- ✅ **Decoraciones en línea** — iconos ✓/✗/⚠ en el editor después de la ejecución, con tooltip del fallo y overview ruler.
- 🔬 **Diff inline esperado × real** — en fallos de aserción, el Test Explorer muestra el **diff nativo** de VS Code con los valores *Expected*/*Actual* extraídos del mensaje del reporter.
- 📌 **Barra de estado** — indicador con recuento de pass/fail, duración y progreso en tiempo real; haz clic en el **toggle de cobertura** para cambiar el modo de cobertura de la sesión (`utPLSQL: Toggle Coverage`).
- 🎯 **Salto al fallo** — navegación directa a la línea de la aserción que falló (mediante el "Go to Error" nativo).
- 🧱 **Diagnósticos de compilación** — tras cada ejecución, los errores de compilación PL/SQL (`ALL_ERRORS`) aparecen en el Problems Panel bajo el source `utPLSQL Compilation` (ajuste `utplsql.compilationDiagnostics.enabled`).
- ⏳ **Progreso y cancelación** — las ejecuciones largas muestran una notificación de progreso con conteo y botón *Cancel* (más `utplsql.timeoutMinutes` opcional).
- 🌍 **i18n — 26 idiomas** — `utplsql.language` sigue a VSCode (26 locales: pt-br, en, en-gb, es, zh-cn, zh-tw, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, ar, he).


## Instalación

La extensión se puede instalar de dos maneras:

1. **Desde el Marketplace:** busque **utPLSQL Test Runner** en el panel de extensiones de VSCode (`Ctrl+Shift+X`) y haga clic en **Instalar**.
2. **Manualmente (.vsix):** descargue el archivo `.vsix` de la versión deseada e instálelo en VSCode:
   * **Mediante línea de comandos:** `code --install-extension vscode-utplsql-<version>.vsix`
   * **Mediante la interfaz:** abra el panel de Extensiones (`Ctrl+Shift+X`), haga clic en los tres puntos `...` (esquina superior derecha) y seleccione **Install from VSIX...**.

## Requisitos

- [**utPLSQL**](https://github.com/utPLSQL/utPLSQL) **(UT3)** instalado en la base de datos Oracle.
- **VSCode 1.125+** (Node 24).

La extensión se conecta directamente a la base de datos Oracle mediante `node-oracledb` (driver thin, sin Instant Client). El VSIX ya incluye el paquete `oracledb`.

**Compatibilidad Oracle / utPLSQL:**

| Oracle | utPLSQL | Notas |
|---|---|---|
| 18c+ | v3.2.x (18c+) / v3.1.x | Recomendado; charset `AL32UTF8`. |
| 12.2 | solo v3.1.x | El v3.2.x no compila (`PLS-00222`). El charset `WE8DEC` de la imagen pierde caracteres no representables (p. ej. `€`); el driver thin ignora `NLS_LANG`. |
| 11.2 (11g R2) | v3.1.x only | **Thick mode required** (thin starts at 12.1); coverage via `DBMS_PROFILER`. Instant Client 19c+. |

## Conexión

La extensión necesita una cadena de conexión Oracle para ejecutar los tests. La resolución sigue este orden:

1. **Perfil de conexión activo** — `utplsql.activeProfile` apuntando a un perfil en `utplsql.profiles` (sobrescribe todo lo anterior).
2. **Setting `utplsql.connection`** — leído del `settings.json` del proyecto/usuario.
3. **Variable de entorno `UTPLSQL_CONN`** — definida antes de abrir VSCode.
4. **Caché de la sesión** — si el usuario ya escribió la conexión mediante el prompt.
5. **Prompt al usuario** — pregunta y la conserva solo en la sesión actual.

Los perfiles de conexión (`utplsql.profiles`) también pueden sobrescribir `sourcePath`, `coverageOwner`, etc. por entorno — vea `utplsql.activeProfile` en la tabla de configuración.

⚠️ **Recomendación de seguridad:** la cadena de conexión contiene una contraseña. **NO** use el
setting `utplsql.connection` en entornos compartidos (el settings.json puede estar versionado o ser
visible para otros). En su lugar, **use la variable de entorno `UTPLSQL_CONN`**:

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

Si ni el setting ni la variable de entorno están definidos, la extensión pregunta la conexión y
la conserva solo en memoria durante la sesión — use el comando
**utPLSQL: Clear session connection** (paleta de comandos) para limpiarla.

**Formatos aceptados:**
- **EZ Connect**: `user/pass@//host:1521/service`
- **Alias TNS**: `user/pass@tns_alias`
- **Wallet (Oracle Cloud)**: `user/pass@tcps://host:1522/service?wallet_location=/path/wallet`

> 🔒 **Ajustes reforzados:** los ajustes de conexión son **`machine`-scoped**; la extensión está **deshabilitada en espacios de trabajo no confiables**; y la contraseña del perfil está **vinculada a su conexión**. (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`, `utplsql.connections.tnsAdminPath`)

## Cómo funciona

La extensión se conecta directamente a la base de datos Oracle mediante `node-oracledb`, transmite los resultados en tiempo real y los traduce a las APIs nativas de VSCode.

Sin archivos temporales, sin esperar al lote. Los resultados aparecen en el
Test Explorer **a medida que cada test termina**.

## Configuración

| Setting | Default | Descripción |
|---|---|---|
| `utplsql.connection` | `""` | Conexión Oracle. **Déjela vacía** y use la variable de entorno `UTPLSQL_CONN` para no almacenar la contraseña. Si ambas están vacías, la extensión pregunta (la conserva solo en la sesión). |
| `utplsql.sourcePath` | `install` | Carpeta del código de producción (para mapear la cobertura a los archivos). |
| `utplsql.includePatterns` | `["**/*.pks"]` | Globs para descubrir los specs con `%suite`/`%test`. Si sus tests están en `.sql`, use `["**/*.sql"]`. |
| `utplsql.discovery.languageIds` | `["plsql", "sql", "oracle-sql"]` | Language IDs tratados como PL/SQL en el descubrimiento, CodeLens y decoraciones. Las extensiones se resuelven desde las extensiones instaladas y `files.associations`; usa `["plsql"]` para no escanear `.sql`. |
| `utplsql.discovery.retryAttempts` | `2` | Intentos adicionales para fallos transitorios de descubrimiento en la base (red/timeout). 0 desactiva; los errores de autenticación/permiso nunca se reintentan. |
| `utplsql.discovery.cacheTtlSeconds` | `30` | TTL en segundos de la caché en memoria de metadatos Oracle (`get_suites_info`, reporters y prefijo del esquema utPLSQL). 0 desactiva la caché. |
| `utplsql.generate.testPackagePrefix` | `ut_` | Prefijo del nombre del paquete de pruebas generado. |
| `utplsql.generate.testPackageSuffix` | `""` | Sufijo del nombre del paquete de pruebas generado. |
| `utplsql.generate.numberOfTestsPerUnit` | `1` | `%test` generados por rutina del paquete de producción. |
| `utplsql.generate.generateComments` | `true` | Añade `-- TODO` a cada `%test` generado. |
| `utplsql.showTestDuration` | `false` | Añade la duración de la última ejecución a las etiquetas de los tests (p. ej. `(1.2s)`). |
| `utplsql.coverageOwner` | `""` | Esquema propietario de los objetos cubiertos. Vacío = usa el usuario de la conexión (en mayúsculas). |
| `utplsql.coverage.schemes` | `[]` | Esquemas cubiertos (`a_coverage_schemes`). Vacío = usuario de la conexión (o `utplsql.coverageOwner`). |
| `utplsql.coverage.includeObjects` | `[]` | Objetos a incluir en la cobertura, como `OWNER.NAME` (p. ej. `["APP.MI_PKG"]`). Útil para objetos alcanzados solo dinámicamente. |
| `utplsql.coverage.excludeObjects` | `[]` | Objetos a excluir de la cobertura, como `OWNER.NAME` (p. ej. `["UT3.UT_COVERAGE"]`). |
| `utplsql.coverage.includeSchemaExpr` | `""` | Regex de esquemas a incluir en la cobertura (p. ej. `^APP$`). |
| `utplsql.coverage.includeObjectExpr` | `""` | Regex de objetos a incluir en la cobertura. |
| `utplsql.coverage.excludeSchemaExpr` | `""` | Regex de esquemas a excluir de la cobertura. |
| `utplsql.coverage.excludeObjectExpr` | `""` | Regex de objetos a excluir de la cobertura (p. ej. `^UT_` para el framework utPLSQL). |
| `utplsql.coverage.htmlReport` | `false` | Escribe el informe HTML de cobertura en `test-results/coverage.html` y ofrece **Abrir en el navegador** / **Guardar en archivo…** tras la ejecución (fire-and-forget). |
| `utplsql.timeoutMinutes` | `60` | Timeout en minutos para la ejecución de los tests. |
| `utplsql.dbmsOutput` | `false` | Habilita `DBMS_OUTPUT` en la sesión de pruebas. Útil para depuración. |
| `utplsql.additionalReporters` | `[]` | Reporters adicionales para incluir en cada ejecución (p. ej. `["ut_coverage_html_reporter"]`). Los predeterminados (documentation, junit) siempre se incluyen y no es necesario listarlos. |
| `utplsql.reporter.clientCharacterSet` | `""` | Charset del cliente (`a_client_character_set`) para **Run with Reporter (Export)**. Vacío usa el default del reporter. |
| `utplsql.reporter.colorConsole` | `false` | Activa color ANSI (`a_color_console`) en reporters de consola en el export. |
| `utplsql.tags` | `""` | Expresión de etiquetas de utPLSQL para filtrar qué tests se ejecutan (p. ej. `fast & !integration`). Vacío ejecuta todos. |
| `utplsql.run.randomOrder` | `false` | Ejecuta los tests en orden aleatorio para revelar dependencias de orden entre ellos. |
| `utplsql.run.randomOrderSeed` | `0` | Semilla del orden aleatorio. `0` = elegida por la base de datos (no reproducible); > 0 reproduce el mismo orden. |
| `utplsql.codeLens.enabled` | `true` | Muestra los botones CodeLens Run/Run with Coverage sobre `%suite` y `%test`. |
| `utplsql.statusBar.enabled` | `true` | Muestra el indicador de estado de las pruebas en la barra de estado. |
| `utplsql.decorations.enabled` | `true` | Muestra las decoraciones de pass/fail en las líneas `%suite` y `%test` después de la ejecución. |
| `utplsql.oraclePoolMin` | `2` | Conexiones mínimas mantenidas en el pool del runner Oracle (node-oracledb). |
| `utplsql.oraclePoolMax` | `10` | Conexiones máximas en el pool del runner Oracle (node-oracledb). |
| `utplsql.oraclePoolIncrement` | `1` | Incremento al expandir el pool del runner Oracle (node-oracledb). |
| `utplsql.oraclePoolPingInterval` | `60` | Segundos entre comprobaciones de salud de las conexiones ociosas del pool (node-oracledb). `0` = ping en cada checkout. |
| `utplsql.oraclePoolCloseAfterRun` | `true` | Closes idle Oracle pool connections when the last run, coverage, export or discovery operation finishes. |
| `utplsql.trace` | `false` | Emits verbose per-event trace lines in the utPLSQL output channel. |
| `utplsql.perf.enabled` | `false` | Measures discovery, tree build, run, polling and XML parsing phases. |
| `utplsql.perf.reportFile` | `""` | Appends each perf measurement as one JSON line to this file. |
| `utplsql.oracleClientMode` | `thin` | Modo del driver: `thin` (JavaScript puro, sin cliente nativo) o `thick` (usa Oracle Instant Client). Use `thick` solo en bases que requieren NNE (Native Network Encryption); requiere `utplsql.oracleClientLibDir` y recargar la ventana. |
| `utplsql.oracleClientLibDir` | `""` | Directorio de Oracle Instant Client. Obligatorio cuando `utplsql.oracleClientMode` es `thick` (p. ej. `C:\oracle\instantclient_23_5`). Fallback: `ORACLE_CLIENT_LIB_DIR`. |
| El debug no se detiene en el breakpoint | Paquete sin info de depuración o faltan grants de depuración | Compila con `PLSQL_OPTIMIZE_LEVEL <= 1` (o `ALTER PACKAGE ... COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) y concede `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. Los breakpoints en `test_*.pkb` pueden no activarse (utPLSQL ejecuta los tests por SQL dinámico); ponlos en el código bajo prueba. |
| `utplsql.oracleClientConfigDir` | `""` | Directorio de configuración de Oracle (TNS_ADMIN) con `sqlnet.ora`/`tnsnames.ora`. Opcional; solo lo usa el driver thick. |
| `utplsql.connections.tnsAdminPath` | `""` | Directorio con `tnsnames.ora` para resolver **aliases TNS en el driver thin**. Orden: esta configuración → valor user/machine de `sqldeveloper.connections.tnsConfiguration.path` → `TNS_ADMIN`. |
| `utplsql.organization` | `file` | Organización del árbol: `file` (por ruta), `schema` (Schema > Package > Suite > Test) o `tag` (Tag > Suite > Test). En el modo `schema`, las suites también se descubren desde la base de datos (`ut_runner.get_suites_info`, con recurso a `ALL_OBJECTS`/`ALL_SOURCE`) cuando los archivos `.pks` no están en el workspace — URI virtual `utplsql-db:/` (ejecución y salto al fallo funcionan; sin CodeLens/decoraciones). · `utplsql-source:/` |
| `utplsql.organization.schemaPattern` | `db/{schema}/**` | Patrón glob para extraer el esquema de la ruta. Use `{schema}` como marcador de posición. En el modo `schema`, los directorios bajo la base del patrón (p. ej. `db/*`) definen los esquemas consultados en la base de datos. |
| `utplsql.discovery.source` | `auto` | Fuente del árbol en modo `schema`: `auto` usa la API de la base (`ut_runner.get_suites_info`) y recurre a `ALL_SOURCE`/archivos si no está disponible; `database` exige la API; `file` desactiva la descubierta por base. |
| `utplsql.refreshDebounceMs` | `300` | Debounce (ms) para agrupar eventos del watcher de archivos `.pks`/`.pkb` antes de actualizar el Test Explorer. |
| `utplsql.compilationDiagnostics.enabled` | `true` | Muestra los errores de compilación PL/SQL de la base de datos (`ALL_ERRORS`) como subrayados en el editor y en el Problems Panel (origen "utPLSQL Compilation"). |
| `utplsql.setupDiagnostics.enabled` | `true` | Muestra diagnósticos de configuración (conexión, grants, versión) y de **integridad de la instalación de utPLSQL** (objetos inválidos en el esquema UT3, con quick-fix "Recompilar UT3") con acciones de quick-fix. |
| `utplsql.showTagsInTree` | `false` | Añade las `%tags` de cada suite/test como sufijo `[tag1, tag2]` en la etiqueta del Test Explorer. |
| `utplsql.autoRun` | `off` | Ejecución automática al guardar (modo watch): `off` o `onSave` (reejecuta las suites del `.pks` guardado). |
| `utplsql.autoRunDelayMs` | `500` | Retardo (ms) por archivo en la ejecución automática; guardados rápidos del mismo archivo disparan una sola ejecución. |
| `utplsql.autoRunQueue` | `skip` | Qué hacer cuando la ejecución automática se dispara durante una ejecución: `skip` la ignora, `replace` la reprograma. |
| `utplsql.profiles` | `[]` | Perfiles de conexión Oracle guardados (nombre, connection y overrides de `sourcePath`/`coverageOwner`/etc.) para alternar entre entornos. **Las contraseñas se guardan en el llavero del SO (VS Code SecretStorage), no en la configuración** — el campo `connection` almacena solo `user@//host:port/service`. Los perfiles heredados con contraseña en línea se migran automáticamente en el primer uso. (Full field reference: [wiki](https://github.com/thepaneb/vscode-utplsql/wiki/Configuration)). |
| `utplsql.activeProfile` | `""` | ID del perfil activo (`utplsql.profiles`). Cuando está definido, sobrescribe `utplsql.connection`. |
| `utplsql.sqlCoverageEnabled` | `false` | Rastrea las vistas ejecutadas vía `V$SQL` (cobertura booleana). Requiere `GRANT SELECT ON V$SQL`. |
| `utplsql.debugger.enabled` | `true` | Habilita la depuración PL/SQL de tests (`DBMS_DEBUG`). Requiere `node-oracledb` + grants. Compila el paquete destino con información de depuración (`PLSQL_OPTIMIZE_LEVEL <= 1`) y concede `DEBUG CONNECT SESSION` + `EXECUTE ON SYS.DBMS_DEBUG`. |
| `utplsql.debugger.stopOnException` | `true` | Pausa en las excepciones PL/SQL durante la depuración. |
| `utplsql.debugger.timeoutSeconds` | `300` | Timeout (s) de la sesión de depuración. |
| `utplsql.debugger.compileOnDebug` | `false` | Compila el objeto con información de depuración (`ALTER … COMPILE DEBUG PLSQL_OPTIMIZE_LEVEL = 1`) antes de iniciar la sesión de depuración. |
| `utplsql.scriptRunner.stopOnError` | `true` | Stops script execution on the first failure (`false` = keeps logging the rest). |
| `utplsql.scriptRunner.autoCommit` | `true` | `autoCommit` on each script statement. |
| `utplsql.scriptRunner.filePattern` | `**/*.{sql,pks,pkb,fnc,prc,trg}` | Globs to list files when running a script folder. |
| `utplsql.scriptRunner.dbmsOutput` | `false` | Captures and displays `DBMS_OUTPUT` during script execution. |
| `utplsql.scriptRunner.timeoutSeconds` | `300` | Per-statement timeout (s) for scripts (`callTimeout`). |
| `utplsql.language` | `auto` | Idioma de los mensajes en tiempo de ejecución. `auto` sigue a VSCode (pt, zh-tw/zh-hk, zh, es, ja, de, fr, it, ko, ru, tr, pl, cs, hu, bg, el, id, ro, sr, th, uk, vi, en-gb; si no, en). Cubre los **26 locales**. |

Ejemplo (`.vscode/settings.json` del proyecto):

```jsonc
{
  "utplsql.sourcePath": "install",
  // utplsql.connection stays empty -> use the UTPLSQL_CONN environment variable
}
```

Y, antes de abrir VSCode (o en el perfil de PowerShell):

```powershell
$env:UTPLSQL_CONN = "DEV/password@//localhost:1521/XEPDB1"
```

### Para colaboradores

Cree un archivo `.env` en la raíz del proyecto (gitignorado) con las variables de
entorno que usan los tests de integración:

```bash
UTPLSQL_CONN=your_user/password@//host:1521/service
```

## Uso

1. Abra el proyecto PL/SQL (con el código y los packages de prueba).
2. Compile el código y los tests en la base de datos (extensión Oracle / SQLcl).
3. Abra la vista **Testing** → aparecen las suites.
4. Ejecute:
   - Mediante **CodeLens** — botones ▶ Run/Run with Coverage sobre cada `%suite` y `%test` en el editor.
   - Desde el **gutter** junto a cada test/suite, o
   - Mediante los **atajos de teclado** (`Ctrl+Shift+U R` = Run All, `Ctrl+Shift+U T` = Run File, etc.), o
   - El botón **Run Tests** de la vista Test Explorer, o
   - **Clic derecho** en una carpeta/archivo → *utPLSQL: Run tests…* (con o sin cobertura).
5. Después de la ejecución, vea:
   - **Decoraciones en línea** (✓/✗/⚠) en el editor junto a las anotaciones de test.
   - **Barra de estado** con el recuento de pass/fail y la duración total.
   - **Test Explorer** con resultados detallados.
6. Para la cobertura, use el perfil **Run with Coverage** (o el elemento de menú "con cobertura").
7. Para repetir ejecuciones rápidamente:
   - `Ctrl+Shift+U L` — **Rerun Last** (repite la última ejecución, con o sin cobertura).
   - `Ctrl+Shift+U U` — **Run at Cursor** (ejecuta el `%test`/`%suite` bajo el cursor).
   - `Ctrl+Shift+U X` — **Run Failed Only** (ejecuta solo los tests que fallaron).
8. Para diagnóstico, use `utPLSQL: Show information` en la paleta — muestra las versiones API/DB con opción de copiar.
9. **utPLSQL: Select additional reporter...** — QuickPick con los reporters disponibles en la base de datos.
10. **utPLSQL: Cancel run** — detiene la ejecución en curso (`Escape` durante la ejecución).
11. **utPLSQL: Refresh tests** — fuerza el rediscovery de los `.pks`.

> 💡 **Al escribir tests:** el parser está dirigido por tokens — basta con tener `%suite`
> y la declaración `create package` en el archivo, y cada `%test` seguido de su
> `PROCEDURE`. No hay requisito de líneas en blanco.

### Anotaciones admitidas (v0.10.0+)

Además de `%suite` y `%test`, el discovery entiende:

| Anotación | Efecto en el Test Explorer |
|---|---|
| `-- %disabled` | La suite o el test **no aparece** en el árbol (omitido en el discovery) |
| `-- %throws(-20001)` | Marca que el test espera la excepción 20001 (metadato `expectedError`) |
| `-- %tags(fast, critical)` | Etiquetas del test; filtra la ejecución con la setting `utplsql.tags` (p. ej. `fast & !integration`) |
| `-- %displayname(Name)` | Nombre personalizado mostrado en lugar de la descripción del `%test` |
| `-- %beforeall` / `%beforeeach` / `%aftereach` / `%afterall` | Marca la suite con hooks de ciclo de vida (metadato) |

Las anotaciones no distinguen entre mayúsculas y minúsculas. En el header de la suite (entre `%suite` y el
primer `%test`) se aplican a la suite; después de `%test`, se aplican al test.

## Comandos

Todos los comandos de la extensión (paleta `Ctrl+Shift+P`, prefijo `utPLSQL:`):

| Comando | Descripción | Atajo de UI |
|---|---|---|
| `utPLSQL: Run all tests` | Ejecuta todas las suites del workspace | Botón ▶ de la vista Testing |
| `utPLSQL: Run tests in this file` | Ejecuta las suites del `.pks`/`.pkb` activo | Clic derecho → archivo |
| `utPLSQL: Run tests in this file with coverage` | Igual, con perfil de cobertura | Clic derecho → archivo |
| `utPLSQL: Run tests in this folder` | Ejecuta las suites de la carpeta seleccionada | Clic derecho → carpeta |
| `utPLSQL: Run tests in this folder with coverage` | Igual, con perfil de cobertura | Clic derecho → carpeta |
| `utPLSQL: Refresh tests` | Fuerza el rediscovery de los `.pks` | — |
| `utPLSQL: Cancel run` | Detiene la ejecución en curso | — |
| `utPLSQL: Show utPLSQL info` | Versiones API/DB con opción de copiar | — |
| `utPLSQL: Select additional reporter...` | QuickPick con los reporters de la base de datos | — |
| `utPLSQL: Clear session connection` | Elimina la conexión del caché de sesión | — |
| `utPLSQL: Rerun Last` | Repite la última ejecución | `Ctrl+Shift+U L` |
| `utPLSQL: Run Test at Cursor` | Ejecuta el test bajo el cursor | `Ctrl+Shift+U U` |
| `utPLSQL: Run Failed Tests` | Vuelve a ejecutar solo los tests fallidos | `Ctrl+Shift+U X` |
| `utPLSQL: Validate setup` | Ejecuta la validación completa de la configuración (conexión, instalación de UT3) y muestra los resultados | — |
| `utPLSQL: Configure connection` | Abre la configuración en `utplsql.connection` | — |
| `utPLSQL: Copy coverage grants to clipboard` | Copia los grants SQL al portapapeles | — |
| `utPLSQL: Show Test Explorer` | Enfoca la vista Testing | — |
| `utPLSQL: Switch connection profile...` | Cambia el perfil de conexión activo (QuickPick) | Clic en la barra de estado (con perfil activo) |
| `utPLSQL: New connection profile...` | Asistente para crear y activar un perfil | — |
| `utPLSQL: Manage connection profiles` | Abre la configuración en `utplsql.profiles` | — |
| `utPLSQL: Import connections from SQL Developer` | Importa conexiones desde SQL Developer (connections.xml) | — |
| `utPLSQL: Debug test (PL/SQL)` | Inicia una sesión de depuración del test bajo el archivo activo | — |
| `utPLSQL: Reconstruir caché de anotaciones` | Reconstruye la caché de anotaciones de utPLSQL en la base de datos y actualiza el árbol | — |
| `utPLSQL: Depurar test en el cursor` | Inicia una sesión de depuración del `%test`/`%suite` bajo el cursor | — |
| `utPLSQL: Depurar tests fallidos` | Inicia una sesión de depuración de los tests que fallaron en la última ejecución (QuickPick si hay varios) | — |
| `utPLSQL: Depurar última ejecución` | Inicia una sesión de depuración de la última ejecución | — |
| `utPLSQL: Compilar para depuración` | Compila el objeto del archivo/carpeta seleccionado con información de depuración | — |
| `utPLSQL: Run script` | Runs the script open in the editor against a connection profile | Right-click → script file |
| `utPLSQL: Run script file` | Runs an Explorer script file (decoded with the profile charset) | Right-click → file |
| `utPLSQL: Run script folder` | Runs the folder scripts in alphabetical order | Right-click → folder |
| `utPLSQL: Establecer contraseña de la wallet` | Establece/borra la contraseña de la wallet del perfil activo (SecretStorage) | — |
| `utPLSQL: Ejecutar con reporter (exportar)` | Ejecuta la selección con un reporter elegido y guarda la salida en Output/archivo (no cambia los resultados) | Test Explorer → menu do item |
| `utPLSQL: Generar suite de pruebas…` | genera `ut_<paquete>.pks` con un `%test` por rutina desde un `.pks`/`.pkb` o un objeto de la base de datos, con las opciones `utplsql.generate.*` | — |
| `utPLSQL: Ejecutar tests relacionados` | en un `.pks`/`.pkb`/`.sql` de producción, ejecuta las suites por la convención `ut_<objeto>` | — |
| `utPLSQL: Alternar cobertura` | Alterna el modo de cobertura de la sesión (clic en la barra de estado). | — |
| `utPLSQL: Ejecutar tests por tag...` | Ejecuta las suites/tests que coinciden con los tags seleccionados (`!tag` excluye). | — |

> **Recompilar UT3** (`utplsql.recompileUt3`) **no** es un comando de paleta — es
> un quick-fix interno del diagnóstico "utPLSQL Setup" (objetos inválidos en el
> esquema de utPLSQL).

## Keybindings

Todos los atajos usan el prefijo `Ctrl+Shift+U` (`Cmd+Shift+U` en Mac):

| Atajo | Comando |
|---|---|
| `Ctrl+Shift+U R` | Ejecutar todos los tests |
| `Ctrl+Shift+U T` | Ejecutar tests del archivo |
| `Ctrl+Shift+U Shift+T` | Ejecutar tests del archivo con cobertura |
| `Ctrl+Shift+U F` | Actualizar tests (refresh) |
| `Ctrl+Shift+U I` | Mostrar información de utPLSQL |
| `Ctrl+Shift+U C` | Limpiar conexión de la sesión |
| `Ctrl+Shift+U L` | Rerun last (último) |
| `Ctrl+Shift+U U` | Run at cursor (test bajo el cursor) |
| `Ctrl+Shift+U X` | Run failed only (solo fallos) |
| `Ctrl+Shift+U Shift+C` | Toggle Coverage |
| `Ctrl+Shift+U Shift+R` | Ejecutar tests relacionados |
| `Ctrl+Shift+U D` | Depurar test en el cursor |
| `Ctrl+Shift+U Shift+D` | Depurar tests fallidos |
| `Escape` | Cancelar ejecución |

## Cobertura

- Las líneas **ejecutadas** se vuelven verdes en el gutter; las **no ejecutadas**, rojas.
- La pestaña **Test Coverage** muestra el **porcentaje por archivo/carpeta**.



La cobertura se reporta mediante `ut_coverage_cobertura_reporter` y se mapea a los archivos
fuente automáticamente usando el setting `utplsql.sourcePath` y el esquema
`utplsql.coverageOwner`. La extensión resuelve objetos `package`, `package body`, `function`,
`procedure`, `type body`, `trigger` y `view`, probando `.sql`, `.pks`, `.pkb`, `.prc`, `.fnc`,
`.trg`, `.tpb`, `.bdy` y `.typ` bajo las carpetas de código fuente.

## Reporters

La extensión siempre incluye **dos** reporters predeterminados:
`ut_documentation_reporter` (stdout) y
`ut_junit_reporter` (resultados → Test Explorer). El
`ut_coverage_cobertura_reporter` se añade **solo al ejecutar con cobertura**.

**Validación dinámica** — antes de ejecutar con cobertura, la extensión consulta
la base de datos vía `TABLE(ut_runner.get_reporters_list())` para verificar que `UT_COVERAGE_COBERTURA_REPORTER`
existe. Si no existe (p. ej. utPLSQL
desactualizado), la cobertura se omite con una advertencia en la salida. La ejecución
de los tests nunca se bloquea.

**Reporters adicionales fijos** — setting `utplsql.additionalReporters`:
```jsonc
"utplsql.additionalReporters": ["UT_COVERAGE_HTML_REPORTER"]
```
Los reporters predeterminados se deduplican automáticamente, incluso si se
listan aquí.

**Reporter volátil por sesión** — el comando **Seleccionar reporter adicional...** abre un QuickPick con la lista dinámica de la base; el reporter elegido se guarda en la sesión y se **aplica en la próxima ejecución**.

## Requisitos en la base de datos

**Cobertura** (siempre) — habilita el profiler:
```sql
GRANT EXECUTE ON SYS.DBMS_PROFILER TO <schema_that_runs_the_tests>;
-- 11g: only DBMS_PROFILER (DBMS_PLSQL_CODE_COVERAGE is 12.2+)
GRANT EXECUTE ON SYS.DBMS_PLSQL_CODE_COVERAGE TO <schema_that_runs_the_tests>;
```
Sin esto, los tests se ejecutan pero la cobertura sale **vacía**.

**Descubrimiento de tests en OTROS esquemas** (instalación **compartida** de utPLSQL, p. ej. owner `UT3`):
para que el framework vea y analice los tests de los esquemas de aplicación, el owner de utPLSQL necesita
**leer el diccionario** de esos esquemas:
```sql
GRANT SELECT ON SYS.DBA_SOURCE     TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_OBJECTS    TO <ut3_owner>;
GRANT SELECT ON SYS.DBA_PROCEDURES TO <ut3_owner>;
```
- **`SELECT ANY DICTIONARY` por sí solo NO basta** — se necesitan los grants **directos** sobre esas vistas
  (debido a `dbms_assert.sql_object_name` en contexto definer).
- También debe estar instalado el **trigger DDL** de utPLSQL (mantiene el caché de anotaciones al día).
- Verificación (como el owner): `SELECT ut_metadata.get_source_view_name FROM dual;` debe devolver `dba_source`.

> En instalaciones **por esquema** (utPLSQL en el mismo esquema que los tests), estos grants entre esquemas **no**
> son necesarios — el framework lee su propio source.

## Limitaciones conocidas

- El mapeo resultado→test se hace por nombre de package + nombre/descripción del test;
  descripciones idénticas en packages distintos pueden crear ambigüedad (el índice se
  limita por package para minimizarla).
- El discovery lee los `.pks` (specs); mantenga las anotaciones `%suite`/`%test` en el spec.

## Solución de problemas

| Síntoma | Causa probable | Solución |
|---|---|---|
| Las suites no aparecen | Problema de conexión | Ejecute `utPLSQL: Validate setup` para el diagnóstico |
| Cobertura vacía | Falta `GRANT EXECUTE ON DBMS_PROFILER` | Ejecute los grants de [Requisitos](#requisitos-en-la-base-de-datos) o use `utPLSQL: Copy coverage grants to clipboard` |
| Cobertura vacía | Oracle 12.2+ exige grants adicionales | `GRANT EXECUTE ON DBMS_PROFILER` + `GRANT EXECUTE ON DBMS_PLSQL_CODE_COVERAGE` |
| Error de compilación sin indicación | Código con error de sintaxis PL/SQL | Mantenga `utplsql.compilationDiagnostics.enabled` activado (predeterminado); los errores de `ALL_ERRORS` aparecen en el Problems Panel tras una ejecución |
| Error de conexión | Cadena mal formada o DB inaccesible | Use `utPLSQL: Validate setup` |
| Timeout al ejecutar | Los tests tardan más que `timeoutMinutes` | Aumente `utplsql.timeoutMinutes` |
| `%suite` no reconocido | Falta `%suite`/`create package` en el archivo, o `%test` sin `PROCEDURE` | Revise el spec; ejecute `utPLSQL: Refresh tests` |
| CodeLens no aparece | `editor.codeLens` deshabilitado o conflicto | Habilite `"editor.codeLens": true`; verifique `utplsql.codeLens.enabled` |
| Los atajos no funcionan | Conflicto con otra extensión o atajo de VSCode | Vaya a File → Preferences → Keyboard Shortcuts y busque `utplsql` para redefinir |
| Necesita diagnósticos | No está claro qué hace la extensión internamente | Defina `UTPLSQL_DEBUG=1` antes de iniciar VSCode para obtener logs de diagnóstico opcionales (contexto de fallos de conexión/discovery/cobertura) en la consola del Extension Host |

## Aviso legal

Este es un proyecto comunitario independiente. No está afiliado, respaldado ni patrocinado por el equipo del framework utPLSQL ni por Oracle Corporation. utPLSQL y Oracle son marcas registradas de sus respectivos propietarios.

## Apoya el proyecto

Si esta extensión te ayuda, puedes apoyar su mantenimiento con un café — totalmente opcional. ☕

[☕ Invítame a un café](https://buymeacoffee.com/gilclebera)

## Licencia

MIT © Gil Cleber Barboza

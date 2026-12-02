# Support Policy

## Supported versions

The **utPLSQL Test Runner** is distributed through the VS Code Marketplace. Only
the **latest published version** receives fixes and security patches. Previous
versions are not supported; upgrade to the latest release before reporting a
problem.

| Version              | Supported          |
| -------------------- | ------------------ |
| Latest (Marketplace) | :white_check_mark: |
| Previous versions    | :x:                |

## Support window

- **Bug fixes and security patches:** latest Marketplace release only.
- **Compatibility:** the Node and VS Code floors declared in `package.json`
  (`engines`) are the supported minimums. Older hosts may work but are not
  tested.
- **Oracle:** thin mode on Oracle 12.1+ (node-oracledb); thick mode and the
  database matrix are documented in the README/wiki. Oracle versions outside the
  matrix are best-effort.

## Deprecation window

When a setting, command or behavior needs to be removed:

1. the replacement is documented in `CHANGELOG.md` and in the README/wiki;
2. the old path keeps working for at least **one minor release** with a
   deprecation notice in the output (when applicable);
3. the removal lands in a **major** or **minor** release, never silently in a
   patch.

Security fixes may bypass the window when keeping compatibility would leave
users exposed; the rationale is recorded in the release notes under `Security`.

## How deprecations are announced

- `CHANGELOG.md` entry with the `Deprecated`/`Removed` heading.
- A note in the affected setting/command description (`package.json`) and in the
  wiki/README when the behavior is user-visible.
- A diagnostic or output warning when the old path is used and a replacement
  exists.

## Versioning

The project follows [Semantic Versioning](https://semver.org/):

- **patch** — fixes, documentation and internal changes without behavior change;
- **minor** — new features, new settings/commands and backward-compatible
  deprecations;
- **major** — breaking changes to settings, commands or public behavior.

## Questions

- Usage and troubleshooting: open a **Discussion** or an issue with the bug
  template.
- Security: **do not open a public issue**; follow [`SECURITY.md`](SECURITY.md).
- Contribution rules: [`CONTRIBUTING.md`](CONTRIBUTING.md).

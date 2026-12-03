# Security Policy

## Supported versions

As a VS Code extension, only the **latest version published on the Marketplace** receives security fixes. We recommend always keeping the extension up to date.

| Version              | Supported          |
| -------------------- | ------------------ |
| Latest (Marketplace) | :white_check_mark: |
| Previous versions    | :x:                |

See [`SUPPORT.md`](SUPPORT.md) for the support/deprecation policy and
<https://thepaneb.github.io/vscode-utplsql/security.txt> for the machine-readable
security contact (RFC 9116).

## Scope

This policy covers vulnerabilities in the **utPLSQL Test Runner** extension itself (TypeScript code, the `package.json` manifest, bundled scripts). It does not cover:

- Vulnerabilities in **utPLSQL-cli** or the **utPLSQL (UT3)** framework — report them directly to the [official utPLSQL repository](https://github.com/utPLSQL/utPLSQL-cli).
- Vulnerabilities in **VS Code** itself — report them to Microsoft.
- Insecure configurations of the user's own Oracle database (credentials, network permissions, etc.), which are outside the extension's control.

## Areas of specific concern for this project

The extension connects directly to Oracle via `node-oracledb` (no external CLI) and reads user settings to build the connection and the run. Particularly sensitive areas include:

- Storage and use of **Oracle connection credentials** (user/password) and the wallet password.
- Visibility of **secrets in error messages, logs and run output**.
- Reading workspace settings (`.vscode/settings.json`) that may come from untrusted repositories.
- Generating coverage reports and **writing files** only inside the workspace roots.

If you identify a problem in any of these areas, it is considered a security vulnerability, even if it looks like an ordinary "bug".

## AI-assisted development and Jev review

The extension **does not call an AI service at runtime** and does not send
telemetry. AI tools are used only during development and review, including the
advisory Jev review of pull requests.

- The Jev workflow sends a **filtered diff** to the OpenCode Console endpoint. It
  skips forks (no access to the repository secret), redacts common token
  formats, and excludes `.env` files, lockfiles, binaries and generated
  directories before sending anything.
- The report is **advisory and probabilistic**. It is not a human approval and
  does not replace tests, lint, CodeQL or review; treat every finding as a
  hypothesis to verify.
- AI-assisted contributions must disclose the tool and scope in the pull
  request and keep a human responsible for the change. The full policy and the
  `Assisted-by` trailer convention are in
  [CONTRIBUTING.md](CONTRIBUTING.md#ai-assisted-contributions); the runtime and
  development disclosure is in [AI_USAGE.md](AI_USAGE.md).
- Never include Oracle credentials, `.env` content, tokens or private data in a
  prompt, issue, diff or review request. The Jev redaction is best-effort, not a
  guarantee.

If you find a way to make the Jev review expose a secret or accept untrusted
instructions from a diff, report it through the private channel below.

## Security standards (OWASP ASVS 4.0.3)

The threat model is a VS Code extension that handles Oracle credentials, reads
untrusted workspace settings and writes coverage artifacts. The relevant ASVS
chapters map to:

| ASVS | Control in this project |
| --- | --- |
| V1 — Architecture / threat model | Scope above; `SEC-*`/`BR-*` rules; ADR-010 (SecretStorage) |
| V5 — Validation / encoding | binds only (no SQL concatenation); reporter allowlist; schema identifier validation; path containment |
| V6 — Cryptography | no custom crypto; Oracle passwords in `SecretStorage`; TLS via `node-oracledb` |
| V7 — Error handling / logging | `redactConnection` + `redactLogContext`; no payload values in errors/logs |
| V10 — Malicious code | no `eval`/`new Function`; no shell `exec`; Semgrep custom rules |
| V12 — Files / resources | coverage HTML and view discovery confined to workspace roots; symlinks not followed |
| V14 — Configuration | `machine`-scoped connection settings; extension disabled in untrusted workspaces |

## Implemented protections

- **`machine`-scoped connection settings** (`utplsql.connection`, `utplsql.profiles`, `utplsql.activeProfile`, `utplsql.oracleClientLibDir`, `utplsql.oracleClientConfigDir`): a third-party `.vscode/settings.json` **cannot** override them.
- **Extension disabled in untrusted workspaces** (`capabilities.untrustedWorkspaces.supported: false`): it only connects after the folder is trusted.
- **Passwords in `SecretStorage`** (the OS keychain), never in `settings.json`, and **bound to the connection**: if the profile's `connection` changes, the stored password is discarded instead of being sent to the new host.
- **Credential masking** in all output (picker, logs, error messages): the password never appears. Every connection-cycle call site redacts the exact known connection (`redactConnection`), and the dev scripts never print the raw connection (`BR-CONN-020`).
- **No user value concatenated into PL/SQL** — everything goes as a bind; reporter names are validated against an allowlist.
- **Schema identifier validation**: the `UT3.` prefix discovered from `ALL_SYNONYMS.TABLE_OWNER` is validated as an Oracle identifier before any concatenation; an atypical owner is treated as “no prefix” with a sanitized warning (`SEC-014` / `BR-EXEC-017`).
- **Workspace path containment**: view/schema discovery and the coverage HTML target are resolved and checked against the workspace/folder root; symlinks pointing outside are not followed (`SEC-015` / `BR-COB-009`).
- **Debug launch configs carry only the schema**: the public `activeDebugSession.configuration` no longer contains the Oracle connection/password; the adapter resolves the connection internally.
- **`utplsql.perf.reportFile` is `machine`-scoped and `.jsonl`-only**; relative paths must stay inside the workspace.
- **No shell injection/eval in dev scripts**: `create-pr.cjs` validates `--base`/`--head` and uses `execFileSync`; `create-release.cjs` escapes the version in the CHANGELOG regex; `db-matrix/run.sh` runs the test command in an explicit subshell without `eval`.
- **CI supply chain**: all actions are pinned by commit SHA; workflows declare least-privilege `permissions:`; Dependabot updates `npm`/`github-actions` weekly; CI gates production dependencies with `npm audit --omit=dev --audit-level=high`; published `.vsix` artifacts are attested with GitHub Artifact Attestations (PRD-146) (`gh attestation verify <file>.vsix --repo thepaneb/vscode-utplsql`); the wiki token is never in the clone URL (`BR-PLAT-002`).
- **CI security gates**: Gitleaks (secret scanning, SARIF), Semgrep (SAST registry packs + project rules, SARIF), dependency-review (blocks high/critical and GPL/AGPL deps on PRs), a weekly fuzz job for `splitScript`, and a CycloneDX SBOM attested and attached to every release.
- **Log redaction**: `redactLogContext` masks `connection` as `user@host` and redacts password/token/secret/wallet/credential/authorization keys before the `LogOutputChannel`; the console never receives the context (CodeQL `js/clear-text-logging`, issue #342).
- **Verifiable governance**: the OSSF Scorecard is published weekly (`publish_results: true`); `main` is protected by a PR (0 approvals), required checks (`build (24)` + `build (26)` + `CodeQL`), signed commits, and no force-push/deletion (`BR-PLAT-003`/`BR-PLAT-004`). Linear history is not adopted because the project uses merge commits; `enforce_admins` is on.

## Code review and maintainers

The project currently has a **single maintainer** and no second collaborator
able to approve changesets. The OpenSSF Scorecard `Code-Review` check is
therefore 0 by design, not by missing configuration. Every change still lands
via a pull request with signed commits, required CI/CodeQL checks,
Semgrep/Gitleaks, the PR checklist and the advisory Jev review. A second
maintainer/reviewer is welcome — when one joins, require 1 approval and the check
will reflect it.

## How to report a vulnerability

**Do not open a public issue** for security vulnerabilities.

Instead, report privately:

- Preferably, use this repository's **[Security] Report a vulnerability** tab on
  GitHub Security Advisories:
  <https://github.com/thepaneb/vscode-utplsql/security/advisories/new>
  (private by default; visible only to maintainers until fixed); or
- Send an email to the maintainer with the details (see the [@thepaneb](https://github.com/thepaneb) profile for contact).

When reporting, include whenever possible:

- Description of the vulnerability and potential impact
- Steps to reproduce (configuration used, operating system, extension and VS Code versions)
- Proof of concept, if applicable
- If you know one, a suggested fix or mitigation

## What to expect

- **Acknowledgement of receipt**: within 5 business days.
- **Initial assessment**: we will let you know whether the report was accepted as a vulnerability within 10 business days.
- **Fix**: for confirmed vulnerabilities, the goal is to ship a fix to the Marketplace as soon as possible, depending on severity and complexity.
- **Disclosure**: we ask that you do not disclose the issue publicly until a fix is available. After the release, we may publish a security advisory (GitHub Security Advisory) crediting the researcher, if desired.

## OpenSSF Best Practices

The project earned the OpenSSF Best Practices **passing** badge (self-certified,
project 17423): <https://www.bestpractices.dev/projects/17423>. The criteria are
answered from the evidence in this policy, `SUPPORT.md`, `CONTRIBUTING.md`, the
CI workflows and the published Scorecard results.

## Best practices for users

While using the extension, we recommend:

- Not opening workspaces of unknown origin with `utplsql.*` settings already defined without reviewing `.vscode/settings.json` first.
- Avoiding storing Oracle passwords in plain text in versioned configuration files; prefer environment variables or secret vaults when possible.
- Keeping the **Oracle driver (node-oracledb)** up to date, since vulnerabilities in that dependency also affect the overall attack surface.

Thank you for helping keep utPLSQL Test Runner safe for everyone! 🔒

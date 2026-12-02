// ruleid: vscode-utplsql-no-eval
eval('1 + 1');

// ok: vscode-utplsql-no-eval
const sum = 1 + 1;

// ruleid: vscode-utplsql-no-shell-exec-import
import { exec } from 'node:child_process';

// ok: vscode-utplsql-no-shell-exec-import
import { execFileSync } from 'node:child_process';

// ruleid: vscode-utplsql-no-insecure-tls
configure({ rejectUnauthorized: false });

// ok: vscode-utplsql-no-insecure-tls
configure({ rejectUnauthorized: true });

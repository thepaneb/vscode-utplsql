import './setup.js';
import assert from 'node:assert';
import { test } from 'node:test';

const { packageVersion, readJson, readPackage } = require('../../../scripts/lib/pkg.cjs') as {
  packageVersion: () => string;
  readJson: (relPath: string) => Record<string, unknown>;
  readPackage: () => { name?: string; version?: string };
};
const { currentBranch, git, gitDate, gitLastCommitDate, gitRemote } =
  require('../../../scripts/lib/git.cjs') as {
    currentBranch: () => string | null;
    git: (args: string[]) => string;
    gitDate: (relPath: string) => string | null;
    gitLastCommitDate: (repo: string, relPath: string) => string | null;
    gitRemote: () => string;
  };

test('scripts/lib/pkg: lê package.json, versão e JSON genérico', () => {
  const pkg = readPackage();
  assert.strictEqual(pkg.name, 'vscode-utplsql');
  assert.strictEqual(packageVersion(), pkg.version);
  assert.ok(readJson('package.nls.json'));
});

test('scripts/lib/git: executa git, remote, branch e datas', () => {
  assert.match(git(['--version']), /^git version /);
  assert.match(gitRemote(), /github\.com[:/]/);
  assert.ok(currentBranch() === null || typeof currentBranch() === 'string');
  const last = gitLastCommitDate(process.cwd(), 'package.json');
  assert.ok(last === null || /^\d{4}-\d{2}-\d{2}$/.test(last));
  const date = gitDate('package.json');
  assert.ok(date === null || /^\d{4}-\d{2}-\d{2}$/.test(date));
});

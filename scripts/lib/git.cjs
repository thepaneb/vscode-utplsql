'use strict';
// Helpers de git para os CLIs de build/check (PRD-149 RF7).
// PURO: executa o binário `git` do PATH, sem depender do vscode.

const { execFileSync } = require('node:child_process');
const path = require('node:path');

const REPO = path.resolve(__dirname, '..', '..');

function todayIso(now = new Date()) {
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
}

/** Executa `git -C <repo> ...` e devolve stdout como string. */
function git(args, repo = REPO, options = {}) {
  return execFileSync('git', ['-C', repo, ...args], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
    ...options,
  });
}

function gitStatusDirty(repo, relPath) {
  return git(['status', '--porcelain', '--', relPath], repo).trim().length > 0;
}

function gitLastCommitDate(repo, relPath) {
  return git(['log', '-1', '--format=%cs', '--', relPath], repo).trim() || null;
}

/**
 * Data (YYYY-MM-DD) do último commit do arquivo; se o arquivo estiver sujo,
 * usa a data local de hoje (o MOC não consegue registrar a data do commit que
 * o contém).
 */
function gitDate(relPath, repo = REPO) {
  try {
    if (gitStatusDirty(repo, relPath)) return todayIso();
    return gitLastCommitDate(repo, relPath);
  } catch {
    return null;
  }
}

/** URL do remote `origin` (ou string vazia se ausente). */
function gitRemote(repo = REPO) {
  try {
    return git(['remote', 'get-url', 'origin'], repo).trim();
  } catch {
    return '';
  }
}

function currentBranch(repo = REPO) {
  try {
    return git(['branch', '--show-current'], repo).trim() || null;
  } catch {
    return null;
  }
}

module.exports = {
  REPO,
  currentBranch,
  git,
  gitDate,
  gitLastCommitDate,
  gitRemote,
  gitStatusDirty,
  todayIso,
};

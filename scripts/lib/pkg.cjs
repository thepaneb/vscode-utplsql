'use strict';
// Helpers de leitura de manifestos do repo (PRD-149 RF7).
// PURO: não depende do vscode; usado pelos CLIs de build/check.

const fs = require('node:fs');
const path = require('node:path');

const REPO = path.resolve(__dirname, '..', '..');

/** Lê e faz parse de um JSON relativo à raiz do repo. */
function readJson(relPath, repo = REPO) {
  return JSON.parse(fs.readFileSync(path.join(repo, relPath), 'utf8'));
}

/** `package.json` do repo (ou de um checkout alternativo). */
function readPackage(repo = REPO) {
  return readJson('package.json', repo);
}

/** Versão do `package.json` como string (vazia se ausente). */
function packageVersion(repo = REPO) {
  const version = readPackage(repo).version;
  return typeof version === 'string' ? version : '';
}

/** `package.nls.json` (catalogo de mensagens do manifesto). */
function readPackageNls(repo = REPO) {
  return readJson('package.nls.json', repo);
}

module.exports = { REPO, packageVersion, readJson, readPackage, readPackageNls };

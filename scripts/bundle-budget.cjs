#!/usr/bin/env node
// Budget do bundle (RF8 da PRD-149). Mede dist/extension.mjs e falha acima do
// teto; o CI roda depois de `npm run bundle`. UTPLSQL_BUNDLE_BUDGET_BYTES
// permite ajustar o teto sem editar o script.
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DEFAULT_BUDGET_BYTES = 1_000_000;

/** Mede `file` e compara com `budget` (bytes). */
function checkBundle(file, budget = DEFAULT_BUDGET_BYTES) {
  const size = fs.statSync(file).size;
  return { size, budget, ok: size <= budget };
}

function main(argv = process.argv.slice(2)) {
  const file = path.resolve(argv[0] ?? path.join(__dirname, '..', 'dist', 'extension.mjs'));
  const budget = Number(process.env.UTPLSQL_BUNDLE_BUDGET_BYTES ?? DEFAULT_BUDGET_BYTES);
  try {
    const result = checkBundle(file, budget);
    const kb = (result.size / 1024).toFixed(1);
    const budgetKb = (result.budget / 1024).toFixed(1);
    console.log(
      `bundle: ${result.size} bytes (${kb} KiB) — budget ${result.budget} (${budgetKb} KiB)`,
    );
    if (!result.ok) {
      console.error(`bundle acima do budget: ${result.size} > ${result.budget} bytes`);
      return 1;
    }
    return 0;
  } catch (error) {
    console.error(`bundle: não foi possível medir ${file}: ${error.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exit(main());
}

module.exports = { checkBundle, main, DEFAULT_BUDGET_BYTES };

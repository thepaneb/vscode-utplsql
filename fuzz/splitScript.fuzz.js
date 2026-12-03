#!/usr/bin/env node
// Property fuzzing of splitScript (PRD-117).
// Lives outside src/test/ so the OpenSSF Scorecard Fuzzing check detects
// fast-check (Scorecard skips files under src/test/).
const assert = require('node:assert');
const fc = require('fast-check');
const { splitScript } = require('../out/scriptRunner');

const runs = Number(process.env.FUZZ_RUNS || 500);

fc.assert(
  fc.property(fc.string({ maxLength: 2000 }), (text) => {
    const statements = splitScript(text);
    assert.ok(Array.isArray(statements));
    statements.forEach((statement, index) => {
      assert.strictEqual(statement.index, index);
      assert.ok(statement.line >= 1);
      assert.strictEqual(statement.text, statement.text.trim());
      assert.ok(statement.text.length > 0);
      assert.ok(!/^[;\s/]+$/.test(statement.text));
      assert.strictEqual(typeof statement.plsql, 'boolean');
    });
  }),
  { numRuns: runs },
);

assert.deepStrictEqual(splitScript(''), []);
const sample = 'select 1 from dual;\n/\nbegin null; end;\n/';
assert.deepStrictEqual(splitScript(sample), splitScript(sample));

console.log(`fuzz splitScript: ok (${runs} runs)`);

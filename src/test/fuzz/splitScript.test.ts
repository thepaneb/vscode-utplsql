import '../unit/setup.js';
import assert from 'node:assert';
import { test } from 'node:test';
import fc from 'fast-check';
import { splitScript } from '../../scriptRunner';

// Fuzzing de propriedades do divisor de scripts SQL/PLSQL (PRD-117).
// Roda no workflow `fuzz.yml`, fora do conjunto unitário padrão.
test('splitScript: invariantes para entradas arbitrárias (fuzz)', () => {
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
    { numRuns: 500 },
  );
});

test('splitScript: vazio e determinístico', () => {
  assert.deepStrictEqual(splitScript(''), []);
  const sample = 'select 1 from dual;\n/\nbegin null; end;\n/';
  assert.deepStrictEqual(splitScript(sample), splitScript(sample));
});

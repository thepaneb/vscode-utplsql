import * as assert from 'node:assert';
import { test } from 'node:test';
import { nextPollInterval, pollOutputStream } from '../../oraclePoll';

test('pollOutputStream: entrega as linhas e para quando done', async () => {
  const done = Promise.withResolvers<boolean>();
  const seen: string[] = [];
  const lastBinds: unknown[] = [];
  const queries: string[] = [];
  let calls = 0;
  const conn = {
    execute: async (sql: string, binds?: Record<string, unknown>) => {
      calls++;
      queries.push(sql);
      lastBinds.push(binds?.last);
      if (calls === 1) {
        return {
          rows: [
            { OUTPUT_ID: 'a', MESSAGE_ID: 1, TEXT: 'one' },
            { OUTPUT_ID: 'a', MESSAGE_ID: 2, TEXT: null },
          ],
        };
      }
      if (calls === 2) {
        done.resolve(true);
        return { rows: [{ OUTPUT_ID: 'b', MESSAGE_ID: 3, TEXT: 'two' }] };
      }
      return { rows: [] };
    },
  };

  await pollOutputStream({
    conn,
    utSchema: 'UT3.',
    done: done.promise,
    intervalMs: 1,
    onText: (text, outputId) => seen.push(`${String(outputId)}:${text}`),
  });

  assert.deepStrictEqual(seen, ['a:one', 'b:two']);
  assert.deepStrictEqual(lastBinds.slice(0, 3), [0, 2, 3]);
  // utPLSQL 3.2.4 removeu `is_finished` do buffer; a query usa só a interseção.
  assert.match(queries[0]!, /SELECT output_id, message_id, text FROM/);
  assert.ok(!/is_finished/i.test(queries[0]!), 'a coluna is_finished não existe mais no 3.2.4');
});

test('nextPollInterval: dobra no silêncio até 500 e reseta com texto', () => {
  assert.strictEqual(nextPollInterval(50, false), 100);
  assert.strictEqual(nextPollInterval(100, false), 200);
  assert.strictEqual(nextPollInterval(400, false), 500);
  assert.strictEqual(nextPollInterval(500, false), 500);
  assert.strictEqual(nextPollInterval(500, true), 50);
  assert.strictEqual(nextPollInterval(10, false, 10, 40), 20);
  assert.strictEqual(nextPollInterval(40, false, 10, 40), 40);
  assert.strictEqual(nextPollInterval(40, true, 10, 40), 10);
});

test('pollOutputStream: primeira consulta é imediata (não espera o intervalo)', async () => {
  const done = Promise.withResolvers<boolean>();
  let calls = 0;
  const poll = pollOutputStream({
    conn: {
      execute: async () => {
        calls++;
        return { rows: [] };
      },
    },
    utSchema: '',
    done: done.promise,
    intervalMs: 1000,
    onText: () => {},
  });

  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.strictEqual(calls, 1, 'a primeira consulta deve ocorrer antes do delay');
  done.resolve(true);
  await poll;
});

test('pollOutputStream: erro de poll chama onError e continua', async () => {
  const done = Promise.withResolvers<boolean>();
  const errors: unknown[] = [];
  let calls = 0;
  const conn = {
    execute: async () => {
      calls++;
      if (calls === 1) throw new Error('boom');
      done.resolve(true);
      return { rows: [] };
    },
  };

  await pollOutputStream({
    conn,
    utSchema: '',
    done: done.promise,
    intervalMs: 1,
    onText: () => {},
    onError: (error) => errors.push(error),
  });

  assert.strictEqual(errors.length, 1);
  assert.match(String(errors[0]), /boom/);
});

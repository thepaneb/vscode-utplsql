import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import {
  buildEnrichedState,
  selectEnrichedQuestions,
  shouldAskTests,
  summarizeEnriched,
} from '../../tools/jevEnriched';
import { type JevResponse, main, parseArgs } from '../../tools/jevReview';

function noul(response: JevResponse, id: string): number | undefined {
  const answer = response.answers[id];
  return answer?.type === 'noul' ? answer.noul : undefined;
}

function score(response: JevResponse, id: string): number | undefined {
  const answer = response.answers[id];
  return answer?.type === 'score' ? answer.score : undefined;
}

function choice(response: JevResponse, id: string): string | undefined {
  const answer = response.answers[id];
  return answer?.type === 'choice' ? answer.choice : undefined;
}

test('shouldAskTests só liga com arquivos em src/', () => {
  assert.equal(shouldAskTests(['src/coverage.ts']), true);
  assert.equal(shouldAskTests(['src/test/unit/coverage.test.ts']), true);
  assert.equal(shouldAskTests(['.github/workflows/ci.yml']), false);
  assert.equal(shouldAskTests(['scripts/release.cjs']), false);
});

test('selectEnrichedQuestions liga test-gap para código', () => {
  const questions = selectEnrichedQuestions(['src/coverage.ts']);
  assert.ok(questions.test_added);
  assert.ok(questions.test_existing);
  assert.equal(Object.keys(questions).length, 12);
});

test('selectEnrichedQuestions desliga test-gap para CI/docs', () => {
  const questions = selectEnrichedQuestions(['.github/workflows/ci.yml']);
  assert.equal(questions.test_added, undefined);
  assert.equal(questions.test_existing, undefined);
  assert.equal(Object.keys(questions).length, 10);
});

test('buildEnrichedState inclui intenção, testes e boundary do diff', () => {
  const state = buildEnrichedState({
    diff: 'diff --git a/src/foo.ts b/src/foo.ts\n+const x = 1;',
    files: ['src/foo.ts'],
    context: {
      intent: 'Corrige o cálculo de X.',
      baseTests: '- test antigo',
      prTests: '- test novo',
    },
  });
  assert.match(state, /Corrige o cálculo de X\./);
  assert.match(state, /test antigo/);
  assert.match(state, /test novo/);
  assert.match(state, /INÍCIO DO DIFF NÃO CONFIÁVEL/);
  assert.match(state, /\+const x = 1;/);
});

test('summarizeEnriched mapeia segurança, correção e test-gap', () => {
  const response: JevResponse = {
    model: 'test',
    answers: {
      sql_injection: { type: 'noul', noul: 0.1 },
      unsafe_exec: { type: 'noul', noul: 0.8 },
      secret_exposure: { type: 'noul', noul: 0.2 },
      authz_break: { type: 'noul', noul: 0.1 },
      sanitization_regression: { type: 'noul', noul: 0.1 },
      logic_bug: { type: 'noul', noul: 0.2 },
      contract_break: { type: 'noul', noul: 0.3 },
      identity_collision: { type: 'noul', noul: 0.2 },
      test_added: { type: 'noul', noul: 0.2 },
      test_existing: { type: 'noul', noul: 0.2 },
      severity: { type: 'score', score: 2.2 },
      recommendation: { type: 'choice', choice: 'comment' },
    },
  };
  const summary = summarizeEnriched(response);
  assert.equal(noul(summary, 'security'), 0.8);
  assert.equal(noul(summary, 'correctness'), 0.3);
  assert.equal(noul(summary, 'tests'), 1);
  assert.equal(score(summary, 'severity'), 2.2);
  assert.equal(choice(summary, 'recommendation'), 'comment');
});

test('summarizeEnriched promove identity >= 0,55 para correção', () => {
  const response: JevResponse = {
    model: 'test',
    answers: {
      logic_bug: { type: 'noul', noul: 0.2 },
      contract_break: { type: 'noul', noul: 0.3 },
      identity_collision: { type: 'noul', noul: 0.6 },
    },
  };
  const summary = summarizeEnriched(response);
  assert.equal(noul(summary, 'correctness'), 0.7);
  assert.equal(noul(summary, 'tests'), undefined);
});

test('parseArgs aceita --profile enriched e --intent', () => {
  const options = parseArgs(['--profile', 'enriched', '--intent', 'Corrige X.']);
  assert.equal(options.profile, 'enriched');
  assert.equal(options.intent, 'Corrige X.');
});

test('parseArgs rejeita profile inválido', () => {
  assert.throws(() => parseArgs(['--profile', 'turbo']), /profile inválido/);
});

test('main: dry-run enriched inclui intenção e test-gap', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jev-enriched-'));
  const diffFile = path.join(dir, 'sample.diff');
  fs.writeFileSync(
    diffFile,
    'diff --git a/src/foo.ts b/src/foo.ts\nnew file mode 100644\n--- /dev/null\n+++ b/src/foo.ts\n@@ -0,0 +1 @@\n+export const x = 1;\n',
  );
  const out: string[] = [];
  const err: string[] = [];
  try {
    const code = await main(
      [
        '--dry-run',
        '--profile',
        'enriched',
        '--diff-file',
        diffFile,
        '--intent',
        'Corrige o cálculo de X.',
        '--base',
        'HEAD',
        '--head',
        'HEAD',
      ],
      {
        env: { OPENCODE_API_KEY: 'dummy' },
        stdout: (text) => out.push(text),
        stderr: (text) => err.push(text),
      },
    );
    assert.equal(code, 0, err.join(''));
    const text = out.join('');
    assert.match(text, /"profile": "enriched"/);
    assert.match(text, /Intenção declarada/);
    assert.match(text, /"test_added"/);
    assert.match(text, /--- INÍCIO DO DIFF NÃO CONFIÁVEL ---/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

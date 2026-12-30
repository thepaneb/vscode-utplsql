import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import {
  buildEnrichedState,
  collectTestNames,
  languageOf,
  selectEnrichedQuestions,
  shouldAskTests,
  summarizeEnriched,
} from '../../tools/jevEnriched';
import {
  buildQuestions,
  combineResponses,
  type ExecFileLike,
  type FetchLike,
  isSensitivePath,
  type JevResponse,
  main,
  medianResponse,
  parseArgs,
} from '../../tools/jevReview';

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
  assert.equal(shouldAskTests(['src/test/unit/coverage.test.ts']), false);
  assert.equal(shouldAskTests(['.github/workflows/ci.yml']), false);
  assert.equal(shouldAskTests(['scripts/release.cjs']), false);
});

test('selectEnrichedQuestions liga test-gap para código', () => {
  const questions = selectEnrichedQuestions(['src/coverage.ts']);
  assert.ok(questions.test_added);
  assert.ok(questions.test_existing);
  assert.equal(Object.keys(questions).length, 12);
  assert.match(questions.contract_break?.instructions ?? '', /incompatível/);
});

test('selectEnrichedQuestions desliga test-gap para CI/docs', () => {
  const questions = selectEnrichedQuestions(['.github/workflows/ci.yml']);
  assert.equal(questions.test_added, undefined);
  assert.equal(questions.test_existing, undefined);
  assert.equal(Object.keys(questions).length, 10);
});

test('selectEnrichedQuestions desliga test-gap para testes-only', () => {
  const questions = selectEnrichedQuestions(['src/test/unit/coverage.test.ts']);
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

test('collectTestNames inclui nomes e trechos por grupo', () => {
  const fake: ExecFileLike = (_file, args) => {
    const command = args[2];
    if (command === 'ls-tree') return 'src/test/unit/foo.test.ts\n';
    if (command === 'show') {
      const ref = args[3] ?? '';
      if (ref.includes('foo.test.ts')) {
        if (ref.startsWith('base:')) {
          return "test('foo: caso base', () => { expect(true); });\n";
        }
        return "test('foo: caso base', () => { expect(true); });\ntest('foo: caso novo', () => { expect(1).toBe(1); });\n";
      }
    }
    return '';
  };
  const context = collectTestNames(
    fake,
    'repo',
    'base',
    'head',
    ['src/foo.ts', 'src/test/unit/foo.test.ts'],
    'diff --git a/src/foo.ts b/src/foo.ts\n+const x = 1;',
  );
  assert.match(context.baseTests, /Nomes:/);
  assert.match(context.baseTests, /foo: caso base/);
  assert.match(context.baseTests, /Trechos:/);
  assert.match(
    context.baseTests,
    /Teste: foo: caso base \(src\/test\/unit\/foo\.test\.ts · TypeScript\)/,
  );
  assert.match(context.prTests, /foo: caso novo/);
});

test('collectTestNames aplica o redactor nos trechos', () => {
  const fake: ExecFileLike = (_file, args) => {
    const command = args[2];
    if (command === 'ls-tree') return 'src/test/unit/foo.test.ts\n';
    if (command === 'show') {
      return "test('foo: usa token abc123', () => { const token = 'abc123'; });\n";
    }
    return '';
  };
  const context = collectTestNames(
    fake,
    'repo',
    'base',
    'head',
    ['src/foo.ts', 'src/test/unit/foo.test.ts'],
    'diff --git a/src/foo.ts b/src/foo.ts',
    (text) => text.replace(/abc123/g, '[REDACTED]'),
  );
  assert.doesNotMatch(context.baseTests, /abc123/);
  assert.match(context.baseTests, /\[REDACTED\]/);
});

test('languageOf mapeia extensões comuns', () => {
  assert.equal(languageOf('src/foo.ts'), 'TypeScript');
  assert.equal(languageOf('scripts/x.cjs'), 'JavaScript');
  assert.equal(languageOf('scripts/db-matrix/run.sh'), 'shell');
  assert.equal(languageOf('src/package.pkb'), 'PL/SQL');
  assert.equal(languageOf('sem-extensao'), 'texto');
});

test('parseArgs aceita --profile enriched e --intent', () => {
  const options = parseArgs(['--profile', 'enriched', '--intent', 'Corrige X.']);
  assert.equal(options.profile, 'enriched');
  assert.equal(options.intent, 'Corrige X.');
});

test('parseArgs rejeita profile inválido', () => {
  assert.throws(() => parseArgs(['--profile', 'turbo']), /profile inválido/);
});

test('parseArgs rejeita argumento posicional inesperado', () => {
  assert.throws(() => parseArgs(['arquivo.txt']), /argumento inesperado/);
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

test('main: cascade pula enriched quando core aprova', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jev-cascade-skip-'));
  const diffFile = path.join(dir, 'sample.diff');
  fs.writeFileSync(
    diffFile,
    'diff --git a/src/foo.ts b/src/foo.ts\nnew file mode 100644\n--- /dev/null\n+++ b/src/foo.ts\n@@ -0,0 +1 @@\n+export const x = 1;\n',
  );
  const body = {
    model: 'jev-1.13-free',
    answers: {
      security: { type: 'noul', noul: 0.1 },
      correctness: { type: 'noul', noul: 0.1 },
      tests: { type: 'noul', noul: 0.1 },
      severity: { type: 'score', score: 1 },
      recommendation: { type: 'choice', choice: 'approve' },
    },
  };
  let calls = 0;
  const fetchImpl: FetchLike = async () => {
    calls++;
    return {
      ok: true,
      status: 200,
      json: async () => body,
      text: async () => JSON.stringify(body),
    };
  };
  const out: string[] = [];
  const err: string[] = [];
  try {
    const code = await main(['--profile', 'cascade', '--diff-file', diffFile, '--format', 'json'], {
      env: { OPENCODE_API_KEY: 'dummy' },
      fetchImpl,
      execFile: () => '',
      stdout: (text) => out.push(text),
      stderr: (text) => err.push(text),
    });
    assert.equal(code, 0, err.join(''));
    assert.equal(calls, 1);
    const json = JSON.parse(out.join(''));
    assert.equal(json.profile, 'cascade');
    assert.equal(json.cascade, 'skipped');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('main: repete 5x quando o score fica na zona borderline', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jev-borderline-'));
  const diffFile = path.join(dir, 'sample.diff');
  fs.writeFileSync(
    diffFile,
    'diff --git a/src/foo.ts b/src/foo.ts\nnew file mode 100644\n--- /dev/null\n+++ b/src/foo.ts\n@@ -0,0 +1 @@\n+export const x = 1;\n',
  );
  const body = {
    model: 'jev-1.14',
    answers: {
      contract_break: { type: 'noul', noul: 0.71 },
      test_added: { type: 'noul', noul: 0.9 },
      test_existing: { type: 'noul', noul: 0.9 },
      severity: { type: 'score', score: 1 },
      recommendation: { type: 'choice', choice: 'comment' },
    },
  };
  let calls = 0;
  const fetchImpl: FetchLike = async () => {
    calls++;
    return {
      ok: true,
      status: 200,
      json: async () => body,
      text: async () => JSON.stringify(body),
    };
  };
  const out: string[] = [];
  const err: string[] = [];
  try {
    const code = await main(
      ['--profile', 'enriched', '--diff-file', diffFile, '--format', 'json'],
      {
        env: { OPENCODE_API_KEY: 'dummy' },
        fetchImpl,
        execFile: () => '',
        stdout: (text) => out.push(text),
        stderr: (text) => err.push(text),
      },
    );
    assert.equal(code, 0, err.join(''));
    assert.equal(calls, 5);
    const json = JSON.parse(out.join(''));
    assert.equal(json.answers.correctness.noul, 0.71);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('main: cascade decide por bloco', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jev-cascade-chunks-'));
  const diffFile = path.join(dir, 'sample.diff');
  fs.writeFileSync(
    diffFile,
    'diff --git a/src/a.ts b/src/a.ts\nnew file mode 100644\n--- /dev/null\n+++ b/src/a.ts\n@@ -0,0 +1 @@\n+export const a = 1;\ndiff --git a/src/b.ts b/src/b.ts\nnew file mode 100644\n--- /dev/null\n+++ b/src/b.ts\n@@ -0,0 +1 @@\n+export const b = 2;\n',
  );
  const bodies: unknown[] = [
    {
      model: 'jev-1.14',
      answers: {
        security: { type: 'noul', noul: 0.1 },
        correctness: { type: 'noul', noul: 0.1 },
        tests: { type: 'noul', noul: 0.1 },
        severity: { type: 'score', score: 1 },
        recommendation: { type: 'choice', choice: 'approve' },
      },
    },
    {
      model: 'jev-1.14',
      answers: {
        security: { type: 'noul', noul: 0.8 },
        correctness: { type: 'noul', noul: 0.1 },
        tests: { type: 'noul', noul: 0.1 },
        severity: { type: 'score', score: 2 },
        recommendation: { type: 'choice', choice: 'block' },
      },
    },
    {
      model: 'jev-1.14',
      answers: {
        contract_break: { type: 'noul', noul: 0.2 },
        test_added: { type: 'noul', noul: 0.9 },
        test_existing: { type: 'noul', noul: 0.9 },
        severity: { type: 'score', score: 1 },
        recommendation: { type: 'choice', choice: 'approve' },
      },
    },
  ];
  let calls = 0;
  const fetchImpl: FetchLike = async () => {
    const body = bodies[calls] ?? bodies[0];
    calls++;
    return {
      ok: true,
      status: 200,
      json: async () => body,
      text: async () => JSON.stringify(body),
    };
  };
  const out: string[] = [];
  const err: string[] = [];
  try {
    const code = await main(
      [
        '--profile',
        'cascade',
        '--diff-file',
        diffFile,
        '--max-diff-chars',
        '150',
        '--format',
        'json',
      ],
      {
        env: { OPENCODE_API_KEY: 'dummy' },
        fetchImpl,
        execFile: () => '',
        stdout: (text) => out.push(text),
        stderr: (text) => err.push(text),
      },
    );
    assert.equal(code, 0, err.join(''));
    assert.equal(calls, 3);
    const json = JSON.parse(out.join(''));
    assert.equal(json.profile, 'cascade');
    assert.equal(json.cascade, 'enriched');
    assert.equal(json.chunks.length, 2);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('main: cascade roda enriched quando core acha algo', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jev-cascade-run-'));
  const diffFile = path.join(dir, 'sample.diff');
  fs.writeFileSync(
    diffFile,
    'diff --git a/src/foo.ts b/src/foo.ts\nnew file mode 100644\n--- /dev/null\n+++ b/src/foo.ts\n@@ -0,0 +1 @@\n+export const x = 1;\n',
  );
  const bodies: unknown[] = [
    {
      model: 'jev-1.13-free',
      answers: {
        security: { type: 'noul', noul: 0.8 },
        correctness: { type: 'noul', noul: 0.1 },
        tests: { type: 'noul', noul: 0.1 },
        severity: { type: 'score', score: 2 },
        recommendation: { type: 'choice', choice: 'comment' },
      },
    },
    {
      model: 'jev-1.14',
      answers: {
        test_added: { type: 'noul', noul: 0.9 },
        test_existing: { type: 'noul', noul: 0.9 },
        severity: { type: 'score', score: 1 },
        recommendation: { type: 'choice', choice: 'approve' },
      },
    },
  ];
  let calls = 0;
  const fetchImpl: FetchLike = async () => {
    const body = bodies[calls] ?? bodies[0];
    calls++;
    return {
      ok: true,
      status: 200,
      json: async () => body,
      text: async () => JSON.stringify(body),
    };
  };
  const out: string[] = [];
  const err: string[] = [];
  try {
    const code = await main(['--profile', 'cascade', '--diff-file', diffFile, '--format', 'json'], {
      env: { OPENCODE_API_KEY: 'dummy' },
      fetchImpl,
      execFile: () => '',
      stdout: (text) => out.push(text),
      stderr: (text) => err.push(text),
    });
    assert.equal(code, 0, err.join(''));
    assert.equal(calls, 2);
    const json = JSON.parse(out.join(''));
    assert.equal(json.profile, 'cascade');
    assert.equal(json.cascade, 'enriched');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('main: consensus desliga test-gap quando o segundo modelo discorda', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jev-consensus-'));
  const diffFile = path.join(dir, 'sample.diff');
  fs.writeFileSync(
    diffFile,
    'diff --git a/src/foo.ts b/src/foo.ts\nnew file mode 100644\n--- /dev/null\n+++ b/src/foo.ts\n@@ -0,0 +1 @@\n+export const x = 1;\n',
  );
  const bodies: unknown[] = [
    {
      model: 'jev-1.14',
      answers: {
        test_added: { type: 'noul', noul: 0.1 },
        test_existing: { type: 'noul', noul: 0.1 },
        severity: { type: 'score', score: 1 },
        recommendation: { type: 'choice', choice: 'comment' },
      },
    },
    {
      model: 'gemini',
      answers: {
        test_added: { type: 'noul', noul: 0.9 },
        test_existing: { type: 'noul', noul: 0.9 },
      },
    },
  ];
  let calls = 0;
  const fetchImpl: FetchLike = async () => {
    const body = bodies[calls] ?? bodies[0];
    calls++;
    return {
      ok: true,
      status: 200,
      json: async () => body,
      text: async () => JSON.stringify(body),
    };
  };
  const out: string[] = [];
  const err: string[] = [];
  try {
    const code = await main(
      [
        '--profile',
        'enriched',
        '--diff-file',
        diffFile,
        '--base',
        'HEAD',
        '--head',
        'HEAD',
        '--consensus-model',
        'gemini',
        '--format',
        'json',
      ],
      {
        env: { OPENCODE_API_KEY: 'dummy' },
        fetchImpl,
        execFile: () => '',
        stdout: (text) => out.push(text),
        stderr: (text) => err.push(text),
      },
    );
    assert.equal(code, 0, err.join(''));
    assert.equal(calls, 2);
    const json = JSON.parse(out.join(''));
    assert.equal(json.models.consensus, 'gemini');
    assert.equal(json.answers.tests.noul, 0);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('buildEnrichedState usa defaults sem contexto e marca diff truncado', () => {
  const state = buildEnrichedState({
    diff: '+const x = 1;',
    files: [],
    omitted: 2,
    truncated: true,
  });
  assert.match(state, /Arquivos omitidos: 2/);
  assert.match(state, /Diff truncado por limite de tamanho\./);
  assert.match(state, /\(não informada\)/);
  assert.match(state, /Testes existentes na base:\n\(não disponível\)/);
  assert.match(state, /Testes adicionados\/alterados neste PR:\n\(não disponível\)/);
});

test('summarizeEnriched promove identity mesmo sem logic_bug/contract_break', () => {
  const summary = summarizeEnriched({
    model: 'test',
    answers: { identity_collision: { type: 'noul', noul: 0.6 } },
  });
  assert.equal(noul(summary, 'correctness'), 0.7);
});

test('collectTestNames tolera git falhando e arquivos sem testes', () => {
  const throwing: ExecFileLike = () => {
    throw new Error('git indisponível');
  };
  const context = collectTestNames(
    throwing,
    'repo',
    'base',
    'head',
    ['src/a.ts', 'src/foo.ts', 'src/test/unit/foo.test.ts'],
    'diff --git a/src/foo.ts b/src/foo.ts\n+const foo = 1;',
  );
  assert.equal(context.baseTests, '(nenhum teste existente encontrado na base)');
  assert.equal(context.prTests, '(nenhum teste adicionado/alterado no PR)');
});

test('collectTestNames trata nomes sem dois-pontos, fallback e arquivo sem blocos', () => {
  const fake: ExecFileLike = (_file, args) => {
    const command = args[2];
    if (command === 'ls-tree') return 'src/test/unit/foo.test.ts\nsrc/test/unit/other.test.js\n';
    if (command === 'show') {
      const ref = args[3] ?? '';
      if (ref.includes('foo.test.ts')) {
        return "test('plain', () => { expect(true); });\ntest('', () => { expect(true); });\n";
      }
      if (ref.includes('other.test.js')) return '// sem testes aqui\nconst x = 1;\n';
    }
    return '';
  };
  const context = collectTestNames(
    fake,
    'repo',
    'base',
    'head',
    ['src/a.ts', 'src/foo.ts', 'src/other.ts', 'src/test/unit/foo.test.ts'],
    'diff --git a/src/foo.ts b/src/foo.ts\n+const foo = 1;',
  );
  assert.match(context.baseTests, /plain/);
  assert.match(context.baseTests, /test 2/);
  assert.match(context.baseTests, /\(arquivo\)/);
});

test('medianResponse lida com lista vazia e mediana de quantidade par', () => {
  assert.deepEqual(medianResponse([]), { model: 'desconhecido', answers: {} });
  const sameModel = medianResponse([
    {
      model: 'a',
      answers: {
        logic_bug: { type: 'noul', noul: 0.2 },
        severity: { type: 'score', score: 1 },
        recommendation: { type: 'choice', choice: 'comment' },
      },
    },
    {
      model: 'a',
      answers: {
        logic_bug: { type: 'noul', noul: 0.4 },
        severity: { type: 'score', score: 3 },
        recommendation: { type: 'choice', choice: 'block' },
      },
    },
  ]);
  assert.equal(sameModel.model, 'a');
  assert.ok(Math.abs((noul(sameModel, 'logic_bug') ?? 0) - 0.3) < 1e-9);
  assert.equal(score(sameModel, 'severity'), 2);
  assert.equal(choice(sameModel, 'recommendation'), 'block');
  const mixed = medianResponse([
    { model: 'a', answers: { recommendation: { type: 'choice', choice: 'comment' } } },
    { model: 'b', answers: { recommendation: { type: 'choice', choice: 'none' } } },
  ]);
  assert.equal(mixed.model, 'misto');
  assert.equal(choice(mixed, 'recommendation'), 'comment');
});

test('buildQuestions devolve o perfil enriched completo', () => {
  const questions = buildQuestions('enriched');
  assert.equal(Object.keys(questions).length, 12);
  assert.ok(questions.sql_injection);
});

test('isSensitivePath cobre segredos em subpastas e diretórios ignorados', () => {
  assert.equal(isSensitivePath('.env'), true);
  assert.equal(isSensitivePath('secrets/token.txt'), true);
  assert.equal(isSensitivePath('config/.ssh/id_ed25519'), true);
  assert.equal(isSensitivePath('node_modules/pkg/index.js'), true);
  assert.equal(isSensitivePath('src/foo.ts'), false);
});

test('combineResponses escolhe a pior recomendação e marca modelo misto', () => {
  const mixed = combineResponses([
    {
      model: 'a',
      answers: { recommendation: { type: 'choice', choice: 'desconhecida' as never } },
    },
    { model: 'b', answers: { recommendation: { type: 'choice', choice: 'block' } } },
  ]);
  assert.equal(mixed.model, 'misto');
  assert.equal(choice(mixed, 'recommendation'), 'block');
  const single = combineResponses([
    { model: 'unico', answers: { recommendation: { type: 'choice', choice: 'approve' } } },
  ]);
  assert.equal(single.model, 'unico');
});

test('collectTestNames limita nomes a 120 e trunca trechos longos', () => {
  const longBody = 'x'.repeat(15_000);
  const lines = ['// sem teste'];
  for (let index = 0; index < 130; index++) {
    lines.push(`test('suite: caso ${index}', () => { /* ${longBody} */ });`);
  }
  const fake: ExecFileLike = (_file, args) => {
    const command = args[2];
    if (command === 'ls-tree') return 'src/test/unit/big.test.ts\n';
    if (command === 'show') return lines.join('\n');
    return '';
  };
  const context = collectTestNames(
    fake,
    'repo',
    'base',
    'head',
    ['src/big.ts', 'src/test/unit/big.test.ts'],
    'diff --git a/src/big.ts b/src/big.ts\n+const big = 1;',
  );
  assert.match(context.baseTests, /\.\.\. \(truncado\)/);
  const namesPart = context.baseTests.split('\nTrechos:\n')[0] ?? '';
  assert.equal((namesPart.match(/^- /gm) ?? []).length, 120);
});

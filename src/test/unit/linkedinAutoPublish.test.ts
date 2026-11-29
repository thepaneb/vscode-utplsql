import './setup.js';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const {
  currentDateInZone,
  defaultRunPublish,
  evaluate,
  formatDateInZone,
  loadSchedule,
  main,
  parseArgs,
  publishedOn,
  readState,
  weekdayOf,
} = require('../../../scripts/linkedin-auto-publish.cjs') as {
  currentDateInZone: (now: Date, timeZone: string) => string;
  defaultRunPublish: (o: { lang: string; dryRun: boolean; root: string }) => {
    status: number;
    stdout: string;
    stderr: string;
  };
  evaluate: (o: {
    schedule: Schedule;
    lang: string;
    date: string;
    state: { posts: Record<string, unknown> };
    otherState: { posts: Record<string, unknown> };
  }) => { action: 'publish' | 'skip'; reason: string };
  formatDateInZone: (date: Date, timeZone: string) => string;
  loadSchedule: (file: string) => Schedule;
  main: (
    argv?: string[],
    deps?: {
      root?: string;
      now?: Date;
      log?: (message: string) => void;
      runPublish?: (o: { lang: string; dryRun: boolean; root: string }) => {
        status: number;
        stdout: string;
        stderr: string;
      };
    },
  ) => Promise<number>;
  parseArgs: (argv: string[]) => {
    lang?: string;
    dryRun: boolean;
    date?: string;
    root?: string;
    help: boolean;
  };
  publishedOn: (
    state: { posts: Record<string, unknown> },
    date: string,
    timeZone: string,
  ) => string | undefined;
  readState: (file: string) => { posts: Record<string, unknown>; invalid?: boolean };
  weekdayOf: (date: string) => number;
};

interface Schedule {
  version: number;
  windows: {
    pt: { weekday: number; time: string; timezone: string };
    en: { weekday: number; time: string; timezone: string };
  };
  pause: string[];
  articleDates: { pt: string[]; en: string[] };
  releaseDates: { pt: string[]; en: string[] };
}

function baseSchedule(overrides: Partial<Schedule> = {}): Schedule {
  return {
    version: 1,
    windows: {
      pt: { weekday: 3, time: '09:30', timezone: 'America/Sao_Paulo' },
      en: { weekday: 5, time: '09:30', timezone: 'America/New_York' },
    },
    pause: [],
    articleDates: { pt: [], en: [] },
    releaseDates: { pt: [], en: [] },
    ...overrides,
  };
}

function fixture(schedule: Schedule = baseSchedule()): {
  root: string;
  linkedin: string;
  cleanup: () => void;
} {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-linkedin-auto-'));
  const linkedin = path.join(root, 'docs', 'linkedin');
  fs.mkdirSync(linkedin, { recursive: true });
  fs.writeFileSync(path.join(linkedin, 'schedule.json'), JSON.stringify(schedule));
  fs.writeFileSync(
    path.join(linkedin, 'published.pt.json'),
    JSON.stringify({ version: 1, posts: {} }),
  );
  fs.writeFileSync(
    path.join(linkedin, 'published.json'),
    JSON.stringify({ version: 1, posts: {} }),
  );
  return {
    root,
    linkedin,
    cleanup: () => fs.rmSync(root, { recursive: true, force: true }),
  };
}

function writeState(linkedin: string, lang: 'pt' | 'en', posts: Record<string, unknown>): void {
  const file = path.join(linkedin, lang === 'pt' ? 'published.pt.json' : 'published.json');
  fs.writeFileSync(file, JSON.stringify({ version: 1, posts }));
}

test('formatDateInZone: converte UTC para o dia local', () => {
  const date = new Date('2026-12-02T12:30:00Z');
  assert.equal(formatDateInZone(date, 'America/Sao_Paulo'), '2026-12-02');
  assert.equal(
    formatDateInZone(new Date('2026-12-02T02:30:00Z'), 'America/Sao_Paulo'),
    '2026-12-01',
  );
  assert.equal(
    formatDateInZone(new Date('2026-12-04T14:30:00Z'), 'America/New_York'),
    '2026-12-04',
  );
  assert.equal(currentDateInZone(date, 'America/Sao_Paulo'), '2026-12-02');
});

test('weekdayOf: segunda=1, quarta=3, sexta=5, domingo=0', () => {
  assert.equal(weekdayOf('2026-11-30'), 1);
  assert.equal(weekdayOf('2026-12-02'), 3);
  assert.equal(weekdayOf('2026-12-04'), 5);
  assert.equal(weekdayOf('2026-12-06'), 0);
});

test('loadSchedule: normaliza defaults e listas ausentes', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-linkedin-schedule-'));
  try {
    const file = path.join(dir, 'schedule.json');
    fs.writeFileSync(file, JSON.stringify({ windows: { pt: { weekday: 4 } } }));
    const schedule = loadSchedule(file);
    assert.equal(schedule.windows.pt.weekday, 4);
    assert.equal(schedule.windows.pt.timezone, 'America/Sao_Paulo');
    assert.equal(schedule.windows.en.weekday, 5);
    assert.deepEqual(schedule.pause, []);
    assert.deepEqual(schedule.articleDates, { pt: [], en: [] });
    assert.deepEqual(schedule.releaseDates, { pt: [], en: [] });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('loadSchedule: ausente, inválido e sem objeto', () => {
  assert.throws(() => loadSchedule('/nope/schedule.json'), /ausente ou inválido/);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-linkedin-schedule-'));
  try {
    const file = path.join(dir, 'schedule.json');
    fs.writeFileSync(file, '{invalido');
    assert.throws(() => loadSchedule(file), /ausente ou inválido/);
    fs.writeFileSync(file, '"texto"');
    assert.throws(() => loadSchedule(file), /sem objeto/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('readState: ausente vira vazio e inválido é sinalizado', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'utplsql-linkedin-state-'));
  try {
    const missing = readState(path.join(dir, 'nope.json'));
    assert.deepEqual(missing, { posts: {} });
    const invalid = path.join(dir, 'invalid.json');
    fs.writeFileSync(invalid, '{invalido');
    assert.equal(readState(invalid).invalid, true);
    const noPosts = path.join(dir, 'no-posts.json');
    fs.writeFileSync(noPosts, '{"version":1}');
    assert.equal(readState(noPosts).invalid, true);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('publishedOn: considera o dia no fuso da janela', () => {
  const state = {
    posts: {
      'features/01': { status: 'published', publishedAt: '2026-12-02T12:30:00Z' },
      'features/02': { status: 'published', publishedAt: '2026-12-01T12:30:00Z' },
      'features/03': { status: 'pending', publishedAt: '2026-12-02T12:30:00Z' },
      'features/04': { status: 'published', publishedAt: 'invalido' },
    },
  };
  assert.equal(publishedOn(state, '2026-12-02', 'America/Sao_Paulo'), 'features/01');
  assert.equal(publishedOn(state, '2026-12-01', 'America/Sao_Paulo'), 'features/02');
  assert.equal(publishedOn(state, '2026-12-03', 'America/Sao_Paulo'), undefined);
});

test('evaluate: publica no dia certo e bloqueia pausa/artigo/release', () => {
  const schedule = baseSchedule({
    pause: ['2026-12-23'],
    articleDates: { pt: ['2026-12-02'], en: [] },
    releaseDates: { pt: ['2026-12-09'], en: [] },
  });
  const empty = { posts: {} };
  assert.equal(
    evaluate({ schedule, lang: 'pt', date: '2026-12-02', state: empty, otherState: empty }).action,
    'skip',
  );
  assert.equal(
    evaluate({ schedule, lang: 'pt', date: '2026-12-09', state: empty, otherState: empty }).action,
    'skip',
  );
  assert.equal(
    evaluate({ schedule, lang: 'pt', date: '2026-12-23', state: empty, otherState: empty }).action,
    'skip',
  );
  assert.equal(
    evaluate({ schedule, lang: 'pt', date: '2026-12-16', state: empty, otherState: empty }).action,
    'publish',
  );
  assert.equal(
    evaluate({ schedule, lang: 'pt', date: '2026-12-17', state: empty, otherState: empty }).action,
    'skip',
  );
});

test('evaluate: bloqueia publicado hoje e outro idioma no mesmo dia', () => {
  const schedule = baseSchedule();
  const own = {
    posts: { 'features/01': { status: 'published', publishedAt: '2026-12-02T12:30:00Z' } },
  };
  const other = {
    posts: { 'features/18': { status: 'published', publishedAt: '2026-12-02T15:00:00Z' } },
  };
  assert.equal(
    evaluate({ schedule, lang: 'pt', date: '2026-12-02', state: own, otherState: { posts: {} } })
      .reason,
    'já publicado hoje (features/01)',
  );
  assert.equal(
    evaluate({ schedule, lang: 'pt', date: '2026-12-02', state: { posts: {} }, otherState: other })
      .reason,
    'o outro idioma publicou hoje (features/18)',
  );
});

test('parseArgs: valida lang, data, dry-run e help', () => {
  assert.deepEqual(parseArgs(['--lang', 'pt', '--dry-run']), {
    lang: 'pt',
    dryRun: true,
    date: undefined,
    root: undefined,
    help: false,
  });
  assert.equal(parseArgs(['-h']).help, true);
  assert.throws(() => parseArgs(['--lang', 'fr']), /--lang/);
  assert.throws(() => parseArgs(['--lang', 'pt', '--date', '02/12/2026']), /YYYY-MM-DD/);
  assert.throws(() => parseArgs(['--nope']), /desconhecida/);
});

test('main: dry-run chama o publish sem --publish e grava log', async () => {
  const { root, linkedin, cleanup } = fixture();
  try {
    const calls: Array<{ lang: string; dryRun: boolean; root: string }> = [];
    const code = await main(['--lang', 'pt', '--dry-run', '--date', '2026-12-02'], {
      root,
      now: new Date('2026-12-02T12:30:00Z'),
      runPublish: (options) => {
        calls.push(options);
        return { status: 0, stdout: 'ok', stderr: '' };
      },
    });
    assert.equal(code, 0);
    assert.deepEqual(calls, [{ lang: 'pt', dryRun: true, root }]);
    const log = fs.readFileSync(path.join(linkedin, 'auto_publish.log'), 'utf8');
    assert.match(log, /dry-run pt 2026-12-02: status 0/);
    assert.match(log, /ok/);
  } finally {
    cleanup();
  }
});

test('main: publica de verdade no dia certo', async () => {
  const { root, cleanup } = fixture();
  try {
    let dryRun: boolean | undefined;
    const code = await main(['--lang', 'en', '--date', '2026-12-04'], {
      root,
      runPublish: (options) => {
        dryRun = options.dryRun;
        return { status: 0, stdout: 'post criado', stderr: '' };
      },
    });
    assert.equal(code, 0);
    assert.equal(dryRun, false);
  } finally {
    cleanup();
  }
});

test('main: skip em pausa/artigo/release/dia errado', async () => {
  const schedule = baseSchedule({
    pause: ['2026-12-23'],
    articleDates: { pt: ['2026-12-02'], en: [] },
    releaseDates: { pt: ['2026-12-09'], en: [] },
  });
  const { root, cleanup } = fixture(schedule);
  try {
    const calls: string[] = [];
    const runPublish = (options: { lang: string }) => {
      calls.push(options.lang);
      return { status: 0, stdout: '', stderr: '' };
    };
    for (const date of ['2026-12-23', '2026-12-02', '2026-12-09', '2026-12-03']) {
      assert.equal(await main(['--lang', 'pt', '--date', date], { root, runPublish }), 0);
    }
    assert.deepEqual(calls, []);
  } finally {
    cleanup();
  }
});

test('main: skip quando já publicou hoje', async () => {
  const { root, linkedin, cleanup } = fixture();
  try {
    writeState(linkedin, 'pt', {
      'features/01': { status: 'published', publishedAt: '2026-12-02T12:30:00Z' },
    });
    let called = false;
    const code = await main(['--lang', 'pt', '--date', '2026-12-02'], {
      root,
      runPublish: () => {
        called = true;
        return { status: 0, stdout: '', stderr: '' };
      },
    });
    assert.equal(code, 0);
    assert.equal(called, false);
  } finally {
    cleanup();
  }
});

test('main: schedule inválido, estado inválido e falha do publisher', async () => {
  const { root, linkedin, cleanup } = fixture();
  try {
    fs.rmSync(path.join(linkedin, 'schedule.json'));
    assert.equal(await main(['--lang', 'pt', '--date', '2026-12-02'], { root }), 2);
    fs.writeFileSync(path.join(linkedin, 'schedule.json'), JSON.stringify(baseSchedule()));
    fs.writeFileSync(path.join(linkedin, 'published.pt.json'), '{invalido');
    assert.equal(await main(['--lang', 'pt', '--date', '2026-12-02'], { root }), 2);
    fs.writeFileSync(
      path.join(linkedin, 'published.pt.json'),
      JSON.stringify({ version: 1, posts: {} }),
    );
    assert.equal(
      await main(['--lang', 'pt', '--date', '2026-12-02'], {
        root,
        runPublish: () => ({ status: 1, stdout: '', stderr: 'falhou' }),
      }),
      1,
    );
  } finally {
    cleanup();
  }
});

test('main: argumento inválido e help', async () => {
  assert.equal(await main(['--nope']), 2);
  assert.equal(await main(['--help']), 0);
});

test('defaultRunPublish: executa publish.cjs e propaga o status', () => {
  const { root, linkedin, cleanup } = fixture();
  try {
    const script = path.join(linkedin, 'publish.cjs');
    fs.writeFileSync(
      script,
      "process.stdout.write(process.argv.slice(2).join(' ')); process.exit(0);",
    );
    const dry = defaultRunPublish({ lang: 'pt', dryRun: true, root });
    assert.equal(dry.status, 0);
    assert.match(dry.stdout, /--lang pt --next/);
    assert.doesNotMatch(dry.stdout, /--publish/);
    const real = defaultRunPublish({ lang: 'en', dryRun: false, root });
    assert.equal(real.status, 0);
    assert.match(real.stdout, /--lang en --next --publish/);
    fs.writeFileSync(script, 'process.exit(3);');
    assert.equal(defaultRunPublish({ lang: 'pt', dryRun: true, root }).status, 3);
    fs.rmSync(script);
    assert.equal(defaultRunPublish({ lang: 'pt', dryRun: true, root }).status, 2);
  } finally {
    cleanup();
  }
});

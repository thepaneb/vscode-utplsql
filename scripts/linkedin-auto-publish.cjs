#!/usr/bin/env node
'use strict';

/**
 * Publica o próximo post da fila no dia/janela agendado.
 *
 * Uso:
 *   node scripts/linkedin-auto-publish.cjs --lang pt
 *   node scripts/linkedin-auto-publish.cjs --lang en --dry-run
 *   node scripts/linkedin-auto-publish.cjs --lang pt --date 2026-12-02 --dry-run
 *
 * Regras em docs/linkedin/calendar.md:
 *   - PT quarta 09:30 America/Sao_Paulo;
 *   - EN sexta 09:30 America/New_York;
 *   - não publica em pausa, dia de artigo/release, nem duas vezes no mesmo dia;
 *   - release e artigo são manuais; este script só publica features.
 *
 * O estado fica em docs/linkedin/published.pt.json / published.json. O log vai
 * para docs/linkedin/auto_publish.log. Ambos são locais/gitignored.
 */

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');

const DEFAULT_WINDOWS = {
  pt: { weekday: 3, time: '09:30', timezone: 'America/Sao_Paulo' },
  en: { weekday: 5, time: '09:30', timezone: 'America/New_York' },
};

const WEEKDAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

function usage() {
  return `Uso: node scripts/linkedin-auto-publish.cjs --lang <pt|en> [opções]

Opções:
  --lang <pt|en>        Idioma da fila (obrigatório)
  --dry-run             Mostra o próximo post sem publicar
  --date <YYYY-MM-DD>   Data de referência (teste; default: hoje no fuso da janela)
  --root <path>         Raiz do repositório (default: este repositório)
  --help, -h            Mostra esta ajuda
`;
}

function formatDateInZone(date, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type)?.value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function currentDateInZone(now, timeZone) {
  return formatDateInZone(now, timeZone);
}

function weekdayOf(date) {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12)).getUTCDay();
}

function normalizeSchedule(raw) {
  const windows = { ...DEFAULT_WINDOWS };
  for (const lang of ['pt', 'en']) {
    if (raw.windows?.[lang]) windows[lang] = { ...windows[lang], ...raw.windows[lang] };
  }
  return {
    ...raw,
    windows,
    pause: Array.isArray(raw.pause) ? raw.pause : [],
    articleDates: {
      pt: [],
      en: [],
      ...(raw.articleDates && typeof raw.articleDates === 'object' ? raw.articleDates : {}),
    },
    releaseDates: {
      pt: [],
      en: [],
      ...(raw.releaseDates && typeof raw.releaseDates === 'object' ? raw.releaseDates : {}),
    },
  };
}

function loadSchedule(file) {
  let raw;
  try {
    raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`schedule.json ausente ou inválido: ${error.message}`);
  }
  if (!raw || typeof raw !== 'object') throw new Error('schedule.json sem objeto');
  return normalizeSchedule(raw);
}

function readState(file) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch {
    return { posts: {} };
  }
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    return { posts: {}, invalid: true };
  }
  if (!raw || typeof raw !== 'object' || !raw.posts || typeof raw.posts !== 'object') {
    return { posts: {}, invalid: true };
  }
  return raw;
}

function publishedOn(state, date, timeZone) {
  if (!state?.posts) return undefined;
  for (const [id, entry] of Object.entries(state.posts)) {
    if (entry?.status !== 'published' || !entry.publishedAt) continue;
    const publishedAt = new Date(entry.publishedAt);
    if (Number.isNaN(publishedAt.getTime())) continue;
    if (formatDateInZone(publishedAt, timeZone) === date) return id;
  }
  return undefined;
}

function evaluate({ schedule, lang, date, state, otherState }) {
  const window = schedule.windows[lang];
  const otherLang = lang === 'pt' ? 'en' : 'pt';
  const otherWindow = schedule.windows[otherLang];

  if (schedule.pause.includes(date)) {
    return { action: 'skip', reason: `${date} está na pausa` };
  }
  if ((schedule.articleDates[lang] ?? []).includes(date)) {
    return { action: 'skip', reason: `${date} é dia de artigo (${lang})` };
  }
  if ((schedule.releaseDates[lang] ?? []).includes(date)) {
    return { action: 'skip', reason: `${date} é dia de release (${lang})` };
  }
  if (weekdayOf(date) !== window.weekday) {
    return {
      action: 'skip',
      reason: `${date} não é ${WEEKDAYS[window.weekday]} (janela ${lang})`,
    };
  }
  const own = publishedOn(state, date, window.timezone);
  if (own) return { action: 'skip', reason: `já publicado hoje (${own})` };
  const other = publishedOn(otherState, date, otherWindow.timezone);
  if (other) return { action: 'skip', reason: `o outro idioma publicou hoje (${other})` };
  return { action: 'publish', reason: 'ok' };
}

function parseArgs(argv) {
  const options = { lang: undefined, dryRun: false, date: undefined, root: undefined, help: false };
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index];
    if (arg === '--lang') options.lang = argv[++index];
    else if (arg === '--date') options.date = argv[++index];
    else if (arg === '--root') options.root = argv[++index];
    else if (arg === '--dry-run') options.dryRun = true;
    else if (arg === '--help' || arg === '-h') options.help = true;
    else throw new Error(`opção desconhecida: ${arg}`);
  }
  if (options.help) return options;
  if (options.lang !== 'pt' && options.lang !== 'en') {
    throw new Error('--lang precisa ser "pt" ou "en"');
  }
  if (options.date !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(options.date)) {
    throw new Error('--date precisa ser YYYY-MM-DD');
  }
  if (options.date !== undefined && Number.isNaN(new Date(`${options.date}T12:00:00Z`).getTime())) {
    throw new Error('--date inválida');
  }
  return options;
}

function appendLog(file, message) {
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, `${message}\n`, 'utf8');
  } catch {
    /* log é best-effort; não bloqueia a publicação */
  }
}

function defaultRunPublish({ lang, dryRun, root }) {
  const publish = path.join(root, 'docs', 'linkedin', 'publish.cjs');
  if (!fs.existsSync(publish)) {
    return { status: 2, stdout: '', stderr: `publish.cjs ausente: ${publish}` };
  }
  const args = [publish, '--lang', lang, '--next'];
  if (!dryRun) args.push('--publish');
  const result = spawnSync(process.execPath, args, {
    cwd: root,
    encoding: 'utf8',
  });
  return {
    status: result.status ?? 1,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
  };
}

async function main(argv = [], deps = {}) {
  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    console.error(`ERRO: ${error.message}`);
    return 2;
  }
  if (args.help) {
    console.log(usage());
    return 0;
  }

  const root = path.resolve(deps.root ?? args.root ?? ROOT);
  const linkedin = path.join(root, 'docs', 'linkedin');
  const log =
    deps.log ??
    ((message) => {
      console.log(message);
      appendLog(path.join(linkedin, 'auto_publish.log'), message);
    });
  const now = deps.now ?? new Date();

  let schedule;
  try {
    schedule = loadSchedule(path.join(linkedin, 'schedule.json'));
  } catch (error) {
    log(`ERRO ${args.lang}: ${error.message}`);
    console.error(`ERRO: ${error.message}`);
    return 2;
  }

  const window = schedule.windows[args.lang];
  const date = args.date ?? currentDateInZone(now, window.timezone);
  const stateFile = path.join(
    linkedin,
    args.lang === 'pt' ? 'published.pt.json' : 'published.json',
  );
  const otherFile = path.join(
    linkedin,
    args.lang === 'pt' ? 'published.json' : 'published.pt.json',
  );
  const state = readState(stateFile);
  const otherState = readState(otherFile);
  if (state.invalid || otherState.invalid) {
    log(`ERRO ${args.lang}: estado published*.json inválido`);
    console.error('ERRO: estado published*.json inválido');
    return 2;
  }

  const decision = evaluate({ schedule, lang: args.lang, date, state, otherState });
  if (decision.action === 'skip') {
    log(`skip ${args.lang} ${date}: ${decision.reason}`);
    return 0;
  }

  const publish = deps.runPublish ?? defaultRunPublish;
  const result = publish({ lang: args.lang, dryRun: args.dryRun, root });
  const header = `${args.dryRun ? 'dry-run' : 'publish'} ${args.lang} ${date}`;
  log(`${header}: status ${result.status}`);
  for (const line of `${result.stdout}${result.stderr}`.split(/\r?\n/)) {
    if (line.trim()) log(`  ${line}`);
  }
  return result.status;
}

module.exports = {
  DEFAULT_WINDOWS,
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
};

/* c8 ignore start */
if (require.main === module) {
  main(process.argv.slice(2)).then((code) => process.exit(code));
}
/* c8 ignore stop */

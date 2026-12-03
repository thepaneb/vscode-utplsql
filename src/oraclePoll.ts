// Poll do buffer de saída do utPLSQL (PRD-111).
//
// Extraído de `executeRunOracle` para ser testável com uma conexão fake. O
// roteamento por `output_id`/CDATA e o `run.appendOutput` ficam no callback
// `onText` do orquestrador.
import { setTimeout as delay } from 'node:timers/promises';

export interface PollConnection {
  execute(sql: string, binds?: Record<string, unknown>): Promise<{ rows?: unknown[] | null }>;
}

export interface PollOptions {
  conn: PollConnection;
  /** Prefixo já sanitizado (`UT3.` em shared install). */
  utSchema: string;
  /** Resolve `true` quando o `ut_runner.run` terminou ou o run foi cancelado. */
  done: Promise<boolean>;
  /** Recebe o texto e o `OUTPUT_ID` bruto de cada linha. */
  onText: (text: string, outputId: unknown) => void;
  onError?: (error: unknown) => void;
  intervalMs?: number;
}

/** Intervalo mínimo/máximo do poll adaptativo (RF2 da PRD-149). */
export const POLL_MIN_MS = 50;
export const POLL_MAX_MS = 500;

/** Próximo intervalo: texto novo reseta no base; silêncio dobra até o teto. */
export function nextPollInterval(
  current: number,
  hadText: boolean,
  base = POLL_MIN_MS,
  max = Math.max(POLL_MAX_MS, base),
): number {
  if (hadText) return Math.min(base, max);
  return Math.min(Math.max(current * 2, base), max);
}

/**
 * Consome `UT_OUTPUT_BUFFER_TMP` até `done`: a primeira consulta é imediata e o
 * intervalo adapta (50 → 100 → 200 → 400 → 500 ms) quando não chega texto.
 */
export async function pollOutputStream(options: PollOptions): Promise<void> {
  const base = options.intervalMs ?? POLL_MIN_MS;
  const max = Math.max(POLL_MAX_MS, base);
  let interval = base;
  let lastMsgId = 0;
  let finished = false;
  let queriedAfterDone = false;
  // Não deixa a promise de `done` sem handler; o flag é lido no loop.
  void options.done.then(
    () => {
      finished = true;
    },
    () => {
      finished = true;
    },
  );

  while (true) {
    if (finished && queriedAfterDone) break;
    if (finished) queriedAfterDone = true;

    let hadText = false;
    try {
      const rows = await options.conn.execute(
        `SELECT output_id, message_id, text, is_finished FROM ${options.utSchema}UT_OUTPUT_BUFFER_TMP WHERE message_id > :last ORDER BY message_id`,
        { last: lastMsgId },
      );

      for (const row of rows.rows ?? []) {
        const r = row as unknown as {
          OUTPUT_ID?: unknown;
          MESSAGE_ID: number;
          TEXT: string | null;
        };
        lastMsgId = r.MESSAGE_ID;
        if (!r.TEXT) continue;
        hadText = true;
        options.onText(r.TEXT, r.OUTPUT_ID);
      }
    } catch (error) {
      options.onError?.(error);
    }

    if (finished) continue;
    await Promise.race([options.done, delay(interval, false)]);
    interval = nextPollInterval(interval, hadText, base, max);
  }
}

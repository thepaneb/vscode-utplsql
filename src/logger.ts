import { maskConnection } from './redact';

/**
 * Log de diagnóstico gateado por `UTPLSQL_DEBUG=1` (PRD-66 RF1) e encaminhado
 * para um *sink* opcional — o `LogOutputChannel` `utPLSQL` (ver `extension.ts`).
 * Módulo puro (sem `vscode`); nunca lança e nunca deve receber credenciais.
 */
export type LogLevel = 'trace' | 'debug' | 'info' | 'warn' | 'error';
export type LogSink = (level: LogLevel, msg: string, ctx?: Record<string, unknown>) => void;

let sink: LogSink | undefined;
let traceEnabled = false;

/** Chaves cujo valor nunca deve chegar ao log (CodeQL #5 / issue #342). */
const SENSITIVE_KEY =
  /(password|passwd|pwd|secret|token|api[_-]?key|connection|wallet|credential|authorization)/i;
const MAX_REDACT_DEPTH = 4;

/**
 * Copia o contexto removendo/mascarando valores sensíveis. Não muta a entrada.
 * `connection` vira `user@host`; as demais chaves sensíveis viram `[REDACTED]`.
 * Protege contra ciclos e profundidade excessiva.
 */
function sanitizeValue(key: string, value: unknown, depth: number, seen: WeakSet<object>): unknown {
  if (value === null || value === undefined) return value;
  if (typeof value !== 'object') {
    if (typeof value !== 'string') return value;
    if (/connection/i.test(key)) return maskConnection(value);
    return SENSITIVE_KEY.test(key) ? '[REDACTED]' : value;
  }
  if (depth <= 0) return '[Truncated]';
  if (seen.has(value)) return '[Circular]';
  seen.add(value);
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue('', item, depth - 1, seen));
  }
  if (value instanceof Error) {
    return { name: value.name, message: value.message };
  }
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) {
    out[k] = sanitizeValue(k, v, depth - 1, seen);
  }
  return out;
}

/** Devolve uma cópia segura do contexto para log (nunca a referência original). */
export function redactLogContext(
  ctx?: Record<string, unknown>,
): Record<string, unknown> | undefined {
  if (!ctx) return undefined;
  return sanitizeValue('', ctx, MAX_REDACT_DEPTH, new WeakSet()) as Record<string, unknown>;
}

/** Liga/desliga o trace verboso por evento (`utplsql.trace`, PRD-102). */
export function setTraceEnabled(enabled: boolean): void {
  traceEnabled = enabled === true;
}

export function isTraceEnabled(): boolean {
  return traceEnabled;
}

/** Define o destino do log estruturado (LogOutputChannel). `undefined` limpa. */
export function setLogSink(next: LogSink | undefined): void {
  sink = next;
}

/** Formata a linha do log: mensagem + contexto JSON já redigido. */
export function formatLogLine(msg: string, ctx?: Record<string, unknown>): string {
  const safe = redactLogContext(ctx);
  if (!safe || Object.keys(safe).length === 0) return msg;
  try {
    return `${msg} ${JSON.stringify(safe)}`;
  } catch {
    // Contexto não serializável (circular): mantém só a mensagem.
    return msg;
  }
}

function emit(level: LogLevel, msg: string, ctx?: Record<string, unknown>): void {
  try {
    sink?.(level, msg, redactLogContext(ctx));
  } catch {
    /* nunca lança */
  }
}

function debugConsole(prefix: string, msg: string): void {
  console.debug(prefix, msg);
}

export const logger = {
  trace(msg: string, ctx?: Record<string, unknown>): void {
    if (!traceEnabled) return;
    if (process.env.UTPLSQL_DEBUG === '1') debugConsole('[utplsql][trace]', msg);
    emit('trace', msg, ctx);
  },
  debug(msg: string, ctx?: Record<string, unknown>): void {
    if (process.env.UTPLSQL_DEBUG === '1') debugConsole('[utplsql]', msg);
    emit('debug', msg, ctx);
  },
  info(msg: string, ctx?: Record<string, unknown>): void {
    emit('info', msg, ctx);
  },
  warn(msg: string, ctx?: Record<string, unknown>): void {
    console.warn('[utplsql]', msg);
    emit('warn', msg, ctx);
  },
  error(msg: string, ctx?: Record<string, unknown>): void {
    console.error('[utplsql]', msg);
    emit('error', msg, ctx);
  },
};

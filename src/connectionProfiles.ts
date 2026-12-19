import { randomUUID } from 'node:crypto';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import * as vscode from 'vscode';
import type { UtConfig } from './config';
import { invalidateConfigCache } from './configCache';
import { resolveLocale, t } from './i18n';
import { logger } from './logger';
import { maskConnection } from './redact';
import type { ConnectionProfile } from './types';

export { maskConnection };

/** Idioma efetivo sem importar `config.ts` (evita dependência circular). */
function profileLocale() {
  const setting = vscode.workspace.getConfiguration('utplsql').get<string>('language', 'auto');
  return resolveLocale(setting, vscode.env.language);
}

export function generateId(): string {
  return randomUUID();
}

export function findProfileById(
  profiles: ConnectionProfile[],
  id: string,
): ConnectionProfile | undefined {
  return profiles.find((p) => p.id === id);
}

const XML_ENTITY_RE = /&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi;
const XML_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
};

/** Decodifica as entidades usadas pelo `connections.xml` do SQL Developer. */
function decodeXmlEntities(value: string): string {
  return value.replace(XML_ENTITY_RE, (match, entity: string) => {
    if (entity[0] === '#') {
      const code =
        entity[1]?.toLowerCase() === 'x'
          ? Number.parseInt(entity.slice(2), 16)
          : Number.parseInt(entity.slice(1), 10);
      try {
        return Number.isFinite(code) ? String.fromCodePoint(code) : match;
      } catch {
        // Code point inválido: preserva a entidade crua.
        return match;
      }
    }
    return XML_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

function attr(attrs: string, name: string): string {
  return decodeXmlEntities(new RegExp(`\\b${name}="([^"]*)"`).exec(attrs)?.[1] ?? '');
}

/**
 * Parse do `connections.xml` do SQL Developer. Cada `<Reference>` vira um
 * perfil; malformado/inacessível → array vazio.
 */
export function parseSqlDevConnections(xml: string): ConnectionProfile[] {
  const profiles: ConnectionProfile[] = [];
  const refRe = /<Reference\b([^>]*)\/?>([\s\S]*?)<\/Reference>/g;
  for (const m of xml.matchAll(refRe)) {
    const attrs = m[1]!;
    const body = m[2]!;
    const name = attr(attrs, 'name');
    const userName = attr(attrs, 'userName');
    const password = attr(attrs, 'password') ?? '';
    if (!name || !userName) continue;

    const kv: Record<string, string> = {};
    const addrRe = /<StringRefAddr\s+addrType="([^"]+)">([\s\S]*?)<\/StringRefAddr>/g;
    for (const am of body.matchAll(addrRe)) {
      const key = am[1]!;
      kv[key] = decodeXmlEntities(am[2]!);
    }
    const host = kv.hostname ?? '';
    if (!host) continue;
    // A porta é opcional no XML; o listener padrão do Oracle é 1521.
    const port = kv.port?.trim() || '1521';
    const service = kv.serviceName ?? kv.sid ?? '';
    profiles.push({
      id: generateId(),
      name,
      connection: `${userName}${password ? `/${password}` : ''}@${host}:${port}/${service}`,
    });
  }
  return profiles;
}

/**
 * Localiza o `connections.xml` do SQL Developer sob um conjunto de diretórios
 * base (ex.: `~/.sqldeveloper` e `%APPDATA%/SQL Developer`). Procura apenas
 * subpastas `system*` — não varre o disco inteiro.
 */
export function findSqlDevConnectionsPath(baseDirs: string[]): string | undefined {
  for (const base of baseDirs) {
    let entries: string[];
    try {
      entries = fs.readdirSync(base);
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (!/^system/i.test(entry)) continue;
      const candidate = path.join(base, entry, 'o.jdeveloper.db.connection', 'connections.xml');
      try {
        if (fs.statSync(candidate).isFile()) return candidate;
      } catch {
        /* continua procurando */
      }
    }
  }
  return undefined;
}

export function getActiveProfile(): ConnectionProfile | undefined {
  const c = vscode.workspace.getConfiguration('utplsql');
  const id = c.get<string>('activeProfile', '');
  if (!id) return undefined;
  return findProfileById(c.get<ConnectionProfile[]>('profiles', []), id);
}

export function getAllProfiles(): ConnectionProfile[] {
  return vscode.workspace.getConfiguration('utplsql').get<ConnectionProfile[]>('profiles', []);
}

export async function saveProfiles(profiles: ConnectionProfile[]): Promise<void> {
  const sanitized: ConnectionProfile[] = [];
  for (const p of profiles) {
    const { connection, password } = splitPassword(p.connection);
    if (password) {
      rememberPassword(p.id, connection, password);
      await persistPassword(p.id, connection, password);
      sanitized.push({ ...p, connection });
    } else {
      sanitized.push(p);
    }
  }
  await vscode.workspace
    .getConfiguration('utplsql')
    .update('profiles', sanitized, vscode.ConfigurationTarget.Global);
  invalidateConfigCache();
}

// ── Senhas em SecretStorage (PRD-65 RF3 · vínculo PRD-81 RF3) ───────────

const SECRET_PREFIX = 'utplsql.profile.';
const WALLET_PREFIX = 'utplsql.wallet.';
let secretStorage: vscode.SecretStorage | undefined;

/**
 * Senha vinculada à conexão (PRD-81 RF3): só é reaproveitada se a `connection`
 * atual do perfil for a mesma com que foi gravada. Impede que um workspace
 * malicioso aponte o perfil para outro host e exfiltre a senha guardada.
 */
interface StoredPassword {
  /** `connection` **sem** senha (`user@//host:port/service`) usada ao gravar. */
  connection: string;
  password: string;
}

/** Senha da wallet vinculada à connection do perfil (PRD-137). */
interface StoredWalletPassword {
  connection: string;
  password: string;
}

/** id do perfil → senha vinculada (só entra aqui com o vínculo conferido). */
const passwordCache = new Map<string, StoredPassword>();

/** id do perfil → senha da wallet Oracle Cloud (thin) vinculada à connection — PRD-137. */
const walletCache = new Map<string, StoredWalletPassword>();

/**
 * Decodifica o segredo da wallet. Formato atual: JSON `{ connection, password }`
 * (PRD-137). Formato legado (PRD-82): string crua = senha sem vínculo.
 */
function parseStoredWalletPassword(raw: string | undefined): StoredWalletPassword | undefined {
  if (!raw) return undefined;
  try {
    const parsed = JSON.parse(raw) as Partial<StoredWalletPassword>;
    if (typeof parsed?.connection === 'string' && typeof parsed?.password === 'string') {
      return { connection: parsed.connection, password: parsed.password };
    }
  } catch {
    /* formato legado (string crua) */
  }
  return { connection: '', password: raw };
}

export function initSecretStorage(secrets: vscode.SecretStorage): void {
  secretStorage = secrets;
}

/**
 * Decodifica o segredo. Formato atual: JSON `{ connection, password }`.
 * Formato legado (PRD-65): string crua = senha sem vínculo → `connection: ''`.
 * Nunca lança; JSON inesperado é tratado como legado.
 */
function parseStoredPassword(raw: string | undefined): StoredPassword | undefined {
  if (!raw) return undefined;
  try {
    const parsed = JSON.parse(raw) as Partial<StoredPassword>;
    if (typeof parsed?.connection === 'string' && typeof parsed?.password === 'string') {
      return { connection: parsed.connection, password: parsed.password };
    }
  } catch {
    /* formato legado (string crua) */
  }
  return { connection: '', password: raw };
}

/**
 * Carrega as senhas persistidas no SecretStorage para o cache em memória.
 * Deve rodar após `initSecretStorage` (ex.: na ativação) para que os perfis
 * continuem utilizáveis depois de recarregar a janela (PRD-65 RF3).
 *
 * Vínculo (PRD-81 RF3): senha de outra conexão é **descartada**; senha legada
 * (sem vínculo) é adotada para a conexão atual e regravada no formato novo.
 */
export async function hydrateProfilePasswords(): Promise<void> {
  if (!secretStorage) return;
  const secrets = secretStorage;
  // Um perfil com SecretStorage indisponível não pode impedir a hidratação
  // dos demais (e o refresh inicial que depende desta promise).
  const results = await Promise.allSettled(
    getAllProfiles().map(async (p) => {
      const walletKey = `${WALLET_PREFIX}${p.id}`;
      const wallet = parseStoredWalletPassword(await secrets.get(walletKey));
      if (wallet) {
        if (wallet.connection === p.connection) {
          walletCache.set(p.id, wallet);
        } else if (!wallet.connection) {
          const bound: StoredWalletPassword = {
            connection: p.connection,
            password: wallet.password,
          };
          walletCache.set(p.id, bound);
          await secrets.store(walletKey, JSON.stringify(bound));
        } else {
          walletCache.delete(p.id);
          await secrets.delete(walletKey);
          logger.warn(
            'utplsql: senha da wallet descartada — a conexão do perfil mudou desde que foi salva',
          );
        }
      }

      const key = `${SECRET_PREFIX}${p.id}`;
      const stored = parseStoredPassword(await secrets.get(key));
      if (!stored) return;
      if (stored.connection === p.connection) {
        passwordCache.set(p.id, stored);
      } else if (!stored.connection) {
        const bound: StoredPassword = { connection: p.connection, password: stored.password };
        passwordCache.set(p.id, bound);
        await secrets.store(key, JSON.stringify(bound));
      } else {
        await secrets.delete(key);
        logger.warn('utplsql: senha de perfil descartada — a conexão mudou desde que foi salva');
      }
    }),
  );
  for (const result of results) {
    if (result.status === 'rejected') {
      logger.warn('hydrateProfilePasswords: falha ao ler o SecretStorage', {
        error: String(result.reason),
      });
    }
  }
  invalidateConfigCache();
}

/** `user/pass@host` → `{ connection: 'user@host', password: 'pass' }`. */
export function splitPassword(conn: string): { connection: string; password: string } {
  const at = conn.lastIndexOf('@');
  if (at < 0) return { connection: conn, password: '' };
  const cred = conn.slice(0, at);
  const slash = cred.indexOf('/');
  if (slash < 0) return { connection: conn, password: '' };
  return {
    connection: `${cred.slice(0, slash)}${conn.slice(at)}`,
    password: cred.slice(slash + 1),
  };
}

function rememberPassword(id: string, connection: string, password: string): void {
  passwordCache.set(id, { connection, password });
}

async function persistPassword(id: string, connection: string, password: string): Promise<void> {
  if (secretStorage) {
    const payload: StoredPassword = { connection, password };
    await secretStorage.store(`${SECRET_PREFIX}${id}`, JSON.stringify(payload));
  }
}

/**
 * Recompõe a connection do perfil com a senha do cache **quando o vínculo
 * bate** (a conexão salva junto com a senha é a conexão atual do perfil).
 * Perfil legado com senha inline é retornado como está.
 */
export function getProfileConnection(profile: ConnectionProfile): string {
  const at = profile.connection.lastIndexOf('@');
  if (at < 0) return profile.connection;
  const cred = profile.connection.slice(0, at);
  if (cred.includes('/')) return profile.connection; // legado com senha inline
  const stored = passwordCache.get(profile.id);
  if (!stored || stored.connection !== profile.connection) return profile.connection;
  return `${cred}/${stored.password}${profile.connection.slice(at)}`;
}

/**
 * Migra perfis legados (senha em texto puro) para o SecretStorage e reescreve
 * `utplsql.profiles` sem a senha. Idempotente.
 */
export async function migrateLegacyProfiles(): Promise<void> {
  const profiles = getAllProfiles();
  const next: ConnectionProfile[] = [];
  let changed = false;
  for (const p of profiles) {
    const { connection, password } = splitPassword(p.connection);
    if (password) {
      rememberPassword(p.id, connection, password);
      await persistPassword(p.id, connection, password);
      next.push({ ...p, connection });
      changed = true;
    } else {
      next.push(p);
    }
  }
  if (changed) await saveProfiles(next);
}

// ── Senha da wallet Oracle Cloud (PRD-82 RF4) ──────────────────────────

/** Senha da wallet do perfil, apenas quando vinculada à `connection` atual. */
export function getWalletPassword(profileId: string, connection: string): string | undefined {
  const stored = walletCache.get(profileId);
  if (!stored) return undefined;
  if (stored.connection === connection) return stored.password;
  walletCache.delete(profileId);
  return undefined;
}

/** Grava a senha da wallet no cache e no SecretStorage (`utplsql.wallet.<id>`). */
export async function setWalletPassword(
  profileId: string,
  connection: string,
  password: string,
): Promise<void> {
  const stored: StoredWalletPassword = { connection, password };
  walletCache.set(profileId, stored);
  if (secretStorage)
    await secretStorage.store(`${WALLET_PREFIX}${profileId}`, JSON.stringify(stored));
  invalidateConfigCache();
}

/** Remove a senha da wallet do cache e do SecretStorage. */
export async function clearWalletPassword(profileId: string): Promise<void> {
  walletCache.delete(profileId);
  if (secretStorage) await secretStorage.delete(`${WALLET_PREFIX}${profileId}`);
  invalidateConfigCache();
}

export async function setActiveProfile(id: string | undefined): Promise<void> {
  await vscode.workspace
    .getConfiguration('utplsql')
    .update('activeProfile', id ?? '', vscode.ConfigurationTarget.Global);
  invalidateConfigCache();
}

export function activeProfileName(): string | undefined {
  return getActiveProfile()?.name;
}

/**
 * Merge do perfil ativo sobre a configuração global: campos do perfil
 * sobrescrevem; os demais herdam do global. Sem perfil → global intacto.
 */
export function mergeProfileConfig(global: UtConfig, profile?: ConnectionProfile): UtConfig {
  if (!profile) return global;
  return {
    ...global,
    sourcePath: profile.sourcePath || global.sourcePath,
    coverageOwner: profile.coverageOwner || global.coverageOwner,
    includePatterns: profile.includePatterns ?? global.includePatterns,
    walletLocation: profile.walletLocation ?? global.walletLocation,
    walletPassword: getWalletPassword(profile.id, profile.connection) ?? global.walletPassword,
  };
}

/**
 * QuickPick de perfis. Exibe `description` no `detail` (com charset ao lado
 * quando diferente de `utf8`) e a conexão mascarada na `description`.
 */
export async function selectProfile(
  profiles: ConnectionProfile[],
): Promise<ConnectionProfile | undefined> {
  const locale = profileLocale();
  const items = profiles.map((p) => {
    const charsetSuffix = p.charset && p.charset !== 'utf8' ? ` • ${p.charset}` : '';
    const detail = [p.description, p.isDefault ? t(locale, 'profile.isDefault') : undefined]
      .filter(Boolean)
      .join(' • ');
    return {
      label: p.name,
      description: `${maskConnection(p.connection)}${charsetSuffix}`,
      detail: detail || undefined,
      profile: p,
    };
  });
  const selected = await vscode.window.showQuickPick(items, {
    placeHolder: t(locale, 'profile.selectPlaceholder'),
    matchOnDescription: true,
  });
  return selected?.profile;
}

/**
 * Picker obrigatório pós-invocação (PRD-62): se não houver perfis, oferece
 * criar/importar (reusa os comandos existentes) ou cancela com aviso.
 * Retorna o perfil escolhido ou `undefined` quando cancelado/sem perfis.
 */
export async function pickProfileOrGuide(): Promise<ConnectionProfile | undefined> {
  const profiles = getAllProfiles();
  if (profiles.length > 0) return selectProfile(profiles);
  const locale = profileLocale();
  const choice = await vscode.window.showWarningMessage(
    t(locale, 'ext.profile.guide.none'),
    t(locale, 'ext.profile.guide.new'),
    t(locale, 'ext.profile.guide.import'),
  );
  if (choice === t(locale, 'ext.profile.guide.new')) {
    await vscode.commands.executeCommand('utplsql.newProfile');
  } else if (choice === t(locale, 'ext.profile.guide.import')) {
    await vscode.commands.executeCommand('utplsql.importSqlDevConnections');
  }
  const retry = getAllProfiles();
  if (retry.length === 0) return undefined;
  return selectProfile(retry);
}

/** Importa conexões do SQL Developer; vazio se o XML não for encontrado. */
export async function importFromSqlDeveloper(): Promise<ConnectionProfile[]> {
  const baseDirs: string[] = [];
  const home = os.homedir();
  if (home) baseDirs.push(path.join(home, '.sqldeveloper'));
  const appdata = process.env.APPDATA;
  if (appdata) baseDirs.push(path.join(appdata, 'SQL Developer'));
  const connPath = findSqlDevConnectionsPath(baseDirs);
  if (!connPath) return [];
  const xml = fs.readFileSync(connPath, 'utf-8');
  return parseSqlDevConnections(xml);
}

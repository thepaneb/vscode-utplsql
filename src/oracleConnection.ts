import * as path from 'node:path';
import { getExtensionLocale } from './config';
import { t } from './i18n';
import { logger } from './logger';
import { maskConnection } from './redact';
import {
  looksLikeTnsAlias,
  readTnsnamesFile,
  resolveTnsAlias,
  TNSNAMES_FILENAME,
} from './tnsnames';

/** Versão mínima do utPLSQL exigida pela extensão (PRD-68 RF4). */
export const UTPLSQL_MIN_VERSION = '3.1.0';

/** Comparação semver simplificada (major.minor.patch); tolera prefixo `v`. */
export function semverLt(a: string, b: string): boolean {
  const pa = a.replace(/^v/, '').split('.');
  const pb = b.replace(/^v/, '').split('.');
  for (let i = 0; i < 3; i++) {
    const x = Number.parseInt(pa[i] ?? '0', 10) || 0;
    const y = Number.parseInt(pb[i] ?? '0', 10) || 0;
    if (x !== y) return x < y;
  }
  return false;
}

export function parseConnString(connStr: string): {
  user: string;
  password: string;
  connectionString: string;
} {
  // Split no último '@' e no primeiro '/' das credenciais, para aceitar
  // senhas contendo '/' ou '@'. O connectString é entregue ao oracledb
  // inalterado (Easy Connect, TNS alias, SID…).
  const at = connStr.lastIndexOf('@');
  const cred = at >= 0 ? connStr.slice(0, at) : connStr;
  const connectionString = at >= 0 ? connStr.slice(at + 1) : '';
  const slash = cred.indexOf('/');
  const user = slash >= 0 ? cred.slice(0, slash) : cred;
  const password = slash >= 0 ? cred.slice(slash + 1) : '';
  if (!user || !connectionString) {
    // Nunca ecoar a connection crua: ela contém a senha (CWE-532).
    throw new Error(
      t(getExtensionLocale(), 'oracleRunner.badConnFormat', { conn: maskConnection(connStr) }),
    );
  }
  return { user, password, connectionString };
}

/**
 * Usuário (login) da connection string, em maiúsculas, ou `undefined` se o
 * formato for inválido. Tolera connection sem senha (`user@host/service`) —
 * o que `connStr.split('/')[0]` não faz.
 */
export function connectionUser(connection: string): string | undefined {
  try {
    return parseConnString(connection).user.toUpperCase() || undefined;
  } catch {
    // Formato inválido: o chamador decide como reportar (não há usuário).
    return undefined;
  }
}

/**
 * Resolve o `connectString` para o driver (PRD-82 RF3): se for um alias TNS e
 * houver `tnsAdminPath` resolvido, devolve o descriptor lido do `tnsnames.ora`;
 * caso contrário devolve o valor original (Easy Connect/TNS opaco inalterado).
 * Nunca lança: `tnsnames.ora` ausente/ilegível mantém o valor original.
 */
export function resolveConnectString(connectString: string, tnsAdminPath: string): string {
  if (!tnsAdminPath || !looksLikeTnsAlias(connectString)) return connectString;
  const file = path.join(tnsAdminPath, TNSNAMES_FILENAME);
  const content = readTnsnamesFile(file);
  if (content === undefined) {
    logger.debug('resolveConnectString: tnsnames.ora inacessível', { file });
    return connectString;
  }
  return resolveTnsAlias(content, connectString) ?? connectString;
}

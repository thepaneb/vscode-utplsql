// Módulo type-only (PRD-116 RNF3): sem comportamento de runtime; isento de teste direto.
import type * as vscode from 'vscode';

export type ItemMeta =
  | {
      kind: 'suite';
      packageName: string;
      uri: vscode.Uri;
      folder: vscode.WorkspaceFolder;
      /** Schema do modo `schema`; entra no id para não colidir entre owners. */
      schema?: string;
      tags?: string[];
    }
  | {
      kind: 'test';
      packageName: string;
      procName: string;
      description: string;
      uri: vscode.Uri;
      folder: vscode.WorkspaceFolder;
      /** Schema do modo `schema`; entra no id para não colidir entre owners. */
      schema?: string;
      tags?: string[];
    };

/** Encoding para ler/decodificar arquivos de script (PRD-62). */
export type ProfileCharset = 'utf8' | 'latin1' | 'win1252';

/** Perfil de conexão Oracle salvo em `utplsql.profiles`. */
export interface ConnectionProfile {
  id: string;
  name: string;
  /** `usuario@//host:port/service` — sem senha; a senha fica no SecretStorage. */
  connection: string;
  /** Descrição amigável exibida no picker de conexão (PRD-62). */
  description?: string;
  /** Encoding dos scripts; ausente = `utf8` (PRD-62). */
  charset?: ProfileCharset;
  sourcePath?: string;
  coverageOwner?: string;
  includePatterns?: string[];
  /** Localização da wallet Oracle Cloud (thin) — PRD-82. */
  walletLocation?: string;
  isDefault?: boolean;
  lastUsed?: string;
}

import { base64url } from "jose";
import { readAuthCookie } from "./auth-cookies";

interface AccountStatement {
  bind(...values: (string | number | null)[]): AccountStatement;
  first<T>(): Promise<T | null>;
  run(): Promise<unknown>;
}

export interface AccountDatabase {
  prepare(sql: string): AccountStatement;
}

export interface AccountProfile {
  id: string;
  email: string | null;
}

export const accountSessionCookie = "__Host-gramapedia-session";
export const sessionDuration = 8 * 60 * 60;

function nowSeconds() {
  return Math.floor(Date.now() / 1000);
}

async function hashToken(token: string) {
  return base64url.encode(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token))));
}

export async function getAccountSession(request: Request, database: AccountDatabase): Promise<AccountProfile | null> {
  const token = readAuthCookie(request, accountSessionCookie);
  if (!token || !/^[\w-]{43}$/.test(token)) return null;
  return database.prepare(
    "SELECT accounts.id, accounts.email FROM account_sessions JOIN accounts ON accounts.id = account_sessions.account_id WHERE token_hash = ? AND expires_at > ?",
  ).bind(await hashToken(token), nowSeconds()).first<AccountProfile>();
}

export async function revokeAccountSession(request: Request, database: AccountDatabase) {
  const token = readAuthCookie(request, accountSessionCookie);
  if (token && /^[\w-]{43}$/.test(token)) {
    await database.prepare("DELETE FROM account_sessions WHERE token_hash = ?").bind(await hashToken(token)).run();
  }
}

export async function createAccountSession(
  database: AccountDatabase,
  identity: { issuer: string; subject: string; email: string | null },
) {
  const now = nowSeconds();
  const account = await database.prepare(
    "INSERT INTO accounts (id, issuer, subject, email, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT (issuer, subject) DO UPDATE SET email = excluded.email RETURNING id",
  ).bind(crypto.randomUUID(), identity.issuer, identity.subject, identity.email, now).first<{ id: string }>();
  if (!account) throw new Error("Account was not returned after upsert");

  await database.prepare("DELETE FROM account_sessions WHERE expires_at <= ?").bind(now).run();
  const token = base64url.encode(crypto.getRandomValues(new Uint8Array(32)));
  await database.prepare("INSERT INTO account_sessions (token_hash, account_id, expires_at) VALUES (?, ?, ?)")
    .bind(await hashToken(token), account.id, now + sessionDuration).run();
  return token;
}

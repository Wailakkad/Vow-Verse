import crypto from 'node:crypto';
import { NextFunction, Request, Response } from 'express';

export const SESSION_COOKIE_NAME = 'vv_admin_session';
export const SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 hours

// Use env SESSION_SECRET when configured; otherwise generate an ephemeral per-process secret
const runtimeFallbackSecret = crypto.randomBytes(32);

function getSessionSigningKey(): Buffer {
  const configured = (process.env.SESSION_SECRET ?? '').trim();
  if (configured.length > 0) {
    return crypto.createHash('sha256').update(configured).digest();
  }
  return runtimeFallbackSecret;
}

export function isAdminAuthConfigured(): boolean {
  const user = (process.env.ADMIN_USERNAME ?? '').trim();
  const pass = process.env.ADMIN_PASSWORD ?? '';
  return user.length > 0 && pass.length > 0;
}

function timingSafeTextEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const expectedUser = (process.env.ADMIN_USERNAME ?? '').trim();
  const expectedPass = process.env.ADMIN_PASSWORD ?? '';
  if (!expectedUser || !expectedPass) return false;

  const userOk = timingSafeTextEqual(username.trim(), expectedUser);
  const passOk = timingSafeTextEqual(password, expectedPass);
  return userOk && passOk;
}

interface SessionPayload {
  u: string; // username
  exp: number; // unix epoch seconds
  iat: number; // issued at seconds
}

function signToken(encodedPayload: string): string {
  return crypto
    .createHmac('sha256', getSessionSigningKey())
    .update(encodedPayload)
    .digest('base64url');
}

export function createSessionToken(username: string): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    u: username,
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = signToken(encoded);
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = signToken(encoded);
  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as Partial<SessionPayload>;
    const nowSec = Math.floor(Date.now() / 1000);
    if (
      typeof parsed.u !== 'string' ||
      typeof parsed.exp !== 'number' ||
      typeof parsed.iat !== 'number' ||
      parsed.exp <= nowSec
    ) {
      return null;
    }
    return { u: parsed.u, iat: parsed.iat, exp: parsed.exp };
  } catch {
    return null;
  }
}

export function readCookie(req: Request, name: string): string | undefined {
  const raw = req.headers.cookie;
  if (!raw) return undefined;
  const pairs = raw.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(pair.slice(idx + 1).trim());
    }
  }
  return undefined;
}

export function setSessionCookie(res: Response, token: string): void {
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=${SESSION_TTL_SECONDS}`,
  );
}

export function clearSessionCookie(res: Response): void {
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=0`,
  );
}

/** Verifies same-origin or explicit X-Requested-With header on cookie-authenticated mutations. */
export function verifyMutationOrigin(req: Request): boolean {
  const xrw = req.get('x-requested-with');
  const origin = req.get('origin');

  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      const forwardedHost = (req.get('x-forwarded-host') ?? '').split(',')[0]?.trim().toLowerCase();
      const host = (req.get('host') ?? '').toLowerCase();
      return (forwardedHost && originHost === forwardedHost) || (host !== '' && originHost === host);
    } catch {
      return false;
    }
  }

  return Boolean(xrw && xrw.toLowerCase() === 'xmlhttprequest');
}

export interface AuthedRequest extends Request {
  adminUser?: string;
}

export function requireAdminAuth(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
): void {
  const token = readCookie(req, SESSION_COOKIE_NAME);
  const session = verifySessionToken(token);
  if (!session) {
    res.status(401).json({ ok: false, error: 'Authentication required.' });
    return;
  }
  req.adminUser = session.u;
  next();
}

import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'mendly_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const FAILED_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;

const failedLoginBuckets = new Map<string, number[]>();

function hashIp(ip: string): string {
  return createHash('sha256').update(ip || 'unknown').digest('hex');
}

export function isAdminLoginRateLimited(ip: string): boolean {
  const key = hashIp(ip);
  const cutoff = Date.now() - FAILED_WINDOW_MS;
  const active = (failedLoginBuckets.get(key) ?? []).filter((ts) => ts > cutoff);
  if (active.length === 0) {
    failedLoginBuckets.delete(key);
    return false;
  }
  failedLoginBuckets.set(key, active);
  return active.length >= MAX_FAILED_ATTEMPTS;
}

export function recordFailedAdminLogin(ip: string): void {
  const key = hashIp(ip);
  const cutoff = Date.now() - FAILED_WINDOW_MS;
  const active = (failedLoginBuckets.get(key) ?? []).filter((ts) => ts > cutoff);
  active.push(Date.now());
  failedLoginBuckets.set(key, active);

  if (failedLoginBuckets.size > 2000) {
    for (const [bucketKey, timestamps] of failedLoginBuckets.entries()) {
      const remaining = timestamps.filter((ts) => ts > cutoff);
      if (remaining.length === 0) {
        failedLoginBuckets.delete(bucketKey);
      } else {
        failedLoginBuckets.set(bucketKey, remaining);
      }
    }
  }
}

export function clearFailedAdminLogins(ip: string): void {
  failedLoginBuckets.delete(hashIp(ip));
}

function getAdminPassword(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.trim().length === 0) {
    console.error('Missing env var: ADMIN_PASSWORD');
    return null;
  }
  return password;
}

function getSigningKey(): Buffer | null {
  const explicitSecret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicitSecret && explicitSecret.length >= 16) {
    return createHash('sha256').update(explicitSecret).digest();
  }
  const password = getAdminPassword();
  if (!password) {
    return null;
  }
  return createHmac('sha256', 'mendly-admin-session-v1').update(password).digest();
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword();
  if (!expected) {
    return false;
  }
  const candidateDigest = createHash('sha256').update(candidate).digest();
  const expectedDigest = createHash('sha256').update(expected).digest();
  return timingSafeEqual(candidateDigest, expectedDigest);
}

function signSessionToken(signingKey: Buffer): string {
  const payload = {
    exp: Date.now() + SESSION_TTL_SECONDS * 1000,
    nonce: randomBytes(16).toString('hex'),
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = createHmac('sha256', signingKey)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function verifySessionToken(token: string, signingKey: Buffer): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) return false;

  const expectedSig = createHmac('sha256', signingKey)
    .update(encodedPayload)
    .digest('base64url');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  if (!timingSafeEqual(providedBuf, expectedBuf)) {
    return false;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    ) as { exp?: unknown };
    return typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export async function setAdminSessionCookie(): Promise<boolean> {
  const signingKey = getSigningKey();
  if (!signingKey) return false;

  const token = signSessionToken(signingKey);
  const store = await cookies();
  store.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });
  return true;
}

export async function clearAdminSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const signingKey = getSigningKey();
  if (!signingKey) return false;

  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;

  return verifySessionToken(token, signingKey);
}
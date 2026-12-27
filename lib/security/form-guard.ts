import { createHash } from 'node:crypto';

interface Bucket {
  timestamps: number[];
}

const buckets = new Map<string, Bucket>();

export function hashIdentifier(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

export function checkSlidingRateLimit(
  scope: string,
  identifier: string,
  maxAttempts: number,
  windowMs: number,
): boolean {
  const key = `${scope}:${hashIdentifier(identifier || 'unknown')}`;
  const now = Date.now();
  const cutoff = now - windowMs;
  const existing = buckets.get(key)?.timestamps ?? [];
  const active = existing.filter((ts) => ts > cutoff);

  if (active.length >= maxAttempts) {
    buckets.set(key, { timestamps: active });
    return false;
  }

  active.push(now);
  buckets.set(key, { timestamps: active });

  if (buckets.size > 5000) {
    for (const [bucketKey, entry] of buckets.entries()) {
      const remaining = entry.timestamps.filter((ts) => ts > cutoff);
      if (remaining.length === 0) {
        buckets.delete(bucketKey);
      } else {
        buckets.set(bucketKey, { timestamps: remaining });
      }
    }
  }

  return true;
}

export function resetRateLimitsForTests() {
  buckets.clear();
}

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string | null,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret || secret.includes('[')) {
    return false;
  }
  if (!token || token.trim().length === 0) {
    return false;
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: token.trim(),
    });
    if (remoteIp) {
      body.set('remoteip', remoteIp);
    }

    const res = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      },
    );

    if (!res.ok) {
      return false;
    }

    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    console.error('turnstile_verify_error');
    return false;
  }
}

export function extractClientIp(headerLookup: (name: string) => string | null): string | null {
  const forwardedFor = headerLookup('x-forwarded-for');
  const firstForwarded = forwardedFor?.split(',')[0]?.trim();
  if (firstForwarded) return firstForwarded;
  return headerLookup('x-real-ip')?.trim() || null;
}

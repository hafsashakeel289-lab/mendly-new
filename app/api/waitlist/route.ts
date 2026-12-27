import { NextRequest, NextResponse } from 'next/server';
import { homeContent } from '@/content/home';
import { createSupabaseWaitlistClient } from '@/lib/supabase/admin';
import { waitlistSchema } from '@/lib/validation/waitlist';
import type { WaitlistApiResponse } from '@/types/waitlist';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipBuckets.size > 500) {
    for (const [key, entry] of ipBuckets.entries()) {
      if (entry.resetAt <= now) {
        ipBuckets.delete(key);
      }
    }
  }

  const current = ipBuckets.get(ip);
  if (!current || current.resetAt <= now) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  current.count += 1;
  return current.count > RATE_MAX_REQUESTS;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    const response: WaitlistApiResponse = {
      ok: false,
      code: 'RATE_LIMITED',
      message: 'Too many requests. Please wait a few minutes and try again.',
    };
    return NextResponse.json(response, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    const response: WaitlistApiResponse = {
      ok: false,
      code: 'VALIDATION_ERROR',
      message: 'Invalid request body. Please check your details and try again.',
    };
    return NextResponse.json(response, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: WaitlistApiResponse['fieldErrors'] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string') {
        const typedKey = key as keyof NonNullable<WaitlistApiResponse['fieldErrors']>;
        fieldErrors[typedKey] = fieldErrors[typedKey] ?? [];
        fieldErrors[typedKey]!.push(issue.message);
      }
    }

    const response: WaitlistApiResponse = {
      ok: false,
      code: 'VALIDATION_ERROR',
      message: 'Please review the highlighted fields and try again.',
      fieldErrors,
    };
    return NextResponse.json(response, { status: 400 });
  }

  // Silently accept honeypot submissions without storing spam.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    const response: WaitlistApiResponse = {
      ok: true,
      message: homeContent.waitlist.successBody,
    };
    return NextResponse.json(response, { status: 200 });
  }

  const supabase = createSupabaseWaitlistClient();
  if (!supabase) {
    const response: WaitlistApiResponse = {
      ok: false,
      code: 'NOT_CONFIGURED',
      message: homeContent.waitlist.notConfiguredNote,
    };
    return NextResponse.json(response, { status: 503 });
  }

  const { error } = await supabase.from('waitlist_signups').insert({
    full_name: parsed.data.fullName,
    email: parsed.data.email,
    channel: parsed.data.channel,
    market: parsed.data.market || null,
    note: parsed.data.note || null,
  });

  if (error) {
    if (error.code === '23505') {
      const response: WaitlistApiResponse = {
        ok: true,
        code: 'DUPLICATE',
        message: 'This email is already on the Mendly waitlist.',
      };
      return NextResponse.json(response, { status: 200 });
    }

    const response: WaitlistApiResponse = {
      ok: false,
      code: 'SERVER_ERROR',
      message: 'We could not save your signup right now. Please try again shortly.',
    };
    return NextResponse.json(response, { status: 500 });
  }

  const response: WaitlistApiResponse = {
    ok: true,
    message: homeContent.waitlist.successBody,
  };
  return NextResponse.json(response, { status: 201 });
}

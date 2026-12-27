'use server';

import { headers } from 'next/headers';
import { contactPageContent } from '@/content/pages';
import { reportError } from '@/lib/error-reporting';
import {
  checkSlidingRateLimit,
  extractClientIp,
  verifyTurnstileToken,
} from '@/lib/security/form-guard';
import { createSupabaseTrialAdminClient } from '@/lib/supabase/admin';
import {
  contactSchema,
  type ContactFormValues,
} from '@/lib/validation/contact';

export type SubmitContactResult =
  | { ok: true }
  | {
      ok: false;
      code: 'validation' | 'verification' | 'rate_limit' | 'server';
      message: string;
      fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
    };

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;

export async function submitContactMessage(
  rawInput: ContactFormValues,
): Promise<SubmitContactResult> {
  const parsed = contactSchema.safeParse(rawInput);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ContactFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactFormValues | undefined;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      ok: false,
      code: 'validation',
      message: contactPageContent.errorMessage,
      fieldErrors,
    };
  }

  const data = parsed.data;

  // Silently accept honeypot submissions without writing spam.
  if (data.companyWebsite && data.companyWebsite.trim().length > 0) {
    return { ok: true };
  }

  const headerStore = await headers();
  const rawIp = extractClientIp((name) => headerStore.get(name));

  if (!checkSlidingRateLimit('contact', rawIp ?? 'unknown', RATE_LIMIT_MAX_ATTEMPTS, RATE_LIMIT_WINDOW_MS)) {
    return {
      ok: false,
      code: 'rate_limit',
      message: contactPageContent.rateLimitMessage,
    };
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (turnstileSecret && !turnstileSecret.includes('[')) {
    const ok = await verifyTurnstileToken(data.turnstileToken, rawIp);
    if (!ok) {
      return {
        ok: false,
        code: 'verification',
        message: contactPageContent.verificationMissing,
      };
    }
  }

  const supabase = createSupabaseTrialAdminClient();
  if (!supabase) {
    await reportError({
      scope: 'contact_submit',
      message: 'supabase_contact_client_unconfigured',
    });
    return {
      ok: false,
      code: 'server',
      message: contactPageContent.errorMessage,
    };
  }

  const { error } = await supabase.from('contact_messages').insert({
    name: data.name,
    email: data.email,
    topic: data.topic,
    message: data.message,
    source: 'contact_page',
    status: 'new',
  });

  if (error) {
    await reportError({
      scope: 'contact_submit',
      message: `contact_insert_failed:${error.code || 'unknown'}`,
    });
    return {
      ok: false,
      code: 'server',
      message: contactPageContent.errorMessage,
    };
  }

  return { ok: true };
}

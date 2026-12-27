'use server';

import { headers } from 'next/headers';
import { startContent } from '@/content/start';
import { sendTrialLeadEmails } from '@/lib/email/resend';
import {
  checkSlidingRateLimit,
  extractClientIp,
  verifyTurnstileToken,
} from '@/lib/security/form-guard';
import { createSupabaseTrialAdminClient } from '@/lib/supabase/admin';
import {
  isValidSafeHttpUrl,
  normalizeUsPhoneE164,
  sanitizeUtm,
  trialLeadSchema,
  type TrialLeadFormValues,
} from '@/lib/validation/trial-lead';

export type SubmitTrialLeadResult =
  | { ok: true; bookingUrl: string | null }
  | {
      ok: false;
      code: 'validation' | 'verification' | 'rate_limit' | 'server';
      message: string;
      fieldErrors?: Partial<Record<keyof TrialLeadFormValues, string>>;
    };

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;

export async function submitTrialLead(
  rawInput: TrialLeadFormValues,
): Promise<SubmitTrialLeadResult> {
  const safeBookingUrlRaw = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  const bookingUrl = isValidSafeHttpUrl(safeBookingUrlRaw)
    ? safeBookingUrlRaw
    : null;

  const parsed = trialLeadSchema.safeParse(rawInput);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof TrialLeadFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof TrialLeadFormValues | undefined;
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return {
      ok: false,
      code: 'validation',
      message: startContent.errorMessage,
      fieldErrors,
    };
  }

  const data = parsed.data;

  // Honeypot: quietly return success without persisting or emailing.
  if (data.companyWebsite && data.companyWebsite.trim().length > 0) {
    return { ok: true, bookingUrl };
  }

  const headerStore = await headers();
  const rawIp = extractClientIp((name) => headerStore.get(name));

  if (!checkSlidingRateLimit('trial', rawIp ?? 'unknown', RATE_LIMIT_MAX_ATTEMPTS, RATE_LIMIT_WINDOW_MS)) {
    return {
      ok: false,
      code: 'rate_limit',
      message: startContent.rateLimitMessage,
    };
  }

  const turnstileOk = await verifyTurnstileToken(data.turnstileToken, rawIp);
  if (!turnstileOk) {
    return {
      ok: false,
      code: 'verification',
      message: startContent.verificationMissing,
    };
  }

  const normalizedPhone = normalizeUsPhoneE164(data.phone);
  if (!normalizedPhone) {
    return {
      ok: false,
      code: 'validation',
      message: startContent.errorMessage,
      fieldErrors: { phone: startContent.validation.phoneInvalid },
    };
  }

  const supabase = createSupabaseTrialAdminClient();
  if (!supabase) {
    console.error('supabase_trial_client_unconfigured');
    return {
      ok: false,
      code: 'server',
      message: startContent.errorMessage,
    };
  }

  const consentAt = data.smsConsent ? new Date().toISOString() : null;
  const consentText = data.smsConsent ? startContent.smsConsentText : null;

  const { error } = await supabase.from('trial_leads').insert({
    name: data.name,
    email: data.email,
    phone: normalizedPhone,
    state: data.state,
    business_type: data.businessType,
    plan: data.plan,
    chat_app: data.chatApp,
    sms_consent: data.smsConsent,
    consent_text: consentText,
    consent_at: consentAt,
    source: 'start_page',
    utm_source: sanitizeUtm(data.utmSource),
    utm_medium: sanitizeUtm(data.utmMedium),
    utm_campaign: sanitizeUtm(data.utmCampaign),
    status: 'new',
  });

  if (error) {
    // Duplicate email (unique lowercase index): respond politely with the same
    // success state without revealing whether the address already exists.
    if (error.code === '23505') {
      return { ok: true, bookingUrl };
    }
    console.error('trial_lead_insert_failed', error.code || 'unknown');
    return {
      ok: false,
      code: 'server',
      message: startContent.errorMessage,
    };
  }

  // Send confirmation & optional internal alert. Email failures never lose the lead.
  try {
    await sendTrialLeadEmails({
      name: data.name,
      email: data.email,
      state: data.state,
      businessType: data.businessType,
      plan: data.plan,
      chatApp: data.chatApp,
      smsConsent: data.smsConsent,
    });
  } catch {
    console.error('trial_lead_email_dispatch_error');
  }

  return { ok: true, bookingUrl };
}

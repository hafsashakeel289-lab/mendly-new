import { z } from 'zod';
import { startContent, US_STATES } from '@/content/start';

const STATE_CODES = new Set(US_STATES.map((s) => s.code));
const v = startContent.validation;

export function extractUsPhoneDigits(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('1')) {
    return digits.slice(1);
  }
  return digits;
}

export function formatUsPhoneDisplay(input: string): string {
  const digits = extractUsPhoneDigits(input).slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function normalizeUsPhoneE164(input: string): string | null {
  const digits = extractUsPhoneDigits(input);
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits) && !/^\d{10}$/.test(digits)) {
    return null;
  }
  return `+1${digits}`;
}

export function isValidSafeHttpUrl(raw: string | undefined): raw is string {
  if (!raw || raw.includes('[')) return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeUtm(value: string | undefined): string | null {
  if (!value) return null;
  const cleaned = value.trim().slice(0, 120);
  return cleaned.length > 0 ? cleaned : null;
}

export const trialLeadSchema = z.object({
  name: z.string().trim().min(2, v.nameRequired).max(120, v.nameRequired),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email(v.emailInvalid)
    .max(254, v.emailInvalid),
  phone: z
    .string()
    .trim()
    .refine((raw) => extractUsPhoneDigits(raw).length === 10, {
      message: v.phoneInvalid,
    }),
  state: z
    .string()
    .trim()
    .toUpperCase()
    .refine((code) => STATE_CODES.has(code), {
      message: v.stateInvalid,
    }),
  businessType: z.enum(['solo', 'team'], {
    message: v.businessTypeInvalid,
  }),
  plan: z.enum(['assistant', 'growth', 'team'], {
    message: v.planInvalid,
  }),
  chatApp: z.enum(['telegram', 'whatsapp'], {
    message: v.chatAppInvalid,
  }),
  smsConsent: z.boolean(),
  // Honeypot: must remain empty for real submissions.
  companyWebsite: z.string().max(200).optional(),
  turnstileToken: z.string().max(4096).optional(),
  utmSource: z.string().max(120).optional(),
  utmMedium: z.string().max(120).optional(),
  utmCampaign: z.string().max(120).optional(),
});

export type TrialLeadFormValues = z.infer<typeof trialLeadSchema>;

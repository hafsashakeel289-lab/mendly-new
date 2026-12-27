import { startContent } from '@/content/start';
import { isValidSafeHttpUrl } from '@/lib/validation/trial-lead';

interface TrialEmailPayload {
  name: string;
  email: string;
  state: string;
  businessType: 'solo' | 'team';
  plan: 'assistant' | 'growth' | 'team';
  chatApp: 'telegram' | 'whatsapp';
  smsConsent: boolean;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function sendResendEmail(params: {
  apiKey: string;
  from: string;
  to: string[];
  subject: string;
  html: string;
  text: string;
}): Promise<boolean> {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: params.from,
      to: params.to,
      subject: params.subject,
      html: params.html,
      text: params.text,
    }),
  });
  return response.ok;
}

/**
 * Sends a confirmation email to the lead and an internal alert email (when configured).
 * Failures are swallowed so a Resend outage never causes a saved lead to fail.
 * Never logs personal data.
 */
export async function sendTrialLeadEmails(
  lead: TrialEmailPayload,
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey.includes('[')) {
    return;
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() || 'Mendly <onboarding@resend.dev>';
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  const safeBookingUrl = isValidSafeHttpUrl(bookingUrl) ? bookingUrl : null;
  const safeName = escapeHtml(lead.name);
  const safePlan = escapeHtml(lead.plan);
  const safeChatApp = escapeHtml(lead.chatApp);

  const confirmText = safeBookingUrl
    ? `Hi ${lead.name},\n\nYou are in. Pick a setup time here:\n${safeBookingUrl}\n\nSelected plan: ${lead.plan}\nChat app: ${lead.chatApp}\n\n— Mendly`
    : `Hi ${lead.name},\n\nYou are in. We will reach out shortly with setup times.\n\nSelected plan: ${lead.plan}\nChat app: ${lead.chatApp}\n\n— Mendly`;

  const confirmHtml = safeBookingUrl
    ? `<p>Hi ${safeName},</p><p>You are in. Pick a setup time below:</p><p><a href="${escapeHtml(safeBookingUrl)}">Pick a setup time</a></p><p>Plan: ${safePlan}<br/>Chat app: ${safeChatApp}</p><p>— Mendly</p>`
    : `<p>Hi ${safeName},</p><p>You are in. We will reach out shortly with setup times.</p><p>Plan: ${safePlan}<br/>Chat app: ${safeChatApp}</p><p>— Mendly</p>`;

  try {
    const ok = await sendResendEmail({
      apiKey,
      from,
      to: [lead.email],
      subject: startContent.emailTemplates.confirmSubject,
      html: confirmHtml,
      text: confirmText,
    });
    if (!ok) {
      console.error('resend_confirm_failed');
    }
  } catch {
    console.error('resend_confirm_error');
  }

  const alertTo = process.env.RESEND_ALERT_TO?.trim();
  if (!alertTo || !alertTo.includes('@') || alertTo.includes('[')) {
    return;
  }

  try {
    const ok = await sendResendEmail({
      apiKey,
      from,
      to: [alertTo],
      subject: startContent.emailTemplates.internalSubject,
      html: `<p>A new trial lead was saved in <code>trial_leads</code>.</p><p>Plan: ${safePlan}<br/>Business type: ${escapeHtml(lead.businessType)}<br/>State: ${escapeHtml(lead.state)}<br/>Chat app: ${safeChatApp}<br/>SMS consent: ${lead.smsConsent ? 'yes' : 'no'}</p>`,
      text: `New trial lead saved in trial_leads. Plan: ${lead.plan}, type: ${lead.businessType}, state: ${lead.state}, chat: ${lead.chatApp}, sms_consent: ${lead.smsConsent ? 'yes' : 'no'}.`,
    });
    if (!ok) {
      console.error('resend_alert_failed');
    }
  } catch {
    console.error('resend_alert_error');
  }
}

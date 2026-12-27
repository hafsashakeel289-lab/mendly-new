import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { sanitizeAnalyticsProps } from '@/lib/analytics';
import {
  checkSlidingRateLimit,
  resetRateLimitsForTests,
} from '@/lib/security/form-guard';
import { contactSchema } from '@/lib/validation/contact';
import {
  isValidSafeHttpUrl,
  normalizeUsPhoneE164,
  trialLeadSchema,
} from '@/lib/validation/trial-lead';
import { waitlistSchema } from '@/lib/validation/waitlist';

describe('contactSchema', () => {
  it('accepts a valid message and normalizes email', () => {
    const result = contactSchema.safeParse({
      name: '  Alex Rivera ',
      email: '  ALEX@Example.com ',
      topic: 'team',
      message: 'We have a four-agent team and want to ask about onboarding.',
      companyWebsite: '',
    });
    assert.equal(result.success, true);
    if (result.success) {
      assert.equal(result.data.name, 'Alex Rivera');
      assert.equal(result.data.email, 'alex@example.com');
    }
  });

  it('rejects short message and invalid email', () => {
    const result = contactSchema.safeParse({
      name: 'A',
      email: 'not-an-email',
      topic: 'general',
      message: 'hi',
    });
    assert.equal(result.success, false);
  });
});

describe('waitlistSchema', () => {
  it('accepts valid telegram request', () => {
    const result = waitlistSchema.safeParse({
      fullName: 'Jordan Lee',
      email: 'jordan@brokerage.com',
      channel: 'telegram',
    });
    assert.equal(result.success, true);
  });

  it('rejects unsupported channel', () => {
    const result = waitlistSchema.safeParse({
      fullName: 'Jordan Lee',
      email: 'jordan@brokerage.com',
      channel: 'sms',
    });
    assert.equal(result.success, false);
  });
});

describe('trialLeadSchema & helpers', () => {
  it('accepts valid trial signup', () => {
    const result = trialLeadSchema.safeParse({
      name: 'Taylor Morgan',
      email: 'taylor@realty.example',
      phone: '(512) 555-0199',
      state: 'TX',
      businessType: 'solo',
      plan: 'growth',
      chatApp: 'whatsapp',
      smsConsent: false,
    });
    assert.equal(result.success, true);
  });

  it('normalizes 10-digit US phone numbers to E.164', () => {
    assert.equal(normalizeUsPhoneE164('(512) 555-0199'), '+15125550199');
    assert.equal(normalizeUsPhoneE164('1-512-555-0199'), '+15125550199');
    assert.equal(normalizeUsPhoneE164('123'), null);
  });

  it('allows only safe http/https URLs', () => {
    assert.equal(isValidSafeHttpUrl('https://cal.com/mendly'), true);
    assert.equal(isValidSafeHttpUrl('javascript:alert(1)'), false);
    assert.equal(isValidSafeHttpUrl('https://[placeholder]'), false);
  });
});

describe('sanitizeAnalyticsProps', () => {
  it('strips PII fields and keeps allowed keys only', () => {
    const sanitized = sanitizeAnalyticsProps({
      plan: 'growth',
      location: 'solo_agents',
      email: 'secret@example.com',
      name: 'Taylor',
      phone: '555-0199',
      message: 'private text',
    });
    assert.deepEqual(sanitized, { plan: 'growth', location: 'solo_agents' });
  });
});

describe('checkSlidingRateLimit', () => {
  it('blocks after max attempts within window', () => {
    resetRateLimitsForTests();
    assert.equal(checkSlidingRateLimit('contact', '127.0.0.1', 2, 60_000), true);
    assert.equal(checkSlidingRateLimit('contact', '127.0.0.1', 2, 60_000), true);
    assert.equal(checkSlidingRateLimit('contact', '127.0.0.1', 2, 60_000), false);
    assert.equal(checkSlidingRateLimit('trial', '127.0.0.1', 2, 60_000), true);
  });
});

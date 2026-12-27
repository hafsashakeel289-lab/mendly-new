export type BusinessType = 'solo' | 'team';
export type TrialPlan = 'assistant' | 'growth' | 'team';
export type ChatApp = 'telegram' | 'whatsapp';

export const US_STATES: ReadonlyArray<{ code: string; label: string }> = [
  { code: 'AL', label: 'Alabama' },
  { code: 'AK', label: 'Alaska' },
  { code: 'AZ', label: 'Arizona' },
  { code: 'AR', label: 'Arkansas' },
  { code: 'CA', label: 'California' },
  { code: 'CO', label: 'Colorado' },
  { code: 'CT', label: 'Connecticut' },
  { code: 'DE', label: 'Delaware' },
  { code: 'DC', label: 'District of Columbia' },
  { code: 'FL', label: 'Florida' },
  { code: 'GA', label: 'Georgia' },
  { code: 'HI', label: 'Hawaii' },
  { code: 'ID', label: 'Idaho' },
  { code: 'IL', label: 'Illinois' },
  { code: 'IN', label: 'Indiana' },
  { code: 'IA', label: 'Iowa' },
  { code: 'KS', label: 'Kansas' },
  { code: 'KY', label: 'Kentucky' },
  { code: 'LA', label: 'Louisiana' },
  { code: 'ME', label: 'Maine' },
  { code: 'MD', label: 'Maryland' },
  { code: 'MA', label: 'Massachusetts' },
  { code: 'MI', label: 'Michigan' },
  { code: 'MN', label: 'Minnesota' },
  { code: 'MS', label: 'Mississippi' },
  { code: 'MO', label: 'Missouri' },
  { code: 'MT', label: 'Montana' },
  { code: 'NE', label: 'Nebraska' },
  { code: 'NV', label: 'Nevada' },
  { code: 'NH', label: 'New Hampshire' },
  { code: 'NJ', label: 'New Jersey' },
  { code: 'NM', label: 'New Mexico' },
  { code: 'NY', label: 'New York' },
  { code: 'NC', label: 'North Carolina' },
  { code: 'ND', label: 'North Dakota' },
  { code: 'OH', label: 'Ohio' },
  { code: 'OK', label: 'Oklahoma' },
  { code: 'OR', label: 'Oregon' },
  { code: 'PA', label: 'Pennsylvania' },
  { code: 'RI', label: 'Rhode Island' },
  { code: 'SC', label: 'South Carolina' },
  { code: 'SD', label: 'South Dakota' },
  { code: 'TN', label: 'Tennessee' },
  { code: 'TX', label: 'Texas' },
  { code: 'UT', label: 'Utah' },
  { code: 'VT', label: 'Vermont' },
  { code: 'VA', label: 'Virginia' },
  { code: 'WA', label: 'Washington' },
  { code: 'WV', label: 'West Virginia' },
  { code: 'WI', label: 'Wisconsin' },
  { code: 'WY', label: 'Wyoming' },
];

export const startContent = {
  seo: {
    title: 'Start your 7 days — Mendly',
    description:
      'Tell us a little about your real estate business so we can set up your 7-day Mendly trial.',
  },
  eyebrow: '7-day free trial',
  heading: 'Start your 7 days.',
  subheading: 'Tell us a little so we can set you up.',
  smsConsentText:
    'I agree to receive texts from Mendly about my account. Message and data rates may apply. Reply STOP to opt out. Consent is not a condition of purchase.',
  fields: {
    name: {
      label: 'Full name',
      placeholder: 'Jordan Ellis',
    },
    email: {
      label: 'Email',
      placeholder: 'jordan@example.com',
    },
    phone: {
      label: 'Mobile number',
      placeholder: '(512) 555-0148',
    },
    state: {
      label: 'State',
      placeholder: 'Select a state',
    },
    businessType: {
      label: 'How do you work?',
      options: [
        { value: 'solo' as const, label: 'Solo' },
        { value: 'team' as const, label: 'Team' },
      ],
    },
    plan: {
      label: 'Plan',
      options: [
        { value: 'assistant' as const, label: 'Assistant — $299/month' },
        { value: 'growth' as const, label: 'Growth — $399/month' },
        { value: 'team' as const, label: 'Team — $499/month' },
      ],
    },
    chatApp: {
      label: 'Chat app',
      options: [
        { value: 'telegram' as const, label: 'Telegram' },
        { value: 'whatsapp' as const, label: 'WhatsApp' },
      ],
    },
  },
  submitLabel: 'Start my 7 days',
  submittingLabel: 'Sending...',
  verificationLabel: 'Quick check',
  verificationMissing: 'Please complete the verification check.',
  success: {
    heading: 'You are in. Pick a setup time.',
    body: 'We received your details and sent a confirmation email.',
    bookingLabel: 'Pick a setup time',
    bookingMissing:
      'Booking link is not configured yet. We will email you with available times.',
  },
  errorMessage:
    'Something went wrong. Your details are still here, so please try again.',
  rateLimitMessage:
    'Too many attempts from this connection. Your details are still here, so please try again in a few minutes.',
  validation: {
    nameRequired: 'Enter your full name.',
    emailInvalid: 'Enter a valid email address.',
    phoneInvalid: 'Enter a valid 10-digit US mobile number.',
    stateInvalid: 'Choose your state.',
    businessTypeInvalid: 'Choose solo or team.',
    planInvalid: 'Choose a plan.',
    chatAppInvalid: 'Choose Telegram or WhatsApp.',
  },
  emailTemplates: {
    confirmSubject: 'You are in — pick your Mendly setup time',
    internalSubject: 'New Mendly trial signup',
  },
};

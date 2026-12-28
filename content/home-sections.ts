export interface GainRow {
  id: string;
  today: string;
  withMendly: string;
}

export interface WhatYouGainContent {
  eyebrow: string;
  heading: string;
  todayLabel: string;
  withMendlyLabel: string;
  rows: GainRow[];
}

export interface CalculatorInputSpec {
  id: 'followUps' | 'listings' | 'researchBriefs' | 'recaps';
  label: string;
  defaultCount: number;
  defaultMinutes: number;
  unitLabel: string;
}

export interface TimeCalculatorContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  hourlyLabel: string;
  defaultHourlyRate: number;
  disclaimer: string;
  efficiencyHeading: string;
  efficiencyPoints: string[];
  inputs: CalculatorInputSpec[];
}

export interface TrustRowItem {
  number: string;
  title: string;
  description: string;
}

export interface HomeTrustContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  linkLabel: string;
  linkHref: string;
  rows: TrustRowItem[];
}

export const whatYouGainContent: WhatYouGainContent = {
  eyebrow: 'What you gain',
  heading: 'Today versus with Mendly.',
  todayLabel: 'Today',
  withMendlyLabel: 'With Mendly',
  rows: [
    {
      id: 'gain-follow-ups',
      today: 'Follow-ups sit in notes or get forgotten between showings.',
      withMendly: 'Ask who needs a reply today and review drafts right in chat.',
    },
    {
      id: 'gain-listings',
      today: 'Listing descriptions start from a blank page late at night.',
      withMendly: 'Send rough notes or a voice memo and get a draft in your voice.',
    },
    {
      id: 'gain-leads',
      today: 'New leads arrive in separate inboxes and wait for a response.',
      withMendly: 'Leads sit in one place with reply drafts ready for your OK.',
    },
    {
      id: 'gain-files',
      today: 'Disclosures and contracts stay stuck on your computer at home.',
      withMendly: 'Request a file from your phone from the folders you allow.',
    },
    {
      id: 'gain-control',
      today: 'Automation tools feel risky if messages go out unattended.',
      withMendly: 'Every message waits for your tap, with a stop button and log.',
    },
  ],
};

export const timeCalculatorContent: TimeCalculatorContent = {
  eyebrow: 'Time and money calculator',
  title: 'See what your time is worth.',
  subtitle:
    'Adjust your weekly work and hourly rate to estimate monthly hours saved and compare against the lowest plan that fits your volume.',
  hourlyLabel: 'Value of one hour ($)',
  defaultHourlyRate: 50,
  disclaimer:
    'Estimate based on your inputs, not a guarantee. Setup fee not included.',
  efficiencyHeading: 'Where the efficiency comes from',
  efficiencyPoints: ['Less retyping', 'One place for leads', 'Faster drafts'],
  inputs: [
    {
      id: 'followUps',
      label: 'Follow-ups',
      defaultCount: 15,
      defaultMinutes: 5,
      unitLabel: 'per week',
    },
    {
      id: 'listings',
      label: 'Listings',
      defaultCount: 3,
      defaultMinutes: 20,
      unitLabel: 'per week',
    },
    {
      id: 'researchBriefs',
      label: 'Research briefs',
      defaultCount: 2,
      defaultMinutes: 20,
      unitLabel: 'per week',
    },
    {
      id: 'recaps',
      label: 'Recaps',
      defaultCount: 5,
      defaultMinutes: 8,
      unitLabel: 'per week',
    },
  ],
};

export const homeTrustContent: HomeTrustContent = {
  eyebrow: 'Trust and control',
  heading: 'You hold the keys.',
  subheading: 'Six guardrails built into every Mendly workspace.',
  linkLabel: 'Read full trust details',
  linkHref: '/trust',
  rows: [
    {
      number: '01',
      title: 'You choose folders and actions',
      description: 'Mendly only accesses the folders and tasks you explicitly allow.',
    },
    {
      number: '02',
      title: 'Sending and deleting need your OK',
      description: 'Every outbound message waits in your approval queue before anything goes out.',
    },
    {
      number: '03',
      title: 'Every command is logged',
      description: 'Review drafts, approvals, and completed tasks anytime in your activity log.',
    },
    {
      number: '04',
      title: 'Stop it from any chat',
      description: 'Use the instant stop control to pause actions right away.',
    },
    {
      number: '05',
      title: 'Separate private workspace',
      description: 'Each client gets a separate workspace, and you can ask us to delete your data.',
    },
    {
      number: '06',
      title: 'Messaging and compliance rules',
      description:
        'Automated texts and calls need consent, recording rules differ by state, and listings should be reviewed against Fair Housing rules.',
    },
  ],
};

export const finalCtaUpdatedContent = {
  heading: 'Your business, one message away.',
  ctaLabel: 'Start your free trial',
  ctaHref: '/start',
  note: '7-day free trial. Guided setup with a real person.',
};

export type PlanId = 'assistant' | 'growth' | 'team';

export interface PricingPlan {
  id: PlanId;
  name: string;
  badge?: string;
  highlighted?: boolean;
  price: string;
  cadence: string;
  setup: string;
  users: string;
  tagline: string;
  ctaLabel: string;
  ctaHref: string;
}

export type ComparisonValue =
  | { kind: 'yes' }
  | { kind: 'no' }
  | { kind: 'text'; label: string };

export interface ComparisonRow {
  id: string;
  feature: string;
  values: Record<PlanId, ComparisonValue>;
}

export interface PricingQuestion {
  id: string;
  question: string;
  answer: string;
}

export interface PricingPageContent {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  subheading: string;
  trialNote: string;
  recommendedLabel: string;
  setupLabel: string;
  usersLabel: string;
  plans: PricingPlan[];
  comparison: {
    eyebrow: string;
    heading: string;
    caption: string;
    featureColumnLabel: string;
    yesLabel: string;
    noLabel: string;
    mobileHint: string;
    rows: ComparisonRow[];
  };
  questions: {
    eyebrow: string;
    heading: string;
    items: PricingQuestion[];
  };
  cta: {
    heading: string;
    buttonLabel: string;
    buttonHref: string;
    note: string;
  };
}

export const pricingContent: PricingPageContent = {
  seo: {
    title: 'Pricing — Mendly',
    description:
      'Simple monthly plans for US real estate agents. Try Mendly free for 7 days. Guided setup is part of getting started.',
  },
  eyebrow: 'Pricing',
  heading: 'Simple monthly plans.',
  subheading:
    'Try Mendly free for 7 days. Guided setup is part of getting started.',
  trialNote: '[card requirement and when setup fee is charged]',
  recommendedLabel: 'Recommended',
  setupLabel: 'Setup',
  usersLabel: 'Users',
  plans: [
    {
      id: 'assistant',
      name: 'Assistant',
      price: '$299',
      cadence: '/month',
      setup: '$199 setup',
      users: '1 user',
      tagline: 'Get your time back',
      ctaLabel: 'Start 7-day free trial',
      ctaHref: '/start?plan=assistant',
    },
    {
      id: 'growth',
      name: 'Growth',
      badge: 'Recommended',
      highlighted: true,
      price: '$399',
      cadence: '/month',
      setup: '$499 setup',
      users: '1 user',
      tagline: 'Stop losing leads',
      ctaLabel: 'Start 7-day free trial',
      ctaHref: '/start?plan=growth',
    },
    {
      id: 'team',
      name: 'Team',
      price: '$499',
      cadence: '/month',
      setup: 'setup from $1,500',
      users: 'up to 5 users then $79 each',
      tagline: 'Run the whole business',
      ctaLabel: 'Start 7-day free trial',
      ctaHref: '/start?plan=team',
    },
  ],
  comparison: {
    eyebrow: 'Compare plans',
    heading: 'Everything side by side.',
    caption: 'Feature and monthly allowance comparison for Assistant, Growth, and Team plans.',
    featureColumnLabel: 'Included',
    yesLabel: 'Yes',
    noLabel: 'No',
    mobileHint: 'Choose a plan to view its details.',
    rows: [
      {
        id: 'chat-and-files',
        feature: 'Chat assistant and files',
        values: {
          assistant: { kind: 'yes' },
          growth: { kind: 'yes' },
          team: { kind: 'yes' },
        },
      },
      {
        id: 'listing-descriptions',
        feature: 'Listing descriptions a month',
        values: {
          assistant: { kind: 'text', label: '20' },
          growth: { kind: 'text', label: '50' },
          team: { kind: 'text', label: '150 shared' },
        },
      },
      {
        id: 'research-briefs',
        feature: 'Research briefs a month',
        values: {
          assistant: { kind: 'text', label: '10' },
          growth: { kind: 'text', label: '25' },
          team: { kind: 'text', label: '75 shared' },
        },
      },
      {
        id: 'follow-up-drafts',
        feature: 'Follow-up drafts a month',
        values: {
          assistant: { kind: 'text', label: '30' },
          growth: { kind: 'text', label: '150' },
          team: { kind: 'text', label: '500 shared' },
        },
      },
      {
        id: 'approvals-log',
        feature: 'Approvals, stop button, activity log',
        values: {
          assistant: { kind: 'yes' },
          growth: { kind: 'yes' },
          team: { kind: 'yes' },
        },
      },
      {
        id: 'client-list',
        feature: 'Client list',
        values: {
          assistant: { kind: 'text', label: 'simple' },
          growth: { kind: 'text', label: 'full client book' },
          team: { kind: 'text', label: 'full client book' },
        },
      },
      {
        id: 'lead-replies',
        feature: 'Lead replies and scoring',
        values: {
          assistant: { kind: 'no' },
          growth: { kind: 'yes' },
          team: { kind: 'text', label: 'deeper' },
        },
      },
      {
        id: 'briefs-reports',
        feature: 'Briefs and visual reports',
        values: {
          assistant: { kind: 'text', label: 'weekly summary' },
          growth: { kind: 'yes' },
          team: { kind: 'yes' },
        },
      },
      {
        id: 'crm',
        feature: 'CRM',
        values: {
          assistant: { kind: 'no' },
          growth: { kind: 'text', label: 'one' },
          team: { kind: 'text', label: 'multiple' },
        },
      },
      {
        id: 'deals-roles',
        feature: 'Deals, roles, transcripts',
        values: {
          assistant: { kind: 'no' },
          growth: { kind: 'no' },
          team: { kind: 'yes' },
        },
      },
      {
        id: 'dashboard-mls',
        feature: 'Your dashboard and MLS',
        values: {
          assistant: { kind: 'no' },
          growth: { kind: 'no' },
          team: { kind: 'text', label: 'where possible' },
        },
      },
    ],
  },
  questions: {
    eyebrow: 'Questions',
    heading: 'Good to know before you start.',
    items: [
      {
        id: 'limits',
        question: 'What happens when I reach a monthly limit?',
        answer: 'At a limit we tell you; wait for the reset or move up.',
      },
      {
        id: 'plan-changes',
        question: 'Can I switch plans later?',
        answer: 'You can change plans.',
      },
      {
        id: 'cancelling',
        question: 'Cancelling',
        answer: '[terms]',
      },
      {
        id: 'other-costs',
        question: 'Other costs',
        answer: '[messaging or call charges]',
      },
    ],
  },
  cta: {
    heading: 'Your next follow-up is one message away.',
    buttonLabel: 'Start 7-day free trial',
    buttonHref: '/start',
    note: 'Guided setup with a real person.',
  },
};

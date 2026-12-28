export type PlanId = 'assistant' | 'growth' | 'team';
export type FeatureStatus = 'live' | 'comingSoon';

export interface PlanDetailFeature {
  id: string;
  label: string;
  status: FeatureStatus;
}

export interface PlanValueRow {
  id: string;
  problem: string;
  whatMendlyDoes: string;
  benefit: string;
}

export interface PricingPlan {
  id: PlanId;
  name: string;
  badge?: string;
  highlighted?: boolean;
  price: string;
  monthlyPrice: number;
  cadence: string;
  setup: string;
  users: string;
  tagline: string;
  trialLabel: string;
  whoItIsFor: string;
  limitsSummary: string;
  monthlyLimits: {
    followUps: number;
    listings: number;
    researchBriefs: number;
  };
  whatYouGet: PlanDetailFeature[];
  valueRows: PlanValueRow[];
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
  status?: FeatureStatus;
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
      monthlyPrice: 299,
      cadence: '/month',
      setup: '$199 setup',
      users: '1 user',
      tagline: 'Get your time back',
      trialLabel: '7-day free trial',
      whoItIsFor:
        'Solo agents who want an assistant for daily writing, follow-ups, and file lookup without hiring one.',
      limitsSummary: '20 listings · 10 research briefs · 30 follow-up drafts / month',
      monthlyLimits: {
        followUps: 30,
        listings: 20,
        researchBriefs: 10,
      },
      whatYouGet: [
        { id: 'chat-files', label: 'Chat assistant and files', status: 'live' },
        { id: 'listings', label: '20 listing descriptions a month', status: 'live' },
        { id: 'briefs', label: '10 research briefs a month', status: 'live' },
        { id: 'follow-ups', label: '30 follow-up drafts a month', status: 'live' },
        { id: 'approvals', label: 'Approvals, stop button, activity log', status: 'live' },
        { id: 'client-list', label: 'Simple client list', status: 'live' },
        { id: 'weekly-summary', label: 'Weekly summary', status: 'live' },
      ],
      valueRows: [
        {
          id: 'assistant-admin',
          problem: 'Writing listings and recaps piles up after showings.',
          whatMendlyDoes: 'Drafts copy and updates from your text or voice note.',
          benefit: 'Less retyping at night and faster drafts to review.',
        },
        {
          id: 'assistant-files',
          problem: 'Disclosures and docs sit on your laptop at home.',
          whatMendlyDoes: 'Finds files in folders you allow and sends them to chat.',
          benefit: 'Answer client requests while out of the office.',
        },
      ],
      ctaLabel: 'Start free trial',
      ctaHref: '/start?plan=assistant',
    },
    {
      id: 'growth',
      name: 'Growth',
      badge: 'Recommended',
      highlighted: true,
      price: '$399',
      monthlyPrice: 399,
      cadence: '/month',
      setup: '$499 setup',
      users: '1 user',
      tagline: 'Stop losing leads',
      trialLabel: '7-day free trial',
      whoItIsFor:
        'Active solo agents managing steady inbound leads who need faster replies, scoring, and one CRM connected.',
      limitsSummary: '50 listings · 25 research briefs · 150 follow-up drafts / month',
      monthlyLimits: {
        followUps: 150,
        listings: 50,
        researchBriefs: 25,
      },
      whatYouGet: [
        { id: 'chat-files', label: 'Chat assistant and files', status: 'live' },
        { id: 'listings', label: '50 listing descriptions a month', status: 'live' },
        { id: 'briefs', label: '25 research briefs a month', status: 'live' },
        { id: 'follow-ups', label: '150 follow-up drafts a month', status: 'live' },
        { id: 'approvals', label: 'Approvals, stop button, activity log', status: 'live' },
        { id: 'client-book', label: 'Full client book', status: 'live' },
        { id: 'lead-scoring', label: 'Lead replies and scoring', status: 'live' },
        { id: 'reports', label: 'Briefs and visual reports', status: 'live' },
        { id: 'crm-one', label: 'One supported CRM connected', status: 'comingSoon' },
      ],
      valueRows: [
        {
          id: 'growth-leads',
          problem: 'New leads wait hours for a first reply during tours.',
          whatMendlyDoes: 'Scores inquiries and prepares reply drafts for your OK.',
          benefit: 'One place for leads so hot inquiries get noticed first.',
        },
        {
          id: 'growth-followup',
          problem: 'Follow-ups slip between active buyers and past clients.',
          whatMendlyDoes: 'Ranks who to reach today and drafts messages in your voice.',
          benefit: 'Stay consistent without staring at a blank screen.',
        },
      ],
      ctaLabel: 'Start free trial',
      ctaHref: '/start?plan=growth',
    },
    {
      id: 'team',
      name: 'Team',
      price: '$499',
      monthlyPrice: 499,
      cadence: '/month',
      setup: 'setup from $1,500',
      users: 'up to 5 users then $79 each',
      tagline: 'Run the whole business',
      trialLabel: '7-day free trial',
      whoItIsFor:
        'Small teams that want clear lead ownership, shared monthly allowances, deal tracking, roles, and reporting.',
      limitsSummary: '150 listings · 75 research briefs · 500 follow-up drafts shared / month',
      monthlyLimits: {
        followUps: 500,
        listings: 150,
        researchBriefs: 75,
      },
      whatYouGet: [
        { id: 'chat-files', label: 'Chat assistant and files', status: 'live' },
        { id: 'listings', label: '150 listing descriptions a month shared', status: 'live' },
        { id: 'briefs', label: '75 research briefs a month shared', status: 'live' },
        { id: 'follow-ups', label: '500 follow-up drafts a month shared', status: 'live' },
        { id: 'approvals', label: 'Approvals, stop button, activity log', status: 'live' },
        { id: 'client-book', label: 'Full client book', status: 'live' },
        { id: 'lead-scoring', label: 'Deeper lead replies and scoring', status: 'live' },
        { id: 'reports', label: 'Briefs and visual reports', status: 'live' },
        { id: 'crm-multi', label: 'Multiple supported CRMs', status: 'comingSoon' },
        { id: 'deals-roles', label: 'Deals, roles, transcripts', status: 'live' },
        { id: 'dashboard-mls', label: 'Your dashboard and MLS (where possible)', status: 'comingSoon' },
      ],
      valueRows: [
        {
          id: 'team-ownership',
          problem: 'Leads bounce around with unclear ownership across agents.',
          whatMendlyDoes: 'Tracks lead owners, deal stages, and team activity logs.',
          benefit: 'See who owns each lead and where every deal stands.',
        },
        {
          id: 'team-scale',
          problem: 'Drafting and reporting take time from coaching and closings.',
          whatMendlyDoes: 'Shares drafting limits, briefs, and transcripts across the team.',
          benefit: 'Consistent follow-up without extra manual spreadsheets.',
        },
      ],
      ctaLabel: 'Start free trial',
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
        status: 'comingSoon',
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
        status: 'comingSoon',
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

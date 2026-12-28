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
  setupAndUsersLine: string;
  tagline: string;
  trialLabel: string;
  whoItIsFor: string;
  cardBullets: string[];
  monthlyLine: string;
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
  homeTitle: string;
  homeLine: string;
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
  homeTitle: 'Three plans, one clear path',
  homeLine:
    'Every plan starts with a 7-day free trial. Each step includes everything before it.',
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
      setupAndUsersLine: '$199 setup, 1 user',
      tagline: 'Get your time back',
      trialLabel: '7-day free trial',
      whoItIsFor: 'For solo agents getting organized.',
      cardBullets: [
        'Computer assistant',
        'Listings and research',
        'Follow-up drafts',
      ],
      monthlyLine: 'Monthly: 20 listings, 10 briefs, 30 follow-ups',
      limitsSummary: 'Monthly: 20 listings, 10 briefs, 30 follow-ups',
      monthlyLimits: {
        followUps: 30,
        listings: 20,
        researchBriefs: 10,
      },
      whatYouGet: [
        {
          id: 'voice-text',
          label: 'personal assistant by text and voice',
          status: 'live',
        },
        {
          id: 'files-email',
          label: 'computer files and email tasks',
          status: 'live',
        },
        { id: 'listings', label: '20 listing descriptions', status: 'live' },
        { id: 'briefs', label: '10 property research briefs', status: 'live' },
        { id: 'follow-ups', label: '30 follow-up drafts', status: 'live' },
        {
          id: 'client-list',
          label: 'simple client list "Who do I follow up today?"',
          status: 'live',
        },
        { id: 'recaps', label: 'call and showing recaps', status: 'live' },
        { id: 'scheduling', label: 'scheduling meetings', status: 'live' },
        {
          id: 'approvals',
          label: 'approval queue and dashboard',
          status: 'live',
        },
        {
          id: 'stop-log',
          label: 'instant stop button and activity log',
          status: 'live',
        },
        { id: 'weekly-summary', label: 'weekly summary', status: 'live' },
      ],
      valueRows: [
        {
          id: 'assistant-voice',
          problem: 'You cannot type at a showing or while driving',
          whatMendlyDoes: 'Turns voice notes into tasks and computer actions',
          benefit: 'Work moves while you are away from your desk',
        },
        {
          id: 'assistant-listings',
          problem: 'Writing listings takes too long',
          whatMendlyDoes:
            'Drafts descriptions in your tone from address and features',
          benefit: 'A polished listing ready to edit',
        },
        {
          id: 'assistant-prep',
          problem: 'Call prep means many open tabs',
          whatMendlyDoes:
            'Builds a one-page brief from public data and your notes',
          benefit: 'Walk in prepared',
        },
        {
          id: 'assistant-followups',
          problem: 'Follow-ups slip after a busy day',
          whatMendlyDoes:
            'Answers "Who do I follow up today?" and drafts the message',
          benefit: 'Fewer forgotten buyers and sellers',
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
      setupAndUsersLine: '$499 setup, 1 user',
      tagline: 'Stop losing leads',
      trialLabel: '7-day free trial',
      whoItIsFor: 'For agents who cannot afford to lose a lead.',
      cardBullets: [
        'Everything in Assistant',
        'Lead replies and scoring',
        'Client book and daily briefs',
      ],
      monthlyLine: 'Monthly: 50 listings, 25 briefs, 150 follow-ups',
      limitsSummary: 'Monthly: 50 listings, 25 briefs, 150 follow-ups',
      monthlyLimits: {
        followUps: 150,
        listings: 50,
        researchBriefs: 25,
      },
      whatYouGet: [
        {
          id: 'assistant-browser',
          label: 'everything in Assistant, with browser tasks',
          status: 'live',
        },
        {
          id: 'limits',
          label: '50 listings, 25 briefs, 150 follow-ups',
          status: 'live',
        },
        {
          id: 'lead-qual',
          label: 'lead qualification replies',
          status: 'live',
        },
        {
          id: 'scoring',
          label: 'Hot, Warm, Follow-up scoring with reasons',
          status: 'live',
        },
        {
          id: 'morning-evening',
          label: 'morning call list and evening wrap',
          status: 'live',
        },
        {
          id: 'client-book',
          label: 'client book, imports and key-date reminders',
          status: 'live',
        },
        {
          id: 'social',
          label: 'social posts, scripts and market updates',
          status: 'live',
        },
        {
          id: 'sms-email',
          label: 'SMS and email lead replies',
          status: 'live',
        },
        {
          id: 'showing-booker',
          label: 'showing booker, consent and opt-out tracking',
          status: 'live',
        },
        {
          id: 'value-report',
          label: 'monthly value report with charts',
          status: 'live',
        },
        {
          id: 'crm-one',
          label: 'one CRM: HubSpot, Salesforce or Pipedrive',
          status: 'live',
        },
      ],
      valueRows: [
        {
          id: 'growth-enquiries',
          problem: 'New enquiries wait while you are busy',
          whatMendlyDoes:
            'Drafts a reply with buy or rent, budget and viewing questions',
          benefit: 'Faster first response',
        },
        {
          id: 'growth-priority',
          problem: 'You do not know who to call first',
          whatMendlyDoes: 'Ranks leads and explains each score',
          benefit: 'Your best hours go to serious buyers',
        },
        {
          id: 'growth-past-clients',
          problem: 'Past clients forget you',
          whatMendlyDoes: 'Reminds you and drafts a personal message',
          benefit: 'More repeat and referral chances',
        },
        {
          id: 'growth-posting',
          problem: 'Posting every week is hard',
          whatMendlyDoes: 'Prepares captions, scripts and monthly updates',
          benefit: 'Stay visible with less effort',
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
      setup: 'From $1,500 setup',
      users: 'up to 5 users, extra users $79',
      setupAndUsersLine: 'From $1,500 setup, up to 5 users, extra users $79',
      tagline: 'Run the whole business',
      trialLabel: '7-day free trial',
      whoItIsFor: 'For small teams that share leads and deals.',
      cardBullets: [
        'Everything in Growth',
        'Deals, roles, deeper scoring',
        'Your dashboard, CRMs and MLS',
      ],
      monthlyLine: 'Monthly, shared: 150 listings, 75 briefs, 500 follow-ups',
      limitsSummary: 'Monthly, shared: 150 listings, 75 briefs, 500 follow-ups',
      monthlyLimits: {
        followUps: 500,
        listings: 150,
        researchBriefs: 75,
      },
      whatYouGet: [
        {
          id: 'growth-custom',
          label: 'everything in Growth, plus custom commands',
          status: 'live',
        },
        {
          id: 'limits-shared',
          label: '150 listings, 75 briefs, 500 follow-ups, shared',
          status: 'live',
        },
        {
          id: 'deal-tracking',
          label: 'deal tracking from offer to transfer',
          status: 'live',
        },
        {
          id: 'commission',
          label: 'commission split calculations',
          status: 'live',
        },
        {
          id: 'rotation',
          label: 'round-robin lead rotation',
          status: 'live',
        },
        {
          id: 'call-logging',
          label: 'call logging and AI transcripts',
          status: 'live',
        },
        {
          id: 'roles',
          label: 'views for agents, managers and admins',
          status: 'live',
        },
        {
          id: 'ask-business',
          label: 'ask your business, reports with charts',
          status: 'live',
        },
        {
          id: 'deeper-scoring',
          label: 'deeper scoring from portal activity and chat sentiment',
          status: 'live',
        },
        {
          id: 'existing-dashboard',
          label: 'connect your existing dashboard',
          status: 'live',
        },
        {
          id: 'crms',
          label: 'HubSpot, Salesforce, Pipedrive',
          status: 'live',
        },
        {
          id: 'mls',
          label: 'MLS if approved',
          status: 'live',
        },
      ],
      valueRows: [
        {
          id: 'team-rotation',
          problem: 'Leads are shared unfairly or missed',
          whatMendlyDoes: 'Rotates new leads and shows who owns each one',
          benefit: 'Clear ownership and fewer gaps',
        },
        {
          id: 'team-deals',
          problem: "Deal status lives in people's heads",
          whatMendlyDoes: 'Tracks every stage and works out splits',
          benefit: 'Fewer surprises before closing',
        },
        {
          id: 'team-managers',
          problem: 'Managers chase agents for updates',
          whatMendlyDoes: 'Answers by chat and shows visual reports',
          benefit: 'Decisions without meetings',
        },
        {
          id: 'team-calls',
          problem: 'Call details are lost',
          whatMendlyDoes: 'Logs calls and writes transcripts, with consent',
          benefit: 'A record the whole team can use',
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

export type PlanTag = 'All plans' | 'Growth and Team' | 'Team';

export interface FeatureItem {
  id: string;
  text: string;
  plan: PlanTag;
}

export interface FeatureGroup {
  id: string;
  index: string;
  title: string;
  items: FeatureItem[];
}

export interface UseCaseCard {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export interface TuesdayTimelineStep {
  time: string;
  prompt: string;
  result: string;
}

export const featuresPageContent = {
  seo: {
    title: 'Features | Mendly AI Assistant for Real Estate Agents',
    description:
      'Everything your assistant can do. Personal assistant, listings, leads, follow-ups, deals and team tools, reports, and CRM connections.',
  },
  hero: {
    eyebrow: 'Features',
    heading: 'Everything your assistant can do.',
    subheading: 'Each feature shows its plan.',
  },
  menuLabel: 'Feature groups',
  groups: [
    {
      id: 'personal-assistant',
      index: '01',
      title: 'Personal assistant',
      items: [
        {
          id: 'commands',
          text: 'Text and voice commands on Telegram or WhatsApp, where available',
          plan: 'All plans',
        },
        {
          id: 'files',
          text: 'Find, open and send files',
          plan: 'All plans',
        },
        {
          id: 'email-calendar',
          text: 'Email tasks and meeting scheduling',
          plan: 'All plans',
        },
        {
          id: 'browser-tasks',
          text: 'Browser tasks',
          plan: 'Growth and Team',
        },
        {
          id: 'custom-commands',
          text: 'Custom commands',
          plan: 'Team',
        },
      ],
    },
    {
      id: 'listings-and-content',
      index: '02',
      title: 'Listings and content',
      items: [
        {
          id: 'listing-descriptions',
          text: 'Listing descriptions in your voice',
          plan: 'All plans',
        },
        {
          id: 'research-briefs',
          text: 'One-page property research briefs',
          plan: 'All plans',
        },
        {
          id: 'social-and-market',
          text: 'Social posts, video scripts and monthly market updates',
          plan: 'Growth and Team',
        },
      ],
    },
    {
      id: 'leads',
      index: '03',
      title: 'Leads',
      items: [
        {
          id: 'reply-drafts',
          text: 'Reply drafts with qualifying questions',
          plan: 'Growth and Team',
        },
        {
          id: 'sms-email-replies',
          text: 'SMS and email replies, for contacts who agreed to them',
          plan: 'Growth and Team',
        },
        {
          id: 'lead-scoring',
          text: 'Hot, Warm and Follow-up scoring with reasons',
          plan: 'Growth and Team',
        },
        {
          id: 'deeper-scoring',
          text: 'Deeper scoring from portal activity and chat sentiment, where data is available',
          plan: 'Team',
        },
      ],
    },
    {
      id: 'follow-up-and-clients',
      index: '04',
      title: 'Follow-up and clients',
      items: [
        {
          id: 'simple-client-list',
          text: 'Simple client list: “Who do I follow up today?”',
          plan: 'All plans',
        },
        {
          id: 'recaps',
          text: 'Call and showing recaps with follow-up drafts',
          plan: 'All plans',
        },
        {
          id: 'full-client-book',
          text: 'Full client book, imports and key-date reminders',
          plan: 'Growth and Team',
        },
        {
          id: 'showing-booker',
          text: 'Showing booker and reminders',
          plan: 'Growth and Team',
        },
      ],
    },
    {
      id: 'deals-and-team',
      index: '05',
      title: 'Deals and team',
      items: [
        {
          id: 'deal-tracking',
          text: 'Deal tracking and commission split calculations',
          plan: 'Team',
        },
        {
          id: 'lead-rotation',
          text: 'Round-robin lead rotation',
          plan: 'Team',
        },
        {
          id: 'call-logging',
          text: 'Call logging and transcripts, with consent',
          plan: 'Team',
        },
        {
          id: 'views',
          text: 'Agent, manager and admin views',
          plan: 'Team',
        },
      ],
    },
    {
      id: 'briefings-and-reports',
      index: '06',
      title: 'Briefings and reports',
      items: [
        {
          id: 'weekly-summary',
          text: 'Weekly summary',
          plan: 'All plans',
        },
        {
          id: 'morning-evening',
          text: 'Morning brief and evening wrap',
          plan: 'Growth and Team',
        },
        {
          id: 'monthly-value',
          text: 'Monthly value report with charts',
          plan: 'Growth and Team',
        },
        {
          id: 'ask-business',
          text: 'Ask your business by chat or voice',
          plan: 'Team',
        },
      ],
    },
    {
      id: 'connections',
      index: '07',
      title: 'Connections',
      items: [
        {
          id: 'crm-connections',
          text: 'HubSpot, Salesforce or Pipedrive: choose one on Growth, multiple on Team',
          plan: 'Growth and Team',
        },
        {
          id: 'existing-dashboard',
          text: 'Your existing dashboard',
          plan: 'Team',
        },
        {
          id: 'mls',
          text: 'MLS, where your MLS approves access',
          plan: 'Team',
        },
      ],
    },
  ] satisfies FeatureGroup[],
  sampleCharts: {
    label: 'Sample data',
    heading: 'Weekly activity overview',
    bars: [
      { day: 'Mon', ratio: 0.48 },
      { day: 'Tue', ratio: 0.72 },
      { day: 'Wed', ratio: 0.62 },
      { day: 'Thu', ratio: 0.88 },
      { day: 'Fri', ratio: 0.94 },
    ],
  },
  connectionsDiagram: {
    label: 'Connected systems diagram',
    centerLabel: 'mendly.',
    systems: [
      { name: 'HubSpot / Salesforce / Pipedrive', plan: 'One on Growth · Multiple on Team' },
      { name: 'Your existing dashboard', plan: 'Team' },
      { name: 'MLS (where approved)', plan: 'Team' },
    ],
  },
  useCases: {
    eyebrow: 'Use cases',
    heading: 'Who uses Mendly',
    cards: [
      {
        id: 'solo',
        title: 'Solo agents',
        description: 'An assistant without hiring one. Start with Assistant or Growth.',
        href: '/solo-agents',
        ctaLabel: 'Explore solo plans',
      },
      {
        id: 'teams',
        title: 'Small teams',
        description: 'See who owns each lead and where each deal stands. Choose Team.',
        href: '/teams',
        ctaLabel: 'Explore Team plan',
      },
      {
        id: 'brokerages',
        title: 'Brokerages',
        description: 'Need something bigger? Talk to us.',
        href: '/contact?topic=brokerage',
        ctaLabel: 'Talk to us',
      },
    ] satisfies UseCaseCard[],
  },
  tuesday: {
    eyebrow: 'In practice',
    heading: 'One ordinary Tuesday',
    label: 'Example day on the Growth plan',
    items: [
      {
        time: '8:00 AM',
        prompt: '“Who do I call first?”',
        result: 'A ranked list with reasons.',
      },
      {
        time: '11:30 AM',
        prompt: '“Reply to the new buyer.”',
        result: 'A draft with budget and timing questions.',
      },
      {
        time: '2:00 PM',
        prompt: '“Send me the Oak Street disclosure.”',
        result: 'Found on your computer and sent to your chat.',
      },
      {
        time: '4:15 PM',
        prompt: 'Voice note after a showing',
        result: 'Recap, follow-up draft, client record updated.',
      },
      {
        time: '6:30 PM',
        prompt: '“What is left?”',
        result: 'Your evening wrap.',
      },
    ] satisfies TuesdayTimelineStep[],
  },
  closing: {
    heading: 'Not sure which you need?',
    buttonLabel: 'Compare plans',
    buttonHref: '/pricing',
  },
};
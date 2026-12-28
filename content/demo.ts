export type DemoSceneId =
  | 'daily-update'
  | 'voice-note'
  | 'follow-up'
  | 'report';

export interface DemoLeadCard {
  id: string;
  name: string;
  detail: string;
  tag?: string;
  hot?: boolean;
}

export interface DemoPipelineStage {
  id: 'new' | 'qualified' | 'viewing' | 'negotiation';
  label: string;
  baseCount: number;
  leads: DemoLeadCard[];
}

export interface DemoBarPoint {
  day: string;
  base: number;
  updated: number;
}

export interface DemoSourcePoint {
  id: string;
  name: string;
  base: number;
  updated: number;
  color: string;
}

export interface DemoSceneContent {
  id: DemoSceneId;
  tabLabel: string;
  userMessage: string;
  hasVoiceWaveform?: boolean;
  mendlyReply: string;
  draftPreview?: {
    recipient: string;
    body: string;
    approveLabel: string;
    editLabel: string;
    approvedReply: string;
  };
  floatingCard?: {
    score: string;
    badge: string;
    name: string;
    note: string;
  };
  caption: string;
}

export interface DemoContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  sampleLabel: string;
  chat: {
    name: string;
    subtitle: string;
    channelBadge: string;
    meLabel: string;
    mendlyLabel: string;
    typingLabel: string;
    voiceLabel: string;
  };
  dashboard: {
    title: string;
    liveLabel: string;
    statLabels: {
      newLeads: string;
      hotLeads: string;
      followUps: string;
      dealsClosing: string;
    };
    baseStats: {
      newLeads: number;
      hotLeads: number;
      followUps: number;
      dealsClosing: number;
    };
    pipelineHeading: string;
    stages: DemoPipelineStage[];
    omarLead: DemoLeadCard;
    charts: {
      barTitle: string;
      barData: DemoBarPoint[];
      barSummaryBase: string;
      barSummaryUpdated: string;
      donutTitle: string;
      donutData: DemoSourcePoint[];
      donutSummaryBase: string;
      donutSummaryUpdated: string;
    };
  };
  controls: {
    playLabel: string;
    pauseLabel: string;
    tabsAriaLabel: string;
  };
  scenes: DemoSceneContent[];
}

export const demoContent: DemoContent = {
  eyebrow: 'Interactive walkthrough',
  title: 'Just message it. Watch your business update.',
  subtitle: 'Ask from your phone. Mendly answers and updates your dashboard.',
  sampleLabel: 'Example on the Team plan · Sample data',
  chat: {
    name: 'Mendly',
    subtitle: 'Your assistant, in a chat',
    channelBadge: 'WhatsApp · Telegram',
    meLabel: 'Me',
    mendlyLabel: 'Mendly',
    typingLabel: 'Mendly is typing',
    voiceLabel: 'Voice note · 0:04',
  },
  dashboard: {
    title: 'Team dashboard',
    liveLabel: 'Sample data',
    statLabels: {
      newLeads: 'New leads this week',
      hotLeads: 'Hot leads',
      followUps: 'Follow-ups due',
      dealsClosing: 'Deals closing',
    },
    baseStats: {
      newLeads: 12,
      hotLeads: 3,
      followUps: 5,
      dealsClosing: 2,
    },
    pipelineHeading: 'Pipeline',
    stages: [
      {
        id: 'new',
        label: 'New',
        baseCount: 5,
        leads: [
          { id: 'maya', name: 'Maya Chen', detail: 'Website · 2 bed' },
          { id: 'devon', name: 'Devon Brooks', detail: 'Email · Condo' },
        ],
      },
      {
        id: 'qualified',
        label: 'Qualified',
        baseCount: 4,
        leads: [
          { id: 'lena', name: 'Lena Petrova', detail: 'SMS · Pre-approved' },
          { id: 'amira', name: 'Amira Malik', detail: 'Financing Q', hot: true },
        ],
      },
      {
        id: 'viewing',
        label: 'Viewing',
        baseCount: 2,
        leads: [
          { id: 'sam', name: 'Sam Ortiz', detail: 'Thu 3:00 PM' },
        ],
      },
      {
        id: 'negotiation',
        label: 'Negotiation',
        baseCount: 1,
        leads: [
          { id: 'claire', name: 'Claire Park', detail: 'Offer review' },
        ],
      },
    ],
    omarLead: {
      id: 'omar',
      name: 'Omar Haddad',
      detail: 'Austin · 3 bed · $650K',
      tag: 'Added',
    },
    charts: {
      barTitle: 'New leads',
      barData: [
        { day: 'Mon', base: 2, updated: 2 },
        { day: 'Tue', base: 3, updated: 3 },
        { day: 'Wed', base: 2, updated: 2 },
        { day: 'Thu', base: 3, updated: 3 },
        { day: 'Fri', base: 2, updated: 3 },
      ],
      barSummaryBase:
        'Bar chart showing 12 new leads this week: Monday 2, Tuesday 3, Wednesday 2, Thursday 3, Friday 2.',
      barSummaryUpdated:
        'Bar chart showing 13 new leads this week: Monday 2, Tuesday 3, Wednesday 2, Thursday 3, Friday 3.',
      donutTitle: 'Lead sources',
      donutData: [
        { id: 'website', name: 'Website', base: 5, updated: 5, color: '#EFB748' },
        { id: 'sms', name: 'SMS', base: 3, updated: 3, color: '#4E8C6D' },
        { id: 'email', name: 'Email', base: 2, updated: 2, color: '#DCE5DA' },
        { id: 'whatsapp', name: 'WhatsApp', base: 2, updated: 2, color: '#2F6C50' },
        { id: 'added', name: 'Added by you', base: 0, updated: 1, color: '#F9F4EE' },
      ],
      donutSummaryBase:
        'Donut chart showing lead sources totaling 12: Website 5, SMS 3, Email 2, WhatsApp 2, Added by you 0.',
      donutSummaryUpdated:
        'Donut chart showing lead sources totaling 13: Website 5, SMS 3, Email 2, WhatsApp 2, Added by you 1.',
    },
  },
  controls: {
    playLabel: 'Play demo',
    pauseLabel: 'Pause demo',
    tabsAriaLabel: 'Interactive demo scenes',
  },
  scenes: [
    {
      id: 'daily-update',
      tabLabel: 'Daily update',
      userMessage: 'What happened today?',
      mendlyReply:
        'You have 3 hot leads and 5 follow-ups due. Start with Amira Malik. She asked about financing.',
      floatingCard: {
        score: '92',
        badge: 'Hot lead',
        name: 'Amira Malik',
        note: 'Asked about financing',
      },
      caption: 'Hot leads and Follow-ups due glow gold as Amira Malik surfaces.',
    },
    {
      id: 'voice-note',
      tabLabel: 'Voice note',
      userMessage: 'Add Omar, 3 bed in Austin, budget $650K.',
      hasVoiceWaveform: true,
      mendlyReply: 'Added Omar to your leads.',
      caption: 'Omar enters New, Fri rises 2 → 3, and Added by you rises 0 → 1.',
    },
    {
      id: 'follow-up',
      tabLabel: 'Follow-up',
      userMessage: 'Draft a follow-up for Lena.',
      mendlyReply: 'Here is a draft for Lena Petrova. Nothing sends until you approve.',
      draftPreview: {
        recipient: 'Lena Petrova',
        body: 'Hi Lena, happy to walk through the updated disclosures this week whenever works best for you.',
        approveLabel: 'Approve',
        editLabel: 'Edit',
        approvedReply: 'Sent after your approval.',
      },
      caption: 'Approve is pressed inside the demo, dropping Follow-ups due from 5 to 4.',
    },
    {
      id: 'report',
      tabLabel: 'Report',
      userMessage: 'How are leads doing this week?',
      mendlyReply: '13 new leads this week. Website is your top source with 5.',
      caption: 'Both charts highlight and Website lifts as your top lead source.',
    },
  ],
};

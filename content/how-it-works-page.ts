export interface SetupStepItem {
  index: string;
  title: string;
  detail: string;
}

export interface TryAskingTabItem {
  id: string;
  label: string;
  prompt: string;
  reply: string;
  badge?: string;
}

export const howItWorksPageContent = {
  seo: {
    title: 'How It Works | Mendly AI Assistant for Real Estate Agents',
    description:
      'Set it up once. Then just message it. See what happens from signup to your first finished task.',
  },
  hero: {
    eyebrow: 'How it works',
    heading: 'Set it up once. Then just message it.',
    subheading: 'Here is what happens from signup to your first finished task.',
  },
  setup: {
    eyebrow: 'Setup',
    heading: 'Five steps from signup to your first request.',
    steps: [
      { index: '01', title: 'Choose a plan', detail: 'and start your trial.' },
      { index: '02', title: 'Book guided setup.', detail: 'Allow about 30 minutes.' },
      { index: '03', title: 'Connect', detail: 'your chat app, email and calendar.' },
      { index: '04', title: 'Install', detail: 'the desktop app and choose your folders.' },
      { index: '05', title: 'Send your first request.', detail: 'Type or send a voice note.' },
    ] satisfies SetupStepItem[],
  },
  tryAsking: {
    eyebrow: 'Try asking',
    heading: 'Example requests in chat.',
    exampleLabel: 'Example',
    youLabel: 'You',
    mendlyLabel: 'mendly.',
    tabs: [
      {
        id: 'listings',
        label: 'Listings',
        prompt: '“Write a listing for 3 bed, 2 bath with a new roof.”',
        reply: 'Draft prepared in your voice. Ready to review before you publish.',
      },
      {
        id: 'leads',
        label: 'Leads',
        prompt: '“Who do I follow up today?”',
        reply: 'Ranked follow-up list with reasons and reply drafts waiting for your OK.',
      },
      {
        id: 'files',
        label: 'Files',
        prompt: '“Send me the inspection report for Oak Street.”',
        reply: 'Found in your allowed folder and attached here for your review.',
      },
      {
        id: 'reports',
        label: 'Reports',
        prompt: '“How many leads came in this week?”',
        reply: 'Weekly lead summary prepared from your activity and CRM.',
        badge: 'Team plan',
      },
    ] satisfies TryAskingTabItem[],
  },
  approval: {
    eyebrow: 'Approval gate',
    heading: 'What needs your approval',
    prepareHeading: 'Mendly can prepare',
    prepareItems: ['Drafts', 'Summaries', 'Briefs', 'Lists'],
    approveHeading: 'You approve',
    approveItems: ['Sending', 'Posting', 'Deleting', 'Spending'],
    gateLabel: 'Approval gate',
  },
  cta: {
    heading: 'See it with your own business.',
    buttonLabel: 'Start 7-day free trial',
    buttonHref: '/start',
  },
};
export interface GainCardItem {
  id: string;
  beforeHeadline: string;
  beforeBody?: string;
  withMendlyHeadline: string;
  withMendlyBody: string;
  ask: string;
  benefit: string;
  plan: string;
}

export interface WhatYouGainContent {
  title: string;
  line: string;
  beforeLabel: string;
  withMendlyLabel: string;
  askLabel: string;
  benefitLabel: string;
  footerLine: string;
  cards: GainCardItem[];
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

export type TrustIconKey =
  | 'folder-lock'
  | 'circle-check'
  | 'scroll-text'
  | 'octagon-x'
  | 'shield-check'
  | 'scale';

export interface TrustRowItem {
  number: string;
  iconKey: TrustIconKey;
  title: string;
  description: string;
  forYou: string;
}

export interface HomeTrustContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  forYouLabel: string;
  linkLabel: string;
  linkHref: string;
  rows: TrustRowItem[];
}

export type FaqIconKey =
  | 'message-off'
  | 'folder-lock'
  | 'laptop'
  | 'calendar-check'
  | 'receipt'
  | 'plug'
  | 'message-circle'
  | 'pen-tool'
  | 'list-checks'
  | 'smartphone'
  | 'globe'
  | 'gauge'
  | 'refresh-cw'
  | 'scale'
  | 'shield-check';

export type FaqDialogCategory = 'Product' | 'Plans' | 'Data and compliance';

export interface HomeFaqItem {
  id: string;
  iconKey: FaqIconKey;
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
  category?: FaqDialogCategory;
}

export interface HomeFaqContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  moreButtonLabel: string;
  trialLinkLabel: string;
  trialLinkHref: string;
  dialogTitle: string;
  dialogDescription: string;
  searchPlaceholder: string;
  searchClearLabel: string;
  tabs: ('All' | FaqDialogCategory)[];
  emptyPrefix: string;
  emptyLinkLabel: string;
  emptyLinkHref: string;
  fullFaqLinkLabel: string;
  fullFaqLinkHref: string;
  mainItems: HomeFaqItem[];
  moreItems: HomeFaqItem[];
}

export const whatYouGainContent: WhatYouGainContent = {
  title: 'What you gain',
  line: 'From scattered admin to a steady routine.',
  beforeLabel: 'Before',
  withMendlyLabel: 'With Mendly',
  askLabel: 'You can ask',
  benefitLabel: 'Your benefit',
  footerLine:
    'Time saved depends on how you use Mendly. Try it free for 7 days.',
  cards: [
    {
      id: 'gain-1-voice',
      beforeHeadline: 'Typing everything yourself.',
      beforeBody: "Notes and tasks wait until you're back at a desk.",
      withMendlyHeadline: 'Speak once, review, approve.',
      withMendlyBody: 'Your voice note becomes a task or draft.',
      ask: '"Recap my Oak Street showing."',
      benefit: "Capture details while they're fresh, with less retyping.",
      plan: 'All plans',
    },
    {
      id: 'gain-2-reply',
      beforeHeadline: 'Replying when you find time.',
      beforeBody: "A new enquiry waits while you're with another client.",
      withMendlyHeadline: 'A draft ready as soon as a lead arrives,',
      withMendlyBody: 'with budget, timing and viewing questions.',
      ask: '"Show me the reply for the new buyer."',
      benefit: 'You can respond sooner, after your approval.',
      plan: 'Growth and Team',
    },
    {
      id: 'gain-3-ranking',
      beforeHeadline: 'Guessing who to call.',
      beforeBody: 'Serious buyers look the same as casual ones.',
      withMendlyHeadline: 'A ranked list with reasons,',
      withMendlyBody: 'marked Hot, Warm or Follow-up.',
      ask: '"Who do I call first?"',
      benefit: 'Spend your best hours on the most promising leads.',
      plan: 'Growth and Team',
    },
    {
      id: 'gain-4-files',
      beforeHeadline: 'Searching apps and folders.',
      beforeBody: 'The file you need is on your computer at home.',
      withMendlyHeadline: 'Ask in chat and get the answer or file,',
      withMendlyBody: 'from folders you allow. Your computer must be on.',
      ask: '"Send me the Oak Street disclosure."',
      benefit: 'Help your client without driving back to your desk.',
      plan: 'All plans',
    },
    {
      id: 'gain-5-control',
      beforeHeadline: 'Worrying what automation might send.',
      withMendlyHeadline: 'Nothing goes out without your tap.',
      withMendlyBody: 'You get an activity log and a stop button.',
      ask: '"What is waiting for my approval?"',
      benefit: 'You stay in control of every message.',
      plan: 'All plans',
    },
  ],
};

export const timeCalculatorContent: TimeCalculatorContent = {
  eyebrow: 'Time and money calculator',
  title: 'See what your time is worth.',
  subtitle: 'Adjust your week to estimate your monthly time value.',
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
  subheading: 'Six safeguards so you stay in control.',
  forYouLabel: 'What this means for you',
  linkLabel: 'Read full trust details',
  linkHref: '/trust',
  rows: [
    {
      number: '01',
      iconKey: 'folder-lock',
      title: 'You choose folders and actions',
      description: 'Mendly only reaches the folders and tasks you allow.',
      forYou: 'For you: your other files stay out of reach.',
    },
    {
      number: '02',
      iconKey: 'circle-check',
      title: 'Sending and deleting need your OK',
      description:
        'Outgoing messages and deletions wait in your approval queue.',
      forYou: 'For you: nothing surprises your client.',
    },
    {
      number: '03',
      iconKey: 'scroll-text',
      title: 'Every command is logged',
      description:
        'Drafts, approvals and completed tasks appear in your activity log.',
      forYou: 'For you: you can check what happened and when.',
    },
    {
      number: '04',
      iconKey: 'octagon-x',
      title: 'Stop it from any chat',
      description: 'Use the instant stop control to pause actions.',
      forYou: 'For you: you can halt it even when away from your desk.',
    },
    {
      number: '05',
      iconKey: 'shield-check',
      title: 'Separate private workspace',
      description:
        'Each client has a separate workspace, and you can ask us to delete your data.',
      forYou: 'For you: your client information is not mixed with others.',
    },
    {
      number: '06',
      iconKey: 'scale',
      title: 'Messaging and compliance rules',
      description:
        'Automated texts and calls need consent, recording rules differ by state, and listings should be reviewed against Fair Housing rules.',
      forYou:
        'For you: you know what to check. You remain responsible for compliance.',
    },
  ],
};

export const finalCtaUpdatedContent = {
  heading: 'Your business, one message away.',
  ctaLabel: 'Start your free trial',
  ctaHref: '/start',
  secondaryLabel: 'Compare plans',
  secondaryHref: '/pricing',
  note: 'Try Mendly free for 7 days, with guided setup.',
};

export const homeFaqContent: HomeFaqContent = {
  eyebrow: 'Answers',
  heading: 'Questions? Start here.',
  subheading: 'The things agents ask before starting.',
  moreButtonLabel: 'More questions',
  trialLinkLabel: 'Start free trial',
  trialLinkHref: '/start',
  dialogTitle: 'More questions',
  dialogDescription:
    'Search or filter answers about Mendly, plans, data privacy, and compliance.',
  searchPlaceholder: 'Search questions...',
  searchClearLabel: 'Clear search',
  tabs: ['All', 'Product', 'Plans', 'Data and compliance'],
  emptyPrefix: 'No match.',
  emptyLinkLabel: 'Contact us.',
  emptyLinkHref: '/contact',
  fullFaqLinkLabel: 'See all questions on /faq',
  fullFaqLinkHref: '/faq',
  mainItems: [
    {
      id: 'contact-on-its-own',
      iconKey: 'message-off',
      question: 'Will Mendly contact my clients on its own?',
      answer: 'No. Messages, emails, listings and posts wait for your approval.',
    },
    {
      id: 'computer-safety',
      iconKey: 'folder-lock',
      question: 'Is it safe to give access to my computer?',
      answer:
        'You choose the folders and actions. Everything is logged and you can stop it at any time.',
    },
    {
      id: 'computer-on',
      iconKey: 'laptop',
      question: 'Does my computer need to be on?',
      answer:
        'Yes, for computer tasks. It must be online with the Mendly desktop app running.',
    },
    {
      id: 'free-trial',
      iconKey: 'calendar-check',
      question: 'Is there a free trial?',
      answer: 'Yes. You can try Mendly free for 7 days.',
    },
    {
      id: 'setup-fee',
      iconKey: 'receipt',
      question: 'Is there a setup fee?',
      answer: 'Yes. Assistant $199, Growth $499, Team from $1,500.',
    },
    {
      id: 'replace-crm',
      iconKey: 'plug',
      question: 'Does it replace my CRM?',
      answer:
        'Not necessarily. Growth connects HubSpot, Salesforce or Pipedrive; Team can also connect your dashboard.',
    },
  ],
  moreItems: [
    {
      id: 'telegram-or-whatsapp',
      category: 'Product',
      iconKey: 'message-circle',
      question: 'Telegram or WhatsApp?',
      answer:
        'Either, where available. Platform rules can change, so Telegram and the dashboard are also options.',
    },
    {
      id: 'writing-tone',
      category: 'Product',
      iconKey: 'pen-tool',
      question: 'Will the writing sound like me?',
      answer:
        'It learns your tone from your examples and edits. You can change any draft.',
    },
    {
      id: 'what-to-start',
      category: 'Product',
      iconKey: 'list-checks',
      question: 'What do I need to start?',
      answer:
        'A phone, a computer, your email and calendar, and a short guided setup.',
    },
    {
      id: 'reply-by-sms',
      category: 'Product',
      iconKey: 'smartphone',
      question: 'Can Mendly reply by SMS?',
      answer:
        'Yes, on Growth and Team, to contacts who have agreed to receive texts.',
    },
    {
      id: 'mls-or-zillow',
      category: 'Product',
      iconKey: 'globe',
      question: 'Can it post to the MLS or Zillow?',
      answer:
        'MLS connections depend on each MLS approving access. We confirm what is possible before you sign up.',
    },
    {
      id: 'reach-limit',
      category: 'Plans',
      iconKey: 'gauge',
      question: 'What happens if I reach a limit?',
      answer:
        'We tell you, and you can wait for the monthly reset or move up a plan.',
    },
    {
      id: 'change-or-cancel',
      category: 'Plans',
      iconKey: 'refresh-cw',
      question: 'Can I change or cancel my plan?',
      answer:
        'Plans are monthly. You can move up or down as your business changes.',
      linkLabel: 'Cancellation terms',
      linkHref: '/terms',
    },
    {
      id: 'compliance-responsibility',
      category: 'Data and compliance',
      iconKey: 'scale',
      question: 'Who is responsible for compliance?',
      answer:
        'You remain responsible. Review content against Fair Housing and advertising rules.',
    },
    {
      id: 'client-data-private',
      category: 'Data and compliance',
      iconKey: 'shield-check',
      question: 'Is my client data private?',
      answer:
        'Each client has a separate workspace, and you can ask us to delete your data.',
    },
  ],
};


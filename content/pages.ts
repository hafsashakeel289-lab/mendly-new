export interface SoloAgentsContent {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  subheading: string;
  dayEyebrow: string;
  dayHeading: string;
  plansEyebrow: string;
  plansHeading: string;
  plansNote: string;
  trialCta: string;
  trialHref: string;
  links: { label: string; href: string }[];
}

export interface TeamsContent {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  subheading: string;
  pillarsEyebrow: string;
  pillarsHeading: string;
  pillars: { id: string; title: string; description: string }[];
  planEyebrow: string;
  planHeading: string;
  bookCta: string;
  bookHref: string;
  trialCta: string;
  trialHref: string;
  links: { label: string; href: string }[];
}

export interface FaqPageContent {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  subheading: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearLabel: string;
  emptyText: string;
  groupOrder: ('Product' | 'Computer access' | 'Pricing' | 'Data' | 'Compliance')[];
  ctaHeading: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface AboutPageContent {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  storyLabel: string;
  storyPlaceholder: string;
  photoLabel: string;
  photoPlaceholder: string;
  contactLabel: string;
  contactHref: string;
  bookingLabel: string;
  bookingHref: string;
  internalLinksHeading: string;
  internalLinks: { label: string; href: string }[];
}

export interface ContactPageContent {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  subheading: string;
  fields: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topicOptions: { value: 'general' | 'team' | 'brokerage' | 'booking' | 'security'; label: string }[];
    messageLabel: string;
    messagePlaceholder: string;
    honeypotLabel: string;
  };
  submitLabel: string;
  submittingLabel: string;
  successHeading: string;
  successBody: string;
  resetLabel: string;
  errorMessage: string;
  rateLimitMessage: string;
  verificationMissing: string;
  validation: {
    nameMin: string;
    emailInvalid: string;
    topicInvalid: string;
    messageMin: string;
    messageMax: string;
  };
  directNotePrefix: string;
  directEmail: string;
}

export interface LegalSection {
  heading: string;
  placeholder: string;
}

export interface LegalPageContent {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  updatedLabel: string;
  notice: string;
  sections: LegalSection[];
}

export const soloAgentsContent: SoloAgentsContent = {
  seo: {
    title: 'Solo Agents | Mendly AI Assistant for Real Estate',
    description:
      'An AI assistant for real estate agents working solo. Follow-up drafts, AI listing descriptions, and file lookup from Telegram or WhatsApp.',
  },
  eyebrow: 'For solo agents',
  heading: 'Your first assistant.',
  subheading:
    'An AI assistant for real estate agents who handle showings, clients, and paperwork alone. Text or talk to Mendly from your phone — nothing sends without your approval.',
  dayEyebrow: 'A typical day',
  dayHeading: 'From morning calls to evening wrap.',
  plansEyebrow: 'Recommended plans',
  plansHeading: 'Start with Assistant or Growth.',
  plansNote: '7-day free trial. Setup fees apply.',
  trialCta: 'Start 7-day free trial',
  trialHref: '/start?plan=growth',
  links: [
    { label: 'See full comparison', href: '/pricing' },
    { label: 'How we protect your data', href: '/trust' },
    { label: 'Running a team?', href: '/teams' },
  ],
};

export const teamsContent: TeamsContent = {
  seo: {
    title: 'Real Estate Teams | Mendly Assistant for Teams',
    description:
      'An assistant for real estate teams. Lead rotation, deal tracking, shared reports, and approval controls on the Team plan.',
  },
  eyebrow: 'For real estate teams',
  heading: 'Every lead has an owner.',
  subheading:
    'An assistant for real estate teams that keeps lead follow-up for realtors organized across every agent, listing, and deal.',
  pillarsEyebrow: 'Team workflows',
  pillarsHeading: 'Built around ownership and clarity.',
  pillars: [
    {
      id: 'lead-rotation',
      title: 'Lead rotation',
      description:
        'See who owns each lead and keep replies moving with draft follow-ups and lead scoring.',
    },
    {
      id: 'deals',
      title: 'Deals and roles',
      description:
        'Track where each deal stands with roles, transcripts, and a clear activity log.',
    },
    {
      id: 'reports',
      title: 'Briefs and reports',
      description:
        'Morning briefs, visual reports, and summaries so team leads see activity without chasing updates.',
    },
  ],
  planEyebrow: 'Team plan',
  planHeading: 'Everything shared across up to 5 users.',
  bookCta: 'Book a call',
  bookHref: '/contact?topic=team',
  trialCta: 'Start 7-day free trial',
  trialHref: '/start?plan=team',
  links: [
    { label: 'Compare all plans', href: '/pricing' },
    { label: 'Security and controls', href: '/trust' },
    { label: 'Solo agent?', href: '/solo-agents' },
  ],
};

export const faqPageContent: FaqPageContent = {
  seo: {
    title: 'FAQ | Mendly AI Assistant for Real Estate Agents',
    description:
      'Answers about Mendly product approvals, computer access, pricing plans, data separation, and compliance for US real estate agents.',
  },
  eyebrow: 'FAQ',
  heading: 'Straight answers.',
  subheading:
    'Grouped by topic from our product, pricing, and trust pages.',
  searchLabel: 'Search questions',
  searchPlaceholder: 'Search by keyword (e.g. CRM, computer, pricing)',
  clearLabel: 'Clear search',
  emptyText: 'No matching questions found. Try another keyword.',
  groupOrder: ['Product', 'Computer access', 'Pricing', 'Data', 'Compliance'],
  ctaHeading: 'Still have a question?',
  ctaLabel: 'Contact us',
  ctaHref: '/contact',
};

export const aboutPageContent: AboutPageContent = {
  seo: {
    title: 'About | Mendly',
    description:
      'Meet the team building Mendly, an AI assistant for US real estate agents focused on approvals, calm workflows, and practical help.',
  },
  eyebrow: 'About',
  heading: 'Built to take the admin off your plate.',
  storyLabel: 'Our story',
  storyPlaceholder: '[founder story]',
  photoLabel: 'Founder photo',
  photoPlaceholder: '[founder photo]',
  contactLabel: 'Contact us',
  contactHref: '/contact',
  bookingLabel: 'Book a call',
  bookingHref: '/contact?topic=booking',
  internalLinksHeading: 'Explore Mendly',
  internalLinks: [
    { label: 'For solo agents', href: '/solo-agents' },
    { label: 'For teams', href: '/teams' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Trust and safety', href: '/trust' },
  ],
};

export const contactPageContent: ContactPageContent = {
  seo: {
    title: 'Contact | Mendly',
    description:
      'Get in touch with Mendly about solo plans, real estate teams, brokerages, or security questions.',
  },
  eyebrow: 'Contact',
  heading: 'Send us a note.',
  subheading:
    'Questions about plans, teams, brokerages, or security? Leave a message and a real person will follow up.',
  fields: {
    nameLabel: 'Full name',
    namePlaceholder: 'Your name',
    emailLabel: 'Work email',
    emailPlaceholder: 'you@brokerage.com',
    topicLabel: 'Topic',
    topicOptions: [
      { value: 'general', label: 'General question' },
      { value: 'team', label: 'Team plan' },
      { value: 'brokerage', label: 'Brokerage inquiry' },
      { value: 'booking', label: 'Book a call' },
      { value: 'security', label: 'Security question' },
    ],
    messageLabel: 'Message',
    messagePlaceholder: 'Tell us how we can help.',
    honeypotLabel: 'Leave this field empty',
  },
  submitLabel: 'Send message',
  submittingLabel: 'Sending…',
  successHeading: 'Message received.',
  successBody: 'Thank you for reaching out. We will reply to your email shortly.',
  resetLabel: 'Send another message',
  errorMessage: 'We could not send your message right now. Please try again.',
  rateLimitMessage: 'Too many messages sent recently. Please wait a few minutes and try again.',
  verificationMissing: 'Please complete the quick security check before sending.',
  validation: {
    nameMin: 'Please enter your name (at least 2 characters).',
    emailInvalid: 'Please enter a valid email address.',
    topicInvalid: 'Please choose a topic.',
    messageMin: 'Please include a short message (at least 10 characters).',
    messageMax: 'Please keep your message under 2,000 characters.',
  },
  directNotePrefix: 'Prefer email? Write to ',
  directEmail: '[email]',
};

export const privacyPageContent: LegalPageContent = {
  seo: {
    title: 'Privacy Policy | Mendly',
    description: 'Privacy policy placeholder for Mendly.',
  },
  eyebrow: 'Legal template',
  heading: 'Privacy policy.',
  updatedLabel: 'Last updated: [date]',
  notice:
    'This page is an unpublished template and is excluded from search engines until final legal copy is supplied.',
  sections: [
    { heading: 'Information we collect', placeholder: '[lawyer to provide]' },
    { heading: 'How we use information', placeholder: '[lawyer to provide]' },
    { heading: 'Data storage, retention, and deletion', placeholder: '[lawyer to provide]' },
    { heading: 'Third-party providers and AI processing', placeholder: '[lawyer to provide]' },
    { heading: 'Contact', placeholder: '[lawyer to provide — email: [email], entity: [legal company name]]' },
  ],
};

export const termsPageContent: LegalPageContent = {
  seo: {
    title: 'Terms of Service | Mendly',
    description: 'Terms of service placeholder for Mendly.',
  },
  eyebrow: 'Legal template',
  heading: 'Terms of service.',
  updatedLabel: 'Last updated: [date]',
  notice:
    'This page is an unpublished template and is excluded from search engines until final legal copy is supplied.',
  sections: [
    { heading: 'Use of the service', placeholder: '[lawyer to provide]' },
    { heading: 'Subscriptions, trials, and cancellations', placeholder: '[lawyer to provide]' },
    { heading: 'Customer responsibilities and approvals', placeholder: '[lawyer to provide]' },
    { heading: 'Limitation of liability and disclaimers', placeholder: '[lawyer to provide]' },
    { heading: 'Governing law and contact', placeholder: '[lawyer to provide — entity: [legal company name]]' },
  ],
};

export const smsTermsPageContent: LegalPageContent = {
  seo: {
    title: 'SMS Terms | Mendly',
    description: 'SMS terms placeholder for Mendly.',
  },
  eyebrow: 'Legal template',
  heading: 'SMS terms.',
  updatedLabel: 'Last updated: [date]',
  notice:
    'This page is an unpublished template and is excluded from search engines until final legal copy is supplied.',
  sections: [
    { heading: 'Program description and consent', placeholder: '[lawyer to provide]' },
    { heading: 'Message frequency and carrier rates', placeholder: '[lawyer to provide]' },
    { heading: 'Opt-out and help instructions', placeholder: '[lawyer to provide]' },
    { heading: 'Privacy and contact details', placeholder: '[lawyer to provide — email: [email]]' },
  ],
};

export interface TrustSectionItem {
  id: string;
  eyebrow: string;
  heading: string;
  points: string[];
  placeholderNote?: string;
}

export interface TrustPageContent {
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  heading: string;
  subheading: string;
  shieldAriaLabel: string;
  pillars: TrustSectionItem[];
  cta: {
    eyebrow: string;
    heading: string;
    prefix: string;
    emailPlaceholder: string;
    suffix: string;
    secondaryLinkLabel: string;
    secondaryLinkHref: string;
  };
}

export const trustContent: TrustPageContent = {
  seo: {
    title: 'Trust — Mendly',
    description:
      'You hold the keys. Mendly prepares the work and you decide what happens — computer access controls, data separation, and messaging rules.',
  },
  eyebrow: 'Trust',
  heading: 'You hold the keys.',
  subheading: 'Mendly prepares the work. You decide what happens.',
  shieldAriaLabel: 'Shield ring forming around the Mendly dot',
  pillars: [
    {
      id: 'computer-access',
      eyebrow: '01',
      heading: 'Computer access',
      points: [
        'You choose folders and actions.',
        'Sending and deleting need your OK.',
        'Every command is logged.',
        'Stop it from any chat.',
      ],
    },
    {
      id: 'your-data',
      eyebrow: '02',
      heading: 'Your data',
      points: [
        'Separate workspace per client.',
        'You can ask us to delete it.',
      ],
      placeholderNote: '[storage location, AI providers, retention, training use]',
    },
    {
      id: 'messaging-and-calls',
      eyebrow: '03',
      heading: 'Messaging and calls',
      points: [
        'Automated texts and calls need consent.',
        'Recording rules differ by state.',
        'Review listings and ads against Fair Housing rules.',
      ],
    },
  ],
  cta: {
    eyebrow: 'Security questions',
    heading: 'Have a security question?',
    prefix: 'Email us at ',
    emailPlaceholder: '[email]',
    suffix: '.',
    secondaryLinkLabel: 'Compare plans',
    secondaryLinkHref: '/pricing',
  },
};

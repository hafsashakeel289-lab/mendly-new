import type { SiteContent } from '@/types/content';

const headerNavigation = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Features', href: '/#features' },
  { label: 'Pricing', href: '/pricing' },

  { label: 'Blog', href: '/blog' },
];

const footerColumns = [
  {
    heading: 'Product',
    links: [
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Features', href: '/#features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Free trial', href: '/start' },

    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Blog', href: '/blog' },
      
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'SMS Terms', href: '/sms-terms' },
    ],
  },
];

const footerLinks = footerColumns.flatMap((column) => column.links);

export const siteContent: SiteContent = {
  name: 'mendly',
  contactEmail: '',
  contactPhone: '',
  legalName: '',
  businessAddress: '',
  domain: '',
  bookingUrl: '',
  socialLinks: {
    linkedin: '',
    instagram: '',
    x: '',
    youtube: '',
    facebook: '',
  },
  skipLink: 'Skip to content',
  navigation: headerNavigation,
  ctaLabels: {
    primary: 'Start free trial',
    secondary: 'How it works',
    waitlist: 'Start free trial',
    learnMore: 'Learn more',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
  },
  brand: {
    name: 'Mendly',
    legalName: '',
    supportEmail: '',
    regionNote: 'Built for US real estate agents',
  },
  seo: {
    title: 'Mendly | AI Assistant for Real Estate Agents',
    description:
      'Text or talk to Mendly to draft listings, follow up with leads and find files. You approve before anything is sent. 7-day free trial.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Telegram, WhatsApp, [Supported desktop OS]',
  },
  nav: {
    items: headerNavigation,
    primaryCta: 'Start free trial',
    primaryCtaHref: '/start',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
  },
  footer: {
    tagline: 'An AI assistant for US real estate agents.',
    linksHeading: 'Links',
    links: footerLinks,
    columns: footerColumns,
    legalHeading: 'Legal',
    legalLinks: footerColumns[2].links,
    placeholderNote:
      'Bracketed fields indicate details awaiting final confirmation prior to public launch.',
    copyrightPrefix: '©',
    copyrightYear: '2027',
    disclaimer:
      'Mendly is an administrative and marketing tool. It does not give legal, financial or real estate advice.',
  },
  notFound: {
    eyebrow: '404',
    heading: 'Page not found.',
    body: 'The page you are looking for does not exist or may have moved.',
    homeCta: 'Back to home',
  },
  leadSources: [
    {
      id: 'email',
      label: 'Email',
      icon: 'email',
      tooltip: 'Email leads',
      ariaLabel: 'Leads flow in from Email',
    },
    {
      id: 'sms',
      label: 'SMS',
      icon: 'sms',
      tooltip: 'SMS leads (Growth and Team)',
      ariaLabel: 'Leads flow in from SMS (Growth and Team plans)',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      icon: 'whatsapp',
      tooltip: 'WhatsApp leads',
      ariaLabel: 'Leads flow in from WhatsApp',
    },
  ],
};

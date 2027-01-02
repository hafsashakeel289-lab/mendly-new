import type { SiteContent } from '@/types/content';

const headerNavigation = [
  { label: 'Cowork', href: '/cowork', badge: 'NEW' },
  { label: 'Features', href: '/features' },
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      { label: 'All Solutions', href: '/solutions', description: 'Explore every role workflow' },
      { label: 'For Agents', href: '/solutions/agents', description: 'Daily follow-ups & listing prep' },
      { label: 'For Solo Agents', href: '/solo-agents', description: 'Built for independent producers' },
      { label: 'For Sales Managers', href: '/solutions/sales-managers', description: 'Pipeline visibility & coaching' },
      { label: 'For Teams', href: '/teams', description: 'Shared workflows across your roster' },
      { label: 'For Admins', href: '/solutions/admins', description: 'Compliance, files & transaction ops' },
      { label: 'For Brokerage Heads', href: '/solutions/brokerage-heads', description: 'Retention & brokerage-wide ROI' },
      { label: 'For Marketers', href: '/solutions/marketers', description: 'Campaigns, listings & lead nurture' },
    ],
  },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Resources', href: '/resources' },
];

const footerColumns = [
  {
    heading: 'Product',
    links: [
      { label: 'Cowork', href: '/cowork' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Product Updates', href: '/updates' },
      { label: 'Free trial', href: '/start' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'For Agents', href: '/solutions/agents' },
      { label: 'For Sales Managers', href: '/solutions/sales-managers' },
      { label: 'For Admins', href: '/solutions/admins' },
      { label: 'For Brokerage Heads', href: '/solutions/brokerage-heads' },
      { label: 'For Marketers', href: '/solutions/marketers' },
      { label: 'Solo Agents & Teams', href: '/solutions' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Resources', href: '/resources' },
      { label: 'Podcast', href: '/podcast' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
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
    legalLinks: footerColumns[3].links,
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
export type MessagingChannel = 'telegram' | 'whatsapp' | 'either';

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  children?: {
    label: string;
    href: string;
    description?: string;
  }[];
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export interface SocialLinks {
  linkedin?: string;
  instagram?: string;
  x?: string;
  youtube?: string;
  facebook?: string;
}

export interface SiteContent {
  name: string;
  contactEmail: string;
  contactPhone?: string;
  legalName: string;
  businessAddress?: string;
  domain?: string;
  bookingUrl?: string;
  socialLinks?: SocialLinks;
  navigation: NavItem[];
  ctaLabels: {
    primary: string;
    secondary: string;
    waitlist: string;
    learnMore: string;
    menuOpen: string;
    menuClose: string;
  };
  brand: {
    name: string;
    legalName: string;
    supportEmail: string;
    regionNote: string;
  };
  seo: {
    title: string;
    description: string;
    applicationCategory: string;
    operatingSystem: string;
  };
  nav: {
    items: NavItem[];
    primaryCta: string;
    primaryCtaHref: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  skipLink: string;
  footer: {
    tagline: string;
    linksHeading: string;
    links: NavItem[];
    columns: FooterColumn[];
    legalHeading: string;
    legalLinks: NavItem[];
    placeholderNote: string;
    copyrightPrefix: string;
    copyrightYear: string;
    disclaimer: string;
  };
  notFound: {
    eyebrow: string;
    heading: string;
    body: string;
    homeCta: string;
  };
  leadSources: LeadSourceItem[];
}

export type LeadSourceIconKey = 'email' | 'sms' | 'whatsapp';

export interface LeadSourceItem {
  id: string;
  label: string;
  icon: LeadSourceIconKey;
  tooltip: string;
  ariaLabel: string;
}

export interface HeroContent {
  eyebrow: string;
  headlineBefore: string;
  headlineHighlight: string;
  headlineAfter: string;
  headline: string;
  subheading: string;
  primaryCta: string;
  primaryCtaHref: string;
  secondaryCta: string;
  secondaryCtaHref: string;
  channelLine: string;
  phone: {
    headerTitle: string;
    headerSubtitle: string;
    agentLabel: string;
    agentMessage: string;
    mendlyLabel: string;
    mendlyMessage: string;
    approveLabel: string;
    editLabel: string;
    approvedNotice: string;
    editingNotice: string;
    resetLabel: string;
  };
}

export interface WorkflowStep {
  index: string;
  title: string;
  description: string;
  screenBadge: string;
  screenSender: string;
  screenPrompt: string;
  screenReplyTitle: string;
  screenReplyBody: string;
  screenActions?: string[];
  screenStatus?: string;
}

export interface WorkflowContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  phoneHeader: string;
  phoneSubheader: string;
  steps: WorkflowStep[];
}

export interface ProblemCard {
  id: string;
  problem: string;
  problemDescription?: string;
  answer: string;
  answerDescription?: string;
  note?: string;
  tapHint: string;
  backHint: string;
}

export interface ProblemContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  cards: ProblemCard[];
}

export interface CapabilityPreviewMessage {
  sender: 'agent' | 'mendly';
  text: string;
  meta: string;
}

export interface CapabilityItem {
  id: string;
  index: string;
  label: string;
  title: string;
  summary: string;
  outcomeNote: string;
  channelLabel: string;
  exampleCaption: string;
  messages: CapabilityPreviewMessage[];
  draftBox?: {
    heading: string;
    lines: string[];
    footer: string;
  };
}

export interface CapabilitiesContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  tabListLabel: string;
  items: CapabilityItem[];
}

export interface ApprovalContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  principles: {
    title: string;
    body: string;
  }[];
  image: {
    src: string;
    alt: string;
    caption: string;
  };
  preview: {
    label: string;
    recipientLabel: string;
    recipientValue: string;
    subjectLabel: string;
    subjectValue: string;
    channelLabel: string;
    channelValue: string;
    draftBody: string;
    approveLabel: string;
    holdLabel: string;
    editLabel: string;
    saveEditLabel: string;
    cancelEditLabel: string;
    resetLabel: string;
    statusDraft: string;
    statusApproved: string;
    statusHeld: string;
    approvedNote: string;
    heldNote: string;
    draftNote: string;
    disclaimer: string;
  };
}

export interface EnvironmentBandContent {
  eyebrow: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  items: FaqItem[];
}

export interface WaitlistContent {
  eyebrow: string;
  heading: string;
  subheading: string;
  privacyNote: string;
  fields: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    channelLabel: string;
    channelOptions: {
      value: MessagingChannel;
      label: string;
    }[];
    marketLabel: string;
    marketPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    honeypotLabel: string;
  };
  submitLabel: string;
  submittingLabel: string;
  successTitle: string;
  successBody: string;
  errorTitle: string;
  notConfiguredNote: string;
  resetLabel: string;
  validationMessages: {
    nameMin: string;
    emailInvalid: string;
    channelInvalid: string;
    marketMax: string;
    noteMax: string;
  };
}

export interface DayTimelineItem {
  time: string;
  prompt: string;
  result: string;
}

export interface DayTimelineContent {
  eyebrow: string;
  heading: string;
  label: string;
  items: DayTimelineItem[];
}

export interface ComputerContent {
  eyebrow: string;
  heading: string;
  body: string;
  linkLabel: string;
  linkHref: string;
  phoneLabel: string;
  phoneRequest: string;
  laptopLabel: string;
  laptopFolder: string;
  fileBadge: string;
  diagramLabel: string;
}

export interface BentoFeatureItem {
  id: string;
  title: string;
  description: string;
  span: 'wide' | 'third';
}

export interface BentoFeaturesContent {
  eyebrow: string;
  heading: string;
  note: string;
  items: BentoFeatureItem[];
}

export interface ControlGateContent {
  eyebrow: string;
  heading: string;
  pillars: {
    id: string;
    title: string;
    description: string;
  }[];
  card: {
    label: string;
    recipient: string;
    body: string;
    buttonLabel: string;
    gateClosedText: string;
    gateOpenText: string;
  };
}

export interface AudienceContent {
  eyebrow: string;
  cards: {
    id: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  }[];
  brokerageLine: {
    prefix: string;
    body: string;
    linkLabel: string;
    linkHref: string;
  };
}

export interface FinalCtaContent {
  heading: string;
  ctaLabel: string;
  ctaHref: string;
  note: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  cadence: string;
  description?: string;
  highlighted?: boolean;
}

export interface PricingContent {
  eyebrow: string;
  heading: string;
  note: string;
  compareLabel: string;
  compareHref: string;
  tiers: PricingTier[];
}

export interface HomeContent {
  hero: HeroContent;
  workflow: WorkflowContent;
  problem: ProblemContent;
  dayTimeline: DayTimelineContent;
  computer: ComputerContent;
  bentoFeatures: BentoFeaturesContent;
  controlGate: ControlGateContent;
  audience: AudienceContent;
  pricing: PricingContent;
  faq: FaqContent;
  finalCta: FinalCtaContent;
  capabilities: CapabilitiesContent;
  approval: ApprovalContent;
  environment: EnvironmentBandContent;
  waitlist: WaitlistContent;
}
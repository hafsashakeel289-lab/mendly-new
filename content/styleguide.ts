export interface ColorTokenSpec {
  name: string;
  token: string;
  hex: string;
  usage: string;
  textClass: string;
}

export interface TypeTokenSpec {
  label: string;
  token: string;
  sizeFormula: string;
  sample: string;
  className: string;
}

export interface SpacingTokenSpec {
  name: string;
  token: string;
  value: string;
}

export interface ShadowTokenSpec {
  name: string;
  token: string;
  description: string;
  className: string;
}

export const styleguideContent = {
  eyebrow: 'Internal foundation',
  title: 'Mendly Design System & Components',
  subtitle:
    'Temporary noindex reference showing tokens, brand SVGs with an animated-ready gold dot, layout primitives, motion utilities, and shadcn/ui components.',
  noindexNote: 'Robots directive: noindex, nofollow',
  colors: [
    {
      name: 'Night',
      token: '--color-night',
      hex: '#0E2A20',
      usage: 'Primary dark section surface and ink on cream',
      textClass: 'text-[#F9F4EE]',
    },
    {
      name: 'Forest',
      token: '--color-forest',
      hex: '#224F3B',
      usage: 'Solid buttons on cream, secondary dark bands, body ink on light',
      textClass: 'text-[#F9F4EE]',
    },
    {
      name: 'Gold',
      token: '--color-gold',
      hex: '#EFB748',
      usage: 'Primary CTA on dark surfaces, logo dot, focus ring',
      textClass: 'text-[#0E2A20]',
    },
    {
      name: 'Cream',
      token: '--color-cream',
      hex: '#F9F4EE',
      usage: 'Primary light section surface and ink on dark',
      textClass: 'text-[#0E2A20]',
    },
    {
      name: 'Sage',
      token: '--color-sage',
      hex: '#DCE5DA',
      usage: 'Quiet tinted panels, secondary light bands, borders',
      textClass: 'text-[#0E2A20]',
    },
  ] satisfies ColorTokenSpec[],
  typeScale: [
    {
      label: 'Display',
      token: '--text-display',
      sizeFormula: 'clamp(2.5rem, 5vw, 4.25rem)',
      sample: 'Calm work, drafted.',
      className:
        'font-[family-name:var(--font-poppins)] text-[length:var(--text-display)] font-semibold leading-[1.06] tracking-[-0.025em]',
    },
    {
      label: 'Heading 1',
      token: '--text-h1',
      sizeFormula: 'clamp(2.25rem, 4.2vw, 3.5rem)',
      sample: 'Your workday, waiting for approval.',
      className:
        'font-[family-name:var(--font-poppins)] text-[length:var(--text-h1)] font-semibold leading-[1.1] tracking-[-0.02em]',
    },
    {
      label: 'Heading 2',
      token: '--text-h2',
      sizeFormula: 'clamp(1.75rem, 3.1vw, 2.75rem)',
      sample: 'Nothing sends without your word.',
      className:
        'font-[family-name:var(--font-poppins)] text-[length:var(--text-h2)] font-semibold leading-[1.15] tracking-[-0.02em]',
    },
    {
      label: 'Heading 3',
      token: '--text-h3',
      sizeFormula: 'clamp(1.35rem, 2vw, 1.75rem)',
      sample: 'Message on Telegram or WhatsApp.',
      className:
        'font-[family-name:var(--font-poppins)] text-[length:var(--text-h3)] font-semibold leading-[1.22]',
    },
    {
      label: 'Heading 4',
      token: '--text-h4',
      sizeFormula: 'clamp(1.125rem, 1.4vw, 1.25rem)',
      sample: 'Local file lookup and follow-up lists.',
      className:
        'font-[family-name:var(--font-poppins)] text-[length:var(--text-h4)] font-semibold leading-[1.3]',
    },
    {
      label: 'Body Large',
      token: '--text-body-lg',
      sizeFormula: 'clamp(1.0625rem, 1.25vw, 1.1875rem)',
      sample:
        'Draft listings and follow-ups from the messaging apps you already use every day.',
      className: 'text-[length:var(--text-body-lg)] leading-[1.68]',
    },
    {
      label: 'Body',
      token: '--text-body',
      sizeFormula: 'clamp(0.9375rem, 1vw, 1rem)',
      sample:
        'Every outbound note pauses until you read, edit, hold, or approve it.',
      className: 'text-[length:var(--text-body)] leading-[1.65]',
    },
    {
      label: 'Eyebrow',
      token: '--text-eyebrow',
      sizeFormula: 'clamp(0.75rem, 0.85vw, 0.8125rem)',
      sample: 'Built for US real estate agents',
      className: 'text-[length:var(--text-eyebrow)] font-medium tracking-[0.02em]',
    },
  ] satisfies TypeTokenSpec[],
  spacing: [
    { name: 'Section small', token: '--spacing-section-sm', value: 'clamp(3.5rem, 6vw, 5rem)' },
    { name: 'Section medium', token: '--spacing-section-md', value: 'clamp(4.5rem, 8vw, 7rem)' },
    { name: 'Section large', token: '--spacing-section-lg', value: 'clamp(5.5rem, 10vw, 9rem)' },
    { name: 'Container horizontal', token: '--spacing-container-x', value: 'clamp(1.25rem, 4vw, 3rem)' },
  ] satisfies SpacingTokenSpec[],
  radii: [
    { name: 'Card radius', token: '--radius-card', value: '16px', className: 'rounded-[16px]' },
    { name: 'Panel radius', token: '--radius-panel', value: '24px', className: 'rounded-[24px]' },
  ],
  shadows: [
    {
      name: 'Soft SM',
      token: '--shadow-soft-sm',
      description: 'Subtle lift for inputs and quiet controls',
      className: 'shadow-[var(--shadow-soft-sm)]',
    },
    {
      name: 'Soft MD',
      token: '--shadow-soft-md',
      description: 'Standard resting cards on cream surfaces',
      className: 'shadow-[var(--shadow-soft-md)]',
    },
    {
      name: 'Soft LG',
      token: '--shadow-soft-lg',
      description: 'Featured panels and drawers',
      className: 'shadow-[var(--shadow-soft-lg)]',
    },
  ] satisfies ShadowTokenSpec[],
  logoSection: {
    eyebrow: 'Brand marks',
    heading: 'Light and dark SVGs with separate dot',
    note: 'The gold dot sits in its own element (#mendly-dot / [data-logo-dot]) so it can be animated independently. Replace paths once final artwork is uploaded.',
    lightLabel: 'Light logo on night (#0E2A20)',
    darkLabel: 'Dark logo on cream (#F9F4EE)',
    faviconLabel: 'App favicon (app/icon.svg)',
  },
  componentsSection: {
    eyebrow: 'Primitives',
    heading: 'shadcn/ui & button variants',
    buttonsHeading: 'Button variants',
    darkButtonsLabel: 'On dark surface',
    creamButtonsLabel: 'On cream surface',
    controlsHeading: 'Form controls, tooltip, sheet, toast',
    inputPlaceholder: 'name@brokerage.com',
    selectPlaceholder: 'Select messaging channel',
    selectOptions: [
      { value: 'telegram', label: 'Telegram' },
      { value: 'whatsapp', label: 'WhatsApp' },
      { value: 'either', label: 'Either works' },
    ],
    checkboxLabel: 'Require manual approval before sending',
    tooltipTrigger: 'Hover or focus for tooltip',
    tooltipBody: 'Nothing sends automatically in Mendly.',
    sheetTrigger: 'Open sheet preview',
    sheetTitle: 'Drawer preview',
    sheetDescription:
      'Accessible Radix sheet drawer styled with 24px panel radius and Mendly colors.',
    toastTrigger: 'Trigger toast notification',
    toastMessage: 'Draft saved locally — waiting for approval.',
    tabsItems: [
      {
        value: 'listings',
        label: 'Draft listings',
        body: 'Listing draft preview inside accessible Radix Tabs.',
      },
      {
        value: 'follow-ups',
        label: 'Follow-ups',
        body: 'Follow-up draft preview inside accessible Radix Tabs.',
      },
      {
        value: 'files',
        label: 'Find files',
        body: 'Local file lookup preview inside accessible Radix Tabs.',
      },
    ],
    tableCaption: 'Example component token matrix (no fabricated metrics).',
    tableRows: [
      { component: 'Button', variant: 'primary / solid / outline / link', surface: 'Dark & cream' },
      { component: 'Card', variant: '16px radius, soft shadow', surface: 'Dark & cream' },
      { component: 'Sheet', variant: 'Side drawer', surface: 'Cream overlay' },
      { component: 'Sonner', variant: 'Toast feedback', surface: 'Top / bottom corner' },
    ],
    accordionItems: [
      {
        id: 'sg-1',
        q: 'Why is the logo dot separate?',
        a: 'Keeping the dot in its own element lets motion animate the dot independently without shifting the wordmark.',
      },
      {
        id: 'sg-2',
        q: 'Is this page indexed by search engines?',
        a: 'No. app/styleguide/page.tsx sets robots: { index: false, follow: false }.',
      },
    ],
  },
  motionSection: {
    eyebrow: 'Motion',
    heading: 'Reveal and SplitHeading',
    body: 'Lenis smooth scrolling syncs with GSAP ScrollTrigger and turns off automatically when prefers-reduced-motion is enabled.',
    splitSample: 'Typography that settles calmly into place.',
  },
};

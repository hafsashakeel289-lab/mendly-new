export interface SolutionRoleData {
  slug: string;
  label: string;
  eyebrow: string;
  headline: string;
  subheading: string;
  metrics: { value: string; label: string }[];
  workflows: {
    id: string;
    tab: string;
    title: string;
    description: string;
    bullets: string[];
    previewSender: string;
    previewMessage: string;
    previewStatus: string;
  }[];
  pillars: { title: string; body: string }[];
}

export const coworkPageContent = {
  seo: {
    title: 'Cowork | Mendly',
    description:
      'Shared AI workspace where agents, coordinators, and managers collaborate on leads and approvals in real time.',
  },
  eyebrow: 'New • Mendly Cowork',
  heading: 'One shared workspace for your AI assistant and your whole team.',
  subheading:
    'Route inbound leads, review drafted replies together, and hand off transactions without losing context across chat threads.',
  primaryCta: 'Start free trial',
  secondaryCta: 'Explore features',
  tabs: [
    {
      id: 'queue',
      label: 'Shared Lead Queue',
      title: 'Every inbound inquiry triaged in seconds',
      description:
        'Mendly Cowork collects inquiries from email, SMS, and WhatsApp, enriches property details, and prepares a reply for one-tap approval.',
      items: [
        { title: '142 Oakridge Ave — Buyer Tour Request', meta: 'Draft ready • Assigned to Maya', status: 'Pending Approval' },
        { title: '88 Harbor Blvd — Seller CMA Follow-up', meta: 'Replied 2m ago • Auto-logged', status: 'Approved' },
        { title: '310 Pine St — Inspection Window Check', meta: 'Needs coordinator date confirm', status: 'In Review' },
      ],
    },
    {
      id: 'briefing',
      label: 'Morning Briefing',
      title: 'Start each morning with prioritized next actions',
      description:
        'Get a calm daily digest of hot buyers, stalled deals, and overdue follow-ups before your first showing.',
      items: [
        { title: '3 high-intent leads opened yesterday’s listings twice', meta: 'Suggested call window: 9:30 AM', status: 'Priority' },
        { title: '2 listing descriptions ready for final sign-off', meta: 'MLS-ready copy drafted', status: 'Ready' },
        { title: '1 escrow milestone due Friday', meta: 'Reminder queued for client', status: 'Scheduled' },
      ],
    },
    {
      id: 'handoff',
      label: 'Team Handoffs',
      title: 'Clean handoffs between agents, ISAs, and admins',
      description:
        'Pass a thread from showing agent to transaction coordinator with full summary notes and attached documents.',
      items: [
        { title: 'Showing feedback captured via voice note', meta: 'Summarized into client profile', status: 'Synced' },
        { title: 'Disclosure packet checklist generated', meta: 'Shared with admin queue', status: 'Assigned' },
        { title: 'Client update email drafted', meta: 'Waiting for lead agent approval', status: 'Gated' },
      ],
    },
  ],
  pillars: [
    {
      title: 'Human approval on every send',
      body: 'Nothing goes to a client without explicit approval from the assigned owner.',
    },
    {
      title: 'Voice or text from anywhere',
      body: 'Dictate notes between showings and let Cowork turn them into structured tasks and drafts.',
    },
    {
      title: 'Zero duplicate CRM entry',
      body: 'Every approved message, note, and status change stays organized automatically.',
    },
  ],
};

export const solutionsOverviewContent = {
  seo: {
    title: 'Solutions | Mendly',
    description:
      'Role-specific AI workflows for real estate agents, sales managers, admins, brokerage heads, and marketers.',
  },
  eyebrow: 'Solutions',
  heading: 'Built for every seat in a modern real estate organization.',
  subheading:
    'Whether you run a solo book of business or oversee multiple offices, Mendly adapts to how each role works.',
  roles: [
    {
      title: 'For Agents',
      href: '/solutions/agents',
      summary: 'Respond faster to inquiries, prep listing copy, and stay on top of every buyer.',
    },
    {
      title: 'For Sales Managers',
      href: '/solutions/sales-managers',
      summary: 'Spot follow-up bottlenecks early and keep pipeline velocity consistent across reps.',
    },
    {
      title: 'For Admins',
      href: '/solutions/admins',
      summary: 'Organize transaction checklists, disclosures, and recurring client reminders effortlessly.',
    },
    {
      title: 'For Brokerage Heads',
      href: '/solutions/brokerage-heads',
      summary: 'Give every agent an always-on assistant that drives adoption and retention.',
    },
    {
      title: 'For Marketers',
      href: '/solutions/marketers',
      summary: 'Turn property facts into listing copy, social captions, and nurture sequences in minutes.',
    },
    {
      title: 'Solo Agents & Teams',
      href: '/solo-agents',
      summary: 'Explore dedicated plans and setups tailored for independent producers and growing teams.',
    },
  ],
};

export const solutionRoles: Record<string, SolutionRoleData> = {
  agents: {
    slug: 'agents',
    label: 'For Agents',
    eyebrow: 'Solutions • Agents',
    headline: 'Never lose a warm lead while you are in a showing.',
    subheading:
      'Mendly drafts personalized replies, captures voice notes from your car, and keeps every follow-up queued for your approval.',
    metrics: [
      { value: '< 60s', label: 'Draft turnaround on new leads' },
      { value: '6+ hrs', label: 'Saved weekly on admin & follow-up' },
      { value: '100%', label: 'Human-approved outbound messages' },
    ],
    workflows: [
      {
        id: 'reply',
        tab: 'Instant Lead Drafts',
        title: 'Reply in seconds without sounding automated',
        description:
          'When a buyer asks about a property, Mendly reads the inquiry and writes a tailored response in your voice.',
        bullets: ['Reads property context automatically', 'Matches your tone and sign-off', 'One tap to approve or edit'],
        previewSender: 'Inbound Buyer Inquiry',
        previewMessage: '“Is 418 Maple St still available for a tour this Saturday afternoon?”',
        previewStatus: 'Reply drafted • Ready for your tap',
      },
      {
        id: 'notes',
        tab: 'Car-to-CRM Notes',
        title: 'Send a quick voice note after every tour',
        description:
          'Speak naturally for 20 seconds and Mendly logs client preferences, budget updates, and next-step reminders.',
        bullets: ['Turns voice memos into clean notes', 'Schedules follow-up nudges', 'Keeps client history searchable'],
        previewSender: 'Voice Memo Summary',
        previewMessage: '“Loved natural light, prefers fenced yard, wants comps sent before Thursday.”',
        previewStatus: 'Logged • Follow-up set for Wednesday',
      },
    ],
    pillars: [
      { title: 'Works inside your chat apps', body: 'Message Mendly over WhatsApp, Telegram, or web without learning complex software.' },
      { title: 'Listing copy on demand', body: 'Turn bullet points and photos into MLS remarks and neighborhood highlights.' },
      { title: 'Calm daily priorities', body: 'Know exactly who to call first each morning.' },
    ],
  },
  'sales-managers': {
    slug: 'sales-managers',
    label: 'For Sales Managers',
    eyebrow: 'Solutions • Sales Managers',
    headline: 'Give your team consistent speed-to-lead without micromanaging.',
    subheading:
      'Keep follow-up standards high across every agent while giving managers clean visibility into pipeline momentum.',
    metrics: [
      { value: '3.2x', label: 'Faster first-response consistency' },
      { value: '0', label: 'Leads left unworked overnight' },
      { value: '1 view', label: 'Shared team activity pulse' },
    ],
    workflows: [
      {
        id: 'routing',
        tab: 'Queue Visibility',
        title: 'Spot stalled conversations before deals cool off',
        description:
          'Surface unanswered leads and pending follow-ups automatically so managers can coach proactively.',
        bullets: ['Flags aging buyer threads', 'Standardizes follow-up cadence', 'Keeps coaching concrete'],
        previewSender: 'Pipeline Digest',
        previewMessage: '“4 active buyers haven’t received updated comps in 5 days — drafts queued for reps.”',
        previewStatus: 'Summary sent to Manager',
      },
      {
        id: 'standards',
        tab: 'Consistent Playbooks',
        title: 'Bake your top producer playbook into every draft',
        description:
          'Newer agents sound sharp from day one using shared response frameworks approved by leadership.',
        bullets: ['Shared objection-handling templates', 'Consistent discovery questions', 'Faster onboarding ramp'],
        previewSender: 'Playbook Match',
        previewMessage: '“Seller relocation inquiry matched to Relocation Discovery Template v2.”',
        previewStatus: 'Ready for rep review',
      },
    ],
    pillars: [
      { title: 'Higher response discipline', body: 'Every inquiry gets a thoughtful draft waiting for rep sign-off.' },
      { title: 'Less reporting busywork', body: 'Activity summaries write themselves from real client threads.' },
      { title: 'Repeatable coaching', body: 'Turn winning messages into team-wide starting points.' },
    ],
  },
  admins: {
    slug: 'admins',
    label: 'For Admins',
    eyebrow: 'Solutions • Admins & Coordinators',
    headline: 'Keep checklists, files, and client updates moving on schedule.',
    subheading:
      'Automate repetitive document reminders, status summaries, and cross-party coordination without losing precision.',
    metrics: [
      { value: '45%', label: 'Less manual status chasing' },
      { value: '100%', label: 'Audit-friendly approval trail' },
      { value: '1 click', label: 'Milestone update drafts' },
    ],
    workflows: [
      {
        id: 'checklists',
        tab: 'Transaction Checklists',
        title: 'Track milestones from contract to close',
        description:
          'Generate clear task lists and client-friendly milestone updates whenever a deal moves stages.',
        bullets: ['Inspection & appraisal reminders', 'Document collection nudges', 'Clean handoff summaries'],
        previewSender: 'Transaction Ops',
        previewMessage: '“742 Cedar Ln moved to Under Contract — 6 milestone reminders scheduled.”',
        previewStatus: 'Checklist active',
      },
      {
        id: 'files',
        tab: 'Fast File Lookup',
        title: 'Pull key dates and clauses in seconds',
        description:
          'Ask Mendly for closing dates, earnest money timelines, or seller disclosures without digging through folders.',
        bullets: ['Instant timeline answers', 'Drafts clean vendor reminders', 'Reduces back-and-forth emails'],
        previewSender: 'File Assistant',
        previewMessage: '“Inspection contingency expires Friday at 5:00 PM per signed addendum.”',
        previewStatus: 'Verified from file',
      },
    ],
    pillars: [
      { title: 'Fewer missed deadlines', body: 'Proactive reminders surface critical dates ahead of time.' },
      { title: 'Clear client communication', body: 'Draft polite status updates for buyers, sellers, and lenders.' },
      { title: 'Structured handoffs', body: 'Keep agents and coordinators aligned in one thread.' },
    ],
  },
  'brokerage-heads': {
    slug: 'brokerage-heads',
    label: 'For Brokerage Heads',
    eyebrow: 'Solutions • Brokerage Heads',
    headline: 'Give every agent a modern assistant they actually use every day.',
    subheading:
      'Increase agent productivity, protect brand standards, and differentiate your brokerage with practical AI built for real estate.',
    metrics: [
      { value: 'Days', label: 'To roll out across offices' },
      { value: 'High', label: 'Daily agent adoption via chat' },
      { value: 'Safe', label: 'Approval-gated outbound sends' },
    ],
    workflows: [
      {
        id: 'adoption',
        tab: 'Zero-Friction Rollout',
        title: 'No complex dashboard fatigue for busy agents',
        description:
          'Because Mendly lives inside everyday messaging tools, agents adopt it naturally during their real workday.',
        bullets: ['Works on mobile between showings', 'Minimal training required', 'Scales across office rosters'],
        previewSender: 'Brokerage Rollout',
        previewMessage: '“Onboarding guide & channel invites ready for 45 agents across 3 offices.”',
        previewStatus: 'Rollout ready',
      },
      {
        id: 'brand',
        tab: 'Brand & Guardrails',
        title: 'Keep quality and compliance front and center',
        description:
          'Human-in-the-loop approvals ensure agents review every client-facing draft before it leaves.',
        bullets: ['Explicit send confirmation', 'Consistent brokerage voice', 'Clear disclaimer guardrails'],
        previewSender: 'Approval Gate',
        previewMessage: '“Outbound client messages require one-tap agent confirmation.”',
        previewStatus: 'Policy enforced',
      },
    ],
    pillars: [
      { title: 'Recruiting & retention edge', body: 'Offer meaningful administrative leverage to every producer.' },
      { title: 'Predictable seat plans', body: 'Transparent pricing that scales cleanly as headcount grows.' },
      { title: 'Practical ROI', body: 'More responsive agents convert more of the leads you already pay for.' },
    ],
  },
  marketers: {
    slug: 'marketers',
    label: 'For Marketers',
    eyebrow: 'Solutions • Marketers',
    headline: 'Turn every listing and market update into multi-channel content.',
    subheading:
      'Draft property spotlights, neighborhood guides, and email nurture sequences directly from verified listing notes.',
    metrics: [
      { value: '5x', label: 'Faster listing campaign prep' },
      { value: '4 formats', label: 'MLS, email, social & SMS ready' },
      { value: 'On-brand', label: 'Consistent tone across agents' },
    ],
    workflows: [
      {
        id: 'campaigns',
        tab: 'Listing Campaigns',
        title: 'From property notes to full launch kit in minutes',
        description:
          'Provide highlights once and generate MLS remarks, email blasts, and social captions together.',
        bullets: ['Preserves key property specs', 'Adapts length by channel', 'Easy team review before publish'],
        previewSender: 'Campaign Builder',
        previewMessage: '“Generated MLS remarks, open-house invite email, and 3 Instagram captions.”',
        previewStatus: 'Draft kit ready',
      },
      {
        id: 'nurture',
        tab: 'Lead Nurture',
        title: 'Keep past clients and sphere warm year-round',
        description:
          'Draft seasonal check-ins, local market snapshots, and neighborhood updates tailored to segmented lists.',
        bullets: ['Warm, non-spammy copy', 'Segmented buyer/seller angles', 'Ready for CRM export'],
        previewSender: 'Nurture Draft',
        previewMessage: '“Spring seller equity check-in email tailored for Northside homeowners.”',
        previewStatus: 'Approved for schedule',
      },
    ],
    pillars: [
      { title: 'Consistent brokerage voice', body: 'Keep agent marketing aligned without bottlenecks.' },
      { title: 'Rapid listing turnaround', body: 'Launch new properties the same day photos arrive.' },
      { title: 'Human polish included', body: 'Every piece starts strong and remains easy to tweak.' },
    ],
  },
};

export const resourcesPageContent = {
  seo: {
    title: 'Resources | Mendly',
    description:
      'Guides, playbooks, templates, and articles to help real estate agents and teams automate follow-ups safely.',
  },
  eyebrow: 'Resources',
  heading: 'Playbooks, templates, and practical guides for modern agents.',
  subheading:
    'Everything here uses placeholder resources you can customize with your team’s own downloads and links.',
  categories: ['All', 'Playbooks', 'Templates', 'Guides'] as const,
  items: [
    {
      id: 'speed-to-lead',
      category: 'Playbooks',
      title: 'The 60-Second Lead Response Playbook',
      description: 'How top solo agents and teams acknowledge inquiries fast while keeping every message personal.',
      readTime: '6 min read',
      href: '/blog',
    },
    {
      id: 'listing-kit',
      category: 'Templates',
      title: 'Listing Launch Copy & Seller Update Templates',
      description: 'Reusable prompts and weekly seller report outlines you can drop straight into Mendly.',
      readTime: 'Template pack',
      href: '/features',
    },
    {
      id: 'approval-workflow',
      category: 'Guides',
      title: 'Setting Up Human-in-the-Loop AI Safely',
      description: 'Why approval gates protect client trust, brand tone, and brokerage compliance.',
      readTime: '5 min read',
      href: '/how-it-works',
    },
    {
      id: 'team-handoff',
      category: 'Playbooks',
      title: 'Smooth Agent-to-Coordinator Transaction Handoffs',
      description: 'Eliminate missing dates and repeated questions once an offer goes under contract.',
      readTime: '7 min read',
      href: '/cowork',
    },
    {
      id: 'voice-notes',
      category: 'Guides',
      title: 'Turning Car Voice Notes into Clean CRM Updates',
      description: 'A simple end-of-showing habit that saves an hour every evening.',
      readTime: '4 min read',
      href: '/solutions/agents',
    },
    {
      id: 'calculator-guide',
      category: 'Templates',
      title: 'Weekly Time & ROI Audit Worksheet',
      description: 'Estimate admin hours reclaimed across prospecting, listing prep, and client care.',
      readTime: 'Worksheet',
      href: '/#calculator',
    },
  ],
};

export const podcastPageContent = {
  seo: {
    title: 'Podcast | Mendly',
    description:
      'Conversations with top agents, team leaders, and operators on building calm, high-output real estate businesses.',
  },
  eyebrow: 'Podcast • Placeholder Series',
  heading: 'Conversations with agents and operators building calmer, faster teams.',
  subheading:
    'Placeholder episode showcase — swap in your show name, audio links, and guest bios whenever ready.',
  featuredLabel: 'Featured Episode',
  episodes: [
    {
      id: 'ep-12',
      number: 'EP 12',
      duration: '34 min',
      guest: 'Jordan Hale — Managing Broker (Placeholder)',
      title: 'How We Cut First-Response Time Under Two Minutes Without Hiring More ISAs',
      summary:
        'A candid walkthrough of chat-based workflows, morning lead huddles, and why approval gates mattered for agent buy-in.',
      topic: 'Speed to Lead',
    },
    {
      id: 'ep-11',
      number: 'EP 11',
      duration: '28 min',
      guest: 'Elena Brooks — Solo Producer (Placeholder)',
      title: 'Closing 38 Sides Solo Without Working Every Sunday Night',
      summary:
        'Using short voice notes after showings and batching seller updates so evenings stay free.',
      topic: 'Solo Productivity',
    },
    {
      id: 'ep-10',
      number: 'EP 10',
      duration: '41 min',
      guest: 'Marcus Vance — Operations Lead (Placeholder)',
      title: 'Fixing the Agent-to-Coordinator Handoff Once and for All',
      summary:
        'How clean intake checklists prevent missed inspection dates and stressful closing weeks.',
      topic: 'Operations',
    },
    {
      id: 'ep-09',
      number: 'EP 09',
      duration: '31 min',
      guest: 'Priya Nair — Brokerage Marketing Director (Placeholder)',
      title: 'Consistent Listing Marketing Across 60 Independent Agents',
      summary:
        'Building repeatable listing launch kits that agents actually enjoy using.',
      topic: 'Marketing',
    },
  ],
};

export const updatesPageContent = {
  seo: {
    title: 'Product Updates | Mendly',
    description:
      'Latest releases, improvements, and new capabilities shipped across Mendly and Cowork.',
  },
  eyebrow: "What's New",
  heading: 'Product updates & recent releases.',
  subheading:
    'Track new workflows, channel integrations, and quality improvements shipped to your Mendly workspace.',
  filters: ['All', 'New', 'Improvements', 'Integrations'] as const,
  updates: [
    {
      id: 'upd-cowork',
      date: 'Release 2.4',
      category: 'New',
      title: 'Introducing Mendly Cowork for Shared Team Queues',
      description:
        'Collaborate with agents and coordinators inside one shared approval queue, complete with morning briefings and clean handoffs.',
      bullets: ['Shared inbox triage', 'Role-aware task handoffs', 'One-tap approval history'],
    },
    {
      id: 'upd-voice',
      date: 'Release 2.3',
      category: 'Improvements',
      title: 'Faster Voice-to-Task Summaries Between Showings',
      description:
        'Send a 15-second voice memo and automatically extract buyer preferences, follow-up dates, and draft replies.',
      bullets: ['Improved street-name recognition', 'Instant calendar nudge suggestions'],
    },
    {
      id: 'upd-channels',
      date: 'Release 2.2',
      category: 'Integrations',
      title: 'Expanded WhatsApp, SMS & Email Routing',
      description:
        'Unify inbound inquiries across messaging channels with clearer source labels and plan-aware routing.',
      bullets: ['Unified sender badges', 'Faster attachment previews'],
    },
    {
      id: 'upd-mls',
      date: 'Release 2.1',
      category: 'Improvements',
      title: 'Tone-Matched Listing Remarks & Seller Reports',
      description:
        'Save your preferred writing style once so property descriptions and weekly updates sound unmistakably like you.',
      bullets: ['Custom sign-off memory', 'Multi-length social caption variants'],
    },
  ],
};
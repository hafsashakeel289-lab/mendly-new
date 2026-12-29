import type { HomeContent } from '@/types/content';

export const homeContent: HomeContent = {
  hero: {
    eyebrow: 'AI assistant for US real estate agents',
    headlineBefore: 'Run your real estate business ',
    headlineHighlight: 'by text or voice',
    headlineAfter: '.',
    headline: 'Run your real estate business by text or voice.',
    subheading:
      'Message Mendly on Telegram or WhatsApp. It drafts listings and follow-ups, finds files on your computer and tells you who to follow up today. You approve before anything is sent.',
    primaryCta: 'Start 7-day free trial',
    primaryCtaHref: '/start',
    secondaryCta: 'See how it works',
    secondaryCtaHref: '/how-it-works',
    channelLine: 'Plans from $299 a month plus setup. You stay in control.',
    phone: {
      headerTitle: 'mendly.',
      headerSubtitle: 'Telegram · WhatsApp',
      agentLabel: 'You',
      agentMessage: 'Draft a follow-up for the Oak Street buyer.',
      mendlyLabel: 'mendly.',
      mendlyMessage: 'Ready. Review it?',
      approveLabel: 'Approve',
      editLabel: 'Edit',
      approvedNotice: 'Approved in preview — nothing sent from this page.',
      editingNotice: 'Editing opened in preview — change any line before approving.',
      resetLabel: 'Reset preview',
    },
  },
  workflow: {
    eyebrow: 'How it works',
    heading: 'Four steps. All from your phone.',
    subheading:
      'Every request starts as a simple message and finishes only after you approve.',
    phoneHeader: 'mendly.',
    phoneSubheader: 'Your chat thread',
    steps: [
      {
        index: '01',
        title: 'Message it.',
        description:
          'Type or send a voice note, the way you would to an assistant.',
        screenBadge: 'Step 1 of 4 · Input',
        screenSender: 'You',
        screenPrompt: 'Draft a follow-up for the Oak Street buyer.',
        screenReplyTitle: 'Voice or text received',
        screenReplyBody: 'Listening in Telegram or WhatsApp.',
      },
      {
        index: '02',
        title: 'Mendly prepares it.',
        description: 'It finds the details and writes the draft.',
        screenBadge: 'Step 2 of 4 · Preparing',
        screenSender: 'mendly.',
        screenPrompt: 'Checking Oak Street notes and files…',
        screenReplyTitle: 'Follow-up draft prepared',
        screenReplyBody:
          'Details pulled together and ready for you to look over.',
      },
      {
        index: '03',
        title: 'You approve.',
        description: 'Check it, change it or cancel it.',
        screenBadge: 'Step 3 of 4 · Approval gate',
        screenSender: 'mendly.',
        screenPrompt: 'Ready. Review it?',
        screenReplyTitle: 'Nothing sent yet',
        screenReplyBody: 'Waiting on your decision before anything goes out.',
        screenActions: ['Approve', 'Edit', 'Cancel'],
      },
      {
        index: '04',
        title: 'It gets done.',
        description: 'Sent, saved and logged in your dashboard.',
        screenBadge: 'Step 4 of 4 · Complete',
        screenSender: 'mendly.',
        screenPrompt: 'Approved.',
        screenReplyTitle: 'Sent, saved and logged',
        screenReplyBody: 'Updated in your dashboard.',
        screenStatus: 'Done',
      },
    ],
  },
  problem: {
    eyebrow: 'The problem',
    heading: 'Your day is at showings. Your admin is at your desk.',
    subheading: 'Select, hover, or focus any card to see how Mendly handles it.',
    cards: [
      {
        id: 'voice-note',
        problem: "Can't type between showings",
        problemDescription:
          "You're driving or with a client, so notes wait and details get lost.",
        answer: 'Just say it',
        answerDescription:
          'Send a voice note. Mendly turns it into a task for you to review.',
        tapHint: 'Flip for answer',
        backHint: 'Flip back',
      },
      {
        id: 'new-lead',
        problem: 'A new lead is waiting',
        problemDescription:
          "An enquiry arrives while you're busy, and the buyer may contact another agent.",
        answer: 'A reply is drafted',
        answerDescription:
          'Mendly asks about budget and timing. You approve before it sends. Growth and Team plans.',
        tapHint: 'Flip for answer',
        backHint: 'Flip back',
      },
      {
        id: 'follow-up',
        problem: 'Forgot to follow up',
        problemDescription:
          'A promised call slips after a busy day, and the client goes cold.',
        answer: 'Know who is next',
        answerDescription:
          'Ask who to follow up today. Mendly lists them and drafts the message.',
        tapHint: 'Flip for answer',
        backHint: 'Flip back',
      },
      {
        id: 'laptop-file',
        problem: 'The file is on your laptop',
        problemDescription: "A client needs a document while you're out.",
        answer: 'Ask from your phone',
        answerDescription:
          'Mendly finds it and sends it to your chat. Your computer must be on.',
        tapHint: 'Flip for answer',
        backHint: 'Flip back',
      },
    ],
  },
  dayTimeline: {
    eyebrow: 'A day with Mendly',
    heading: 'One ordinary Tuesday.',
    label: 'Example day on the Growth plan',
    items: [
      {
        time: '8:00 AM',
        prompt: '"Who do I call first?"',
        result: 'A ranked list with reasons.',
      },
      {
        time: '11:30 AM',
        prompt: '"Reply to the new buyer."',
        result: 'A draft with budget and timing questions.',
      },
      {
        time: '2:00 PM',
        prompt: '"Send me the Oak Street disclosure."',
        result: 'Found on your computer and sent to your chat.',
      },
      {
        time: '4:15 PM',
        prompt: 'Voice note after a showing.',
        result: 'Recap, follow-up draft, client record updated.',
      },
      {
        time: '6:30 PM',
        prompt: '"What is left?"',
        result: 'Your evening wrap.',
      },
    ],
  },
  computer: {
    eyebrow: 'Your computer',
    heading: 'Left the file at home? Just ask.',
    body: 'With the Mendly desktop app, you can find and send files and run approved tasks from your phone. Your computer needs to be on and online. Mendly only uses the folders and actions you allow.',
    linkLabel: 'See how we keep it safe',
    linkHref: '/trust',
    phoneLabel: 'Phone',
    phoneRequest: '"Send Oak Street disclosure."',
    laptopLabel: 'Your computer',
    laptopFolder: 'Allowed folders only',
    fileBadge: 'Oak-Street-Disclosure.pdf',
    diagramLabel:
      'Diagram showing a gold beam sending a request from your phone to your laptop and a file card returning to your phone.',
  },
  bentoFeatures: {
    eyebrow: 'What you get',
    heading: 'One assistant. Five jobs.',
    note: 'Features vary by plan.',
    items: [
      {
        id: 'get-done',
        title: 'Get things done',
        description: 'voice commands, files, email, scheduling.',
        span: 'wide',
      },
      {
        id: 'win-listings',
        title: 'Win listings',
        description: 'descriptions in your voice and research briefs.',
        span: 'wide',
      },
      {
        id: 'leads-warm',
        title: 'Keep leads warm',
        description: 'follow-up drafts, lead replies and scoring.',
        span: 'third',
      },
      {
        id: 'remember',
        title: 'Remember everyone',
        description: 'client list, key dates, deal tracking.',
        span: 'third',
      },
      {
        id: 'see-business',
        title: 'See your business',
        description: 'morning brief, summaries, charts.',
        span: 'third',
      },
    ],
  },
  controlGate: {
    eyebrow: 'You stay in charge',
    heading: 'Nothing goes out without your tap.',
    pillars: [
      {
        id: 'queue',
        title: 'Approval queue',
        description: 'Every outbound draft waits in one place for your decision.',
      },
      {
        id: 'stop',
        title: 'Instant stop button',
        description: 'Pause actions right away whenever you want.',
      },
      {
        id: 'log',
        title: 'Activity log',
        description: 'A clear record of drafts, approvals, and completed tasks.',
      },
      {
        id: 'workspace',
        title: 'Separate private workspace',
        description: 'Your messages and files stay in your own workspace.',
      },
    ],
    card: {
      label: 'Draft waiting for approval',
      recipient: 'Oak Street buyer follow-up',
      body: 'Ready to send once you press Approve.',
      buttonLabel: 'Approve',
      gateClosedText: 'Gate closed — waiting on your tap',
      gateOpenText: 'Approved — gate opened',
    },
  },
  capabilities: {
    eyebrow: 'Capabilities',
    heading: 'Four quiet jobs handled from the same chat.',
    subheading:
      'Choose a workflow below to inspect how an illustrative request moves from message to draft.',
    tabListLabel: 'Mendly capabilities',
    items: [
      {
        id: 'listings',
        index: '01',
        label: 'Draft listings',
        title: 'Turn rough property notes into a clean draft.',
        summary:
          'Share key facts from a walkthrough over Telegram or WhatsApp and receive a structured listing description to review before publishing.',
        outcomeNote: 'Prepared as a draft inside your chat thread. You review and edit every word.',
        channelLabel: 'Telegram · Example draft',
        exampleCaption: 'Illustrative example using placeholder property details.',
        messages: [
          {
            sender: 'agent',
            text: 'Draft a listing for [Property Address]. 3 bed, 2 bath, morning light in the kitchen, quiet fenced yard. Keep it calm and factual.',
            meta: 'Agent',
          },
          {
            sender: 'mendly',
            text: 'Here is a draft for [Property Address]. Review the copy below and tell me what to adjust before you use it.',
            meta: 'Mendly · Waiting for approval',
          },
        ],
        draftBox: {
          heading: 'Listing draft — [Property Address]',
          lines: [
            'Thoughtfully laid out 3-bedroom, 2-bath residence with bright morning light across the kitchen.',
            'Step outside to a quiet fenced yard suited for unhurried weekends.',
            '[Insert verified square footage, lot size, and disclosure notes]',
          ],
          footer: 'Draft only — not published or sent',
        },
      },
      {
        id: 'follow-ups',
        index: '02',
        label: 'Draft follow-ups',
        title: 'Reply thoughtfully without staring at a blank message.',
        summary:
          'Describe the conversation you just had and Mendly prepares a follow-up draft grounded in the details you give it.',
        outcomeNote: 'Held until you explicitly approve. Nothing is sent automatically.',
        channelLabel: 'WhatsApp · Example draft',
        exampleCaption: 'Illustrative example using placeholder client details.',
        messages: [
          {
            sender: 'agent',
            text: 'Draft a short follow-up to [Client Name] after today’s tour at [Property Address]. Mention we can check the disclosure packet this week.',
            meta: 'Agent',
          },
          {
            sender: 'mendly',
            text: 'Draft prepared for [Client Name]. Nothing has been sent. Reply to edit, hold, or approve.',
            meta: 'Mendly · Approval required',
          },
        ],
        draftBox: {
          heading: 'Follow-up draft — [Client Name]',
          lines: [
            'Hi [Client Name], thanks for walking through [Property Address] with me today.',
            'Whenever you are ready, I can go over the disclosure packet with you later this week and answer any open questions.',
            'Best, [Your Name]',
          ],
          footer: 'Status: Waiting for your approval',
        },
      },
      {
        id: 'files',
        index: '03',
        label: 'Find files',
        title: 'Pull up documents on your computer from your phone.',
        summary:
          'Ask for a disclosure, floor plan, inspection summary, or contract folder without driving back to your desk to dig through directories.',
        outcomeNote: 'Connects to folders on your computer using [file access setup details].',
        channelLabel: 'Telegram · Example lookup',
        exampleCaption: 'Illustrative example showing placeholder file names.',
        messages: [
          {
            sender: 'agent',
            text: 'Find the latest signed disclosure for [Property Address] on my computer.',
            meta: 'Agent',
          },
          {
            sender: 'mendly',
            text: 'Found matching files in [Folder Path]. Tell me which one you want prepared for review.',
            meta: 'Mendly · Local file lookup',
          },
        ],
        draftBox: {
          heading: 'Matching files on your computer',
          lines: [
            '[Property-Address]_Disclosure_Draft.pdf',
            '[Property-Address]_Inspection_Summary.pdf',
            '[Property-Address]_FloorPlan_v2.pdf',
          ],
          footer: 'Nothing is shared externally without your approval',
        },
      },
      {
        id: 'priorities',
        index: '04',
        label: 'Who to follow up with',
        title: 'See which conversations need your attention next.',
        summary:
          'Ask who is due for a check-in and receive a calm, prioritized list so relationships stay warm between transactions.',
        outcomeNote: 'Built from your notes and follow-up cadence in [supported sync details].',
        channelLabel: 'WhatsApp · Example check-in',
        exampleCaption: 'Illustrative example using placeholder contact names.',
        messages: [
          {
            sender: 'agent',
            text: 'Who should I follow up with today?',
            meta: 'Agent',
          },
          {
            sender: 'mendly',
            text: 'Here are the people due for a note. Tell me which one you want me to draft first.',
            meta: 'Mendly · Ready to draft',
          },
        ],
        draftBox: {
          heading: 'Suggested follow-ups',
          lines: [
            '[Buyer Name A] — Toured [Property Address]; asked about timeline.',
            '[Seller Name B] — Waiting on your draft listing notes.',
            '[Past Client C] — Due for a quiet check-in.',
          ],
          footer: 'Pick a name to prepare a draft — nothing sends yet',
        },
      },
    ],
  },
  approval: {
    eyebrow: 'Approval first',
    heading: 'Nothing leaves your thread without your word.',
    subheading:
      'Trust takes years to build in real estate. Mendly prepares the work and stops at the door—every draft waits for you to approve, edit, or hold it back.',
    principles: [
      {
        title: 'No silent sends',
        body: 'Drafts are never dispatched automatically. You review the exact wording and recipient before anything moves.',
      },
      {
        title: 'Edit in plain words',
        body: 'Tighten a sentence, adjust the tone, or rewrite the line yourself right inside the review flow.',
      },
      {
        title: 'Hold when unsure',
        body: 'If timing feels off, keep the draft parked until you are ready to send it.',
      },
    ],
    image: {
      src: '/images/agent-desk.jpg',
      alt: 'Walnut desk beside a tall window in morning light with a laptop, linen notebook, brass pen, and house key on a ceramic tray.',
      caption: 'Calm work starts with clear boundaries.',
    },
    preview: {
      label: 'Interactive approval preview',
      recipientLabel: 'To',
      recipientValue: '[Client Name]',
      subjectLabel: 'Context',
      subjectValue: 'Follow-up after [Property Address] tour',
      channelLabel: 'Requested via',
      channelValue: 'Telegram',
      draftBody:
        'Hi [Client Name], thank you for taking time to see [Property Address] today. I have the disclosure packet located on my computer whenever you would like to review it together. Let me know what time works best for you this week.',
      approveLabel: 'Approve draft',
      holdLabel: 'Hold',
      editLabel: 'Edit text',
      saveEditLabel: 'Save changes',
      cancelEditLabel: 'Cancel',
      resetLabel: 'Reset preview',
      statusDraft: 'Waiting for approval',
      statusApproved: 'Approved in preview',
      statusHeld: 'Held back — not sent',
      approvedNote:
        'In Mendly, approving clears this exact draft for sending. This preview sends nothing.',
      heldNote:
        'This draft stays paused in your thread. Nothing was sent to [Client Name].',
      draftNote:
        'Test how the gate behaves: edit the draft, hold it back, or approve it.',
      disclaimer: 'Interactive demonstration only. No email or message is sent from this website.',
    },
  },
  environment: {
    eyebrow: 'Meet you where you work',
    heading: 'Between showings, in the car, at the kitchen table.',
    body: 'Real estate does not happen inside a single dashboard. Mendly stays inside Telegram and WhatsApp so you can request a draft, find a file, and check who needs a follow-up from wherever your day takes you.',
    ctaLabel: 'Request early access',
    ctaHref: '#waitlist',
    image: {
      src: '/images/residence.jpg',
      alt: 'Sunlit modern American residence living room with pale limestone walls, warm oak flooring, deep forest green armchair, and tall steel-framed garden windows.',
    },
  },
  audience: {
    eyebrow: 'Who it is for',
    cards: [
      {
        id: 'solo',
        title: 'Solo agents',
        description:
          'An assistant without hiring one. Start with Assistant or Growth.',
        ctaLabel: 'For solo agents',
        ctaHref: '/solo-agents',
      },
      {
        id: 'teams',
        title: 'Small teams',
        description:
          'See who owns each lead and where each deal stands. Choose Team.',
        ctaLabel: 'For teams',
        ctaHref: '/teams',
      },
    ],
    brokerageLine: {
      prefix: 'Brokerages:',
      body: 'Need something bigger?',
      linkLabel: 'Talk to us.',
      linkHref: '/contact?topic=brokerage',
    },
  },
  pricing: {
    eyebrow: 'Pricing',
    heading: 'Pick the plan that fits your business.',
    note: '7-day free trial. Setup fees apply.',
    compareLabel: 'Compare plans',
    compareHref: '/pricing',
    tiers: [
      {
        id: 'assistant',
        name: 'Assistant',
        price: '$299',
        cadence: '/month',
      },
      {
        id: 'growth',
        name: 'Growth',
        price: '$399',
        cadence: '/month',
        highlighted: true,
      },
      {
        id: 'team',
        name: 'Team',
        price: '$499',
        cadence: '/month',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Straight answers.',
    subheading: 'The basics before you start a trial.',
    items: [
      {
        id: 'contact-on-its-own',
        question: 'Will it contact my clients on its own?',
        answer: 'No. Messages wait for your approval.',
      },
      {
        id: 'new-software',
        question: 'Do I need to learn new software?',
        answer:
          'Mostly you just message it. The dashboard is there when you want it.',
      },
      {
        id: 'replace-crm',
        question: 'Does it replace my CRM?',
        answer:
          'It does not have to. Growth and Team connect to supported CRMs.',
      },
      {
        id: 'computer-on',
        question: 'Does my computer need to be on?',
        answer: 'Yes, for computer tasks.',
      },
    ],
  },
  finalCta: {
    heading: 'Your next follow-up is one message away.',
    ctaLabel: 'Start 7-day free trial',
    ctaHref: '/start',
    note: 'Guided setup with a real person.',
  },
  waitlist: {
    eyebrow: 'Early access',
    heading: 'Join the Mendly waitlist.',
    subheading:
      'Leave your details to be notified when early access opens for US real estate agents and confirmed pricing is published.',
    privacyNote:
      'Your details are used only to contact you about Mendly early access. See [Privacy Policy URL] once published.',
    fields: {
      nameLabel: 'Full name',
      namePlaceholder: 'Your name',
      emailLabel: 'Work email',
      emailPlaceholder: 'you@brokerage.com',
      channelLabel: 'Preferred messaging app',
      channelOptions: [
        { value: 'telegram', label: 'Telegram' },
        { value: 'whatsapp', label: 'WhatsApp' },
        { value: 'either', label: 'Either works' },
      ],
      marketLabel: 'US market or state (optional)',
      marketPlaceholder: 'e.g., Austin, TX',
      noteLabel: 'What takes the most time in your week? (optional)',
      notePlaceholder: 'Drafting listings, client follow-ups, finding files...',
      honeypotLabel: 'Leave this field empty',
    },
    submitLabel: 'Join waitlist',
    submittingLabel: 'Saving your spot…',
    successTitle: 'You are on the waitlist.',
    successBody:
      'Thank you for signing up. We will reach out at your email when early access opens for your channel preference.',
    errorTitle: 'Could not save your request',
    notConfiguredNote:
      'Waitlist storage is not connected in this preview environment yet. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or NEXT_PUBLIC_SUPABASE_ANON_KEY) and run supabase/migrations/0001_create_waitlist_signups.sql to enable live signups.',
    resetLabel: 'Submit another email',
    validationMessages: {
      nameMin: 'Please enter your name (at least 2 characters).',
      emailInvalid: 'Please enter a valid email address.',
      channelInvalid: 'Please choose Telegram, WhatsApp, or Either works.',
      marketMax: 'Please keep your market under 120 characters.',
      noteMax: 'Please keep your note under 500 characters.',
    },
  },
};

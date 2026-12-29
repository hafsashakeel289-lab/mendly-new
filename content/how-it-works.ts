export interface HowItWorksWaveStep {
  number: number;
  title: string;
  description: string;
  detail: string;
  you: string;
  mendly: string;
  outcome: string;
  /** Peak (high, text above circle) or trough (low, text below circle) */
  position: 'high' | 'low';
  /** Coordinates in the shared 1100 x 340 SVG viewBox */
  x: number;
  y: number;
}

export interface HowItWorksWaveContent {
  title: string;
  line: string;
  desktopNote: string;
  columns: {
    you: string;
    mendly: string;
    outcome: string;
  };
  controls: {
    pauseLabel: string;
    playLabel: string;
  };
  steps: HowItWorksWaveStep[];
}

export const HOW_IT_WORKS_VIEWBOX = {
  width: 1100,
  height: 340,
} as const;

/**
 * Symmetric cubic Bezier wave through the exact centers of steps 1–5.
 * Each peak and trough has a horizontal tangent so all 4 segments share
 * equal arc length (25%, 50%, 75%, 100% land dead-center on circles 2–5).
 */
export const HOW_IT_WORKS_WAVE_PATH =
  'M 110 140 C 215 140, 225 206, 330 206 C 435 206, 445 140, 550 140 C 655 140, 665 206, 770 206 C 875 206, 885 140, 990 140';

export const howItWorksWaveContent: HowItWorksWaveContent = {
  title: 'How it works',
  line: 'You stay in charge. Nothing is sent without your approval.',
  desktopNote:
    'Computer file tasks need your computer on with the Mendly desktop app running.',
  columns: {
    you: 'You',
    mendly: 'Mendly',
    outcome: 'What you get',
  },
  controls: {
    pauseLabel: 'Pause',
    playLabel: 'Play',
  },
  steps: [
    {
      number: 1,
      title: 'Message',
      description: 'Text or voice on Telegram or WhatsApp.',
      detail:
        'Type or speak, as you would to an assistant. No forms or menus to learn.',
      you: 'Ask "Who do I follow up today?"',
      mendly: 'Receives your text or voice note',
      outcome: 'Work starts from one message',
      position: 'high',
      x: 110,
      y: 140,
    },
    {
      number: 2,
      title: 'Understand',
      description: 'Mendly picks the task and finds the details.',
      detail: 'Mendly works out what you need.',
      you: 'Nothing more, unless a detail is missing',
      mendly: 'Checks your client list and notes',
      outcome: 'No searching through apps',
      position: 'low',
      x: 330,
      y: 206,
    },
    {
      number: 3,
      title: 'Prepare',
      description: 'It drafts the reply, listing, report or file.',
      detail: 'A draft is prepared for you.',
      you: 'Carry on with your day',
      mendly: 'Writes a follow-up for Sam, a sample client',
      outcome: 'A message ready to review',
      position: 'high',
      x: 550,
      y: 140,
    },
    {
      number: 4,
      title: 'Approve',
      description: 'You check, edit and tap approve.',
      detail: 'Nothing is sent without your approval.',
      you: 'Read, edit and tap approve',
      mendly: 'Waits for your OK',
      outcome: 'Full control of what clients see',
      position: 'low',
      x: 770,
      y: 206,
    },
    {
      number: 5,
      title: 'Done',
      description: 'It is sent, saved and logged in your dashboard.',
      detail: 'The task is finished and recorded.',
      you: 'Move to the next client',
      mendly: 'Sends the message and logs it',
      outcome: 'A clear record in your dashboard',
      position: 'high',
      x: 990,
      y: 140,
    },
  ],
};

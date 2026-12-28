export interface HowItWorksWaveStep {
  number: number;
  title: string;
  description: string;
  /** Peak (high, text above circle) or trough (low, text below circle) */
  position: 'high' | 'low';
  /** Coordinates in the shared 1100 x 320 SVG viewBox */
  x: number;
  y: number;
}

export interface HowItWorksWaveContent {
  title: string;
  line: string;
  steps: HowItWorksWaveStep[];
  panel: {
    title: string;
    text: string;
  };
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
  steps: [
    {
      number: 1,
      title: 'Message',
      description: 'Text or voice on Telegram or WhatsApp.',
      position: 'high',
      x: 110,
      y: 140,
    },
    {
      number: 2,
      title: 'Understand',
      description: 'Mendly picks the task and finds the details.',
      position: 'low',
      x: 330,
      y: 206,
    },
    {
      number: 3,
      title: 'Prepare',
      description: 'It drafts the reply, listing, report or file.',
      position: 'high',
      x: 550,
      y: 140,
    },
    {
      number: 4,
      title: 'Approve',
      description: 'You check, edit and tap approve.',
      position: 'low',
      x: 770,
      y: 206,
    },
    {
      number: 5,
      title: 'Done',
      description: 'It is sent, saved and logged in your dashboard.',
      position: 'high',
      x: 990,
      y: 140,
    },
  ],
  panel: {
    title: 'Your personal computer assistant, in every plan',
    text: 'Ask from your phone to open or find a file, send it to someone, or run an approved action. It works through our desktop app, so your computer must be on. Only actions and folders you allow can be used.',
  },
};

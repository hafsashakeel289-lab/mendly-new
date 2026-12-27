export type AgentState =
  | 'hello'
  | 'listening'
  | 'thinking'
  | 'drafting'
  | 'waiting'
  | 'done'
  | 'locked';

export interface AgentStateCopy {
  bubble: string;
  anchorOffsetX: number;
  anchorOffsetY: number;
}

export interface AgentContent {
  storageKey: string;
  hideLabel: string;
  showLabel: string;
  waitingCard: {
    title: string;
    detail: string;
  };
  states: Record<AgentState, AgentStateCopy>;
}

export const agentContent: AgentContent = {
  storageKey: 'mendly_agent_hidden',
  hideLabel: 'Hide Mendly',
  showLabel: 'Show Mendly',
  waitingCard: {
    title: 'Draft ready',
    detail: 'Waiting for your OK',
  },
  states: {
    hello: {
      bubble: 'Hi, I am Mendly. Scroll and watch me work.',
      anchorOffsetX: 0.78,
      anchorOffsetY: -0.46,
    },
    listening: {
      bubble: 'I am listening.',
      anchorOffsetX: 0.8,
      anchorOffsetY: -0.34,
    },
    thinking: {
      bubble: 'Finding the details...',
      anchorOffsetX: 0.76,
      anchorOffsetY: -0.22,
    },
    drafting: {
      bubble: 'Your draft is ready.',
      anchorOffsetX: 0.8,
      anchorOffsetY: -0.38,
    },
    waiting: {
      bubble: 'Should I send this?',
      anchorOffsetX: 0.78,
      anchorOffsetY: -0.28,
    },
    done: {
      bubble: 'Sent after your OK.',
      anchorOffsetX: 0.76,
      anchorOffsetY: -0.42,
    },
    locked: {
      bubble: 'I only open what you allow.',
      anchorOffsetX: 0.8,
      anchorOffsetY: -0.32,
    },
  },
};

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
}

export interface AgentContent {
  storageKey: string;
  hideLabel: string;
  showLabel: string;
  buttonLabel: string;
  states: Record<AgentState, AgentStateCopy>;
}

export const agentContent: AgentContent = {
  storageKey: 'mendly_agent_hidden',
  hideLabel: 'Hide Mendly',
  showLabel: 'Show Mendly',
  buttonLabel: 'Mendly assistant message',
  states: {
    hello: {
      bubble: 'Hi, I am Mendly. Scroll and watch me work.',
    },
    listening: {
      bubble: 'I am listening.',
    },
    thinking: {
      bubble: 'Finding the details...',
    },
    drafting: {
      bubble: 'Your draft is ready.',
    },
    waiting: {
      bubble: 'Should I send this?',
    },
    done: {
      bubble: 'Sent after your OK.',
    },
    locked: {
      bubble: 'I only open what you allow.',
    },
  },
};

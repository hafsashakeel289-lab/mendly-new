import type { MessagingChannel } from '@/types/content';

export interface WaitlistInput {
  fullName: string;
  email: string;
  channel: MessagingChannel;
  market?: string;
  note?: string;
  website?: string;
}

export interface WaitlistApiResponse {
  ok: boolean;
  message: string;
  code?: 'VALIDATION_ERROR' | 'NOT_CONFIGURED' | 'RATE_LIMITED' | 'DUPLICATE' | 'SERVER_ERROR';
  fieldErrors?: Partial<Record<keyof WaitlistInput, string[]>>;
}

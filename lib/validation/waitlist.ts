import { z } from 'zod';
import { homeContent } from '@/content/home';

const msg = homeContent.waitlist.validationMessages;

export const waitlistSchema = z.object({
  fullName: z.string().trim().min(2, msg.nameMin).max(120, msg.nameMin),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email(msg.emailInvalid)
    .max(254, msg.emailInvalid),
  channel: z.enum(['telegram', 'whatsapp', 'either'], {
    message: msg.channelInvalid,
  }),
  market: z.string().trim().max(120, msg.marketMax).optional(),
  note: z.string().trim().max(500, msg.noteMax).optional(),
  // Honeypot field: real users never fill it.
  website: z.string().max(200).optional(),
});

export type WaitlistSchemaInput = z.infer<typeof waitlistSchema>;

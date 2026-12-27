import { z } from 'zod';
import { contactPageContent } from '@/content/pages';

const msg = contactPageContent.validation;

export const contactTopicEnum = z.enum([
  'general',
  'team',
  'brokerage',
  'booking',
  'security',
]);

export const contactSchema = z.object({
  name: z.string().trim().min(2, msg.nameMin).max(120, msg.nameMin),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email(msg.emailInvalid)
    .max(254, msg.emailInvalid),
  topic: contactTopicEnum,
  message: z.string().trim().min(10, msg.messageMin).max(2000, msg.messageMax),
  // Honeypot: real visitors never fill this field.
  companyWebsite: z.string().max(200).optional(),
  turnstileToken: z.string().max(2048).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type ContactTopic = z.infer<typeof contactTopicEnum>;

import { z } from 'zod';

export const postSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters.')
    .max(160, 'Title must be under 160 characters.'),
  category: z
    .string()
    .trim()
    .min(2, 'Category must be at least 2 characters.')
    .max(60, 'Category must be under 60 characters.'),
  read_time: z
    .string()
    .trim()
    .min(2, 'Enter an estimated read time (e.g. 5 min read).')
    .max(40, 'Read time must be under 40 characters.'),
  author: z
    .string()
    .trim()
    .min(2, 'Author name must be at least 2 characters.')
    .max(100, 'Author name must be under 100 characters.'),
  summary: z
    .string()
    .trim()
    .min(10, 'Summary must be at least 10 characters.')
    .max(400, 'Summary must be under 400 characters.'),
  content: z
    .string()
    .trim()
    .min(20, 'Content must be at least 20 characters.')
    .max(50000, 'Content must be under 50,000 characters.'),
  published: z.boolean(),
});

export type PostFormValues = z.infer<typeof postSchema>;

export const adminLoginSchema = z.object({
  password: z.string().min(1, 'Enter your password.').max(256, 'Invalid password.'),
});

export type AdminLoginValues = z.infer<typeof adminLoginSchema>;
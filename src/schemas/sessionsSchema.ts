import { z } from 'zod';

export const sessionsSchema = z.object({
  mode: z.enum(['online', 'offline'], {
    errorMap: () => ({ message: 'Mode must be either online or offline' }),
  }),
  preferred_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
  preferred_time: z.string().min(3).max(20),
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  interested_country: z.string().min(2, 'Country must be at least 2 characters').max(100),
  message: z.string().max(1000).optional(),
});

export type SessionData = z.infer<typeof sessionsSchema>;
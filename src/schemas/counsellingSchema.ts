import { z } from 'zod';

export const counsellingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(7, 'Phone must be at least 7 characters').max(15),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(200),
  message: z.string().max(1000).optional(),
});

export type CounsellingData = z.infer<typeof counsellingSchema>;
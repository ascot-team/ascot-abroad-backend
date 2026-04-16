import { z } from 'zod';

export const demosSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  mobile: z.string().min(7, 'Mobile must be at least 7 characters').max(15),
  city: z.string().min(2, 'City must be at least 2 characters').max(100),
  preferred_destination: z.string().min(2, 'Destination must be at least 2 characters').max(100),
  batch_type: z.string().min(2, 'Batch type must be at least 2 characters').max(50),
  needs_coaching: z.boolean().default(false),
});

export type DemoData = z.infer<typeof demosSchema>;
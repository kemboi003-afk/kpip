import { z } from 'zod';

export const apiHealthSchema = z.object({
  status: z.literal('ok'),
  mode: z.literal('development-foundation'),
});

export type ApiHealth = z.infer<typeof apiHealthSchema>;

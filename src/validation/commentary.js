import { z } from 'zod';

export const listCommentaryQuerySchema = z.object({
  limit: z.coerce.number().int().positive().max(100).optional(),
});

export const createCommentarySchema = z.object({
  minute: z.number().int().nonnegative(),
  sequence: z.number().int(),
  period: z.string().trim().min(1),
  eventType: z.string().trim().min(1),
  actor: z.string().trim().min(1).nullable().optional(),
  team: z.string().trim().min(1).nullable().optional(),
  message: z.string().trim().min(1),
  metadata: z.record(z.string(), z.unknown()).nullable().optional(),
  tags: z.array(z.string()).optional(),
});

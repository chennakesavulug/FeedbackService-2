
import { z } from 'zod';

export const FeedbackUpdateSchema = z.object({
  category: z.enum([
    'bug',
    'feature_request',
    'praise',
    'other',
  ]).optional(),

  sentiment: z.enum([
    'positive',
    'neutral',
    'negative',
  ]).optional(),

  severity: z.enum([
    'low',
    'medium',
    'high',
  ]).optional(),

  summary: z.string()
    .trim()
    .min(5)
    .max(200)
    .optional(),

  suggestedAction: z.string()
    .trim()
    .min(5)
    .max(300)
    .optional(),

  status: z.enum([
    'new',
    'triaged',
    'resolved',
  ]).optional(),
}).strict().refine(
  (data) => Object.keys(data).length > 0,
  {
    message: 'At least one field must be provided',
  },
);

export type FeedbackUpdate = z.infer<
  typeof FeedbackUpdateSchema
>;

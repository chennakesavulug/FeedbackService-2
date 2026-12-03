import { z } from 'zod';

export const FeedbackExtractionSchema = z.object({
  category: z.enum([
    'bug',
    'feature_request',
    'praise',
    'other'
  ]),

  sentiment: z.enum([
    'positive',
    'neutral',
    'negative'
  ]),

  severity: z.enum([
    'low',
    'medium',
    'high'
  ]),

  summary: z.string().min(5).max(200),

  suggestedAction: z.string().min(5).max(300)
}).strict();

export type FeedbackExtraction = z.infer<
  typeof FeedbackExtractionSchema
>;
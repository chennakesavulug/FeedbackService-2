export type FeedbackCategory =
  | 'bug'
  | 'feature_request'
  | 'praise'
  | 'other';

export type FeedbackSentiment =
  | 'positive'
  | 'neutral'
  | 'negative';

export type FeedbackSeverity =
  | 'low'
  | 'medium'
  | 'high';

export type FeedbackStatus =
  | 'new'
  | 'triaged'
  | 'resolved';

export interface FeedbackRecord {
  id: string;
  submittedAt: string;
  category: FeedbackCategory;
  sentiment: FeedbackSentiment;
  severity: FeedbackSeverity;
  summary: string;
  suggestedAction: string;
  status: FeedbackStatus;
  originalText: string;
}
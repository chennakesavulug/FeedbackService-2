import { VALIDATION_CONFIG } from '../config/validation.config';

export const FEEDBACK_TEXT = {
  title: 'Submit Feedback',

  label: 'Your feedback',

  placeholder:
    'Example: The application crashes whenever I try to log in...',

  characterCountLabel: 'characters',

  submitButton: 'Submit Feedback',

  submittingButton: 'Analyzing...',

  validation: {
    minLength: `Please enter at least ${VALIDATION_CONFIG.feedback.minLength} characters.`,

    maxLength: `Please enter no more than ${VALIDATION_CONFIG.feedback.maxLength} characters.`
  },

  errors: {
    submit:
      'Unable to submit feedback. Please try again.',

    refresh:
      'Feedback was submitted, but the feedback list could not be refreshed. Please refresh the page.'
  }
} as const;

export const FEEDBACK_LIST_TEXT = {
  title: 'Feedback Records',
  empty: 'No feedback submitted yet.',
  editTitle: 'Edit Feedback',

  labels: {
    category: 'Category',
    sentiment: 'Sentiment',
    severity: 'Severity',
    summary: 'Summary',
    suggestedAction: 'Suggested Action',
    status: 'Status',
  },

  buttons: {
    save: 'Save Changes',
    saving: 'Saving...',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
  },

  confirmDelete: 'Delete this feedback?',

  errors: {
    update: 'Unable to update feedback. Please try again.',
    status: 'Unable to update feedback status. Please try again.',
    delete: 'Unable to delete feedback. Please try again.',
  },

  validation: {
    summary: `Summary must contain between ${VALIDATION_CONFIG.feedback.summary.minLength} and ${VALIDATION_CONFIG.feedback.summary.maxLength} characters.`,

    suggestedAction: `Suggested action must contain between ${VALIDATION_CONFIG.feedback.suggestedAction.minLength} and ${VALIDATION_CONFIG.feedback.suggestedAction.maxLength} characters.`,
  },
} as const
// Dropdown options

export const FEEDBACK_CATEGORY_OPTIONS = [
  { label: 'Bug', value: 'bug' },
  { label: 'Feature Request', value: 'feature_request' },
  { label: 'Praise', value: 'praise' },
  { label: 'Other', value: 'other' },
] as const;

export const FEEDBACK_SENTIMENT_OPTIONS = [
  { label: 'Positive', value: 'positive' },
  { label: 'Neutral', value: 'neutral' },
  { label: 'Negative', value: 'negative' },
] as const;

export const FEEDBACK_SEVERITY_OPTIONS = [
  { label: 'Low', value: 'low' },
  { label: 'Medium', value: 'medium' },
  { label: 'High', value: 'high' },
] as const;

export const FEEDBACK_STATUS_OPTIONS = [
  { label: 'New', value: 'new' },
  { label: 'Triaged', value: 'triaged' },
  { label: 'Resolved', value: 'resolved' },
] as const;

export const FEEDBACK_APP_TEXT = {
  title: 'Feedback Intake Service',

  description:
    'Submit, analyze and manage customer feedback.',

  addButton: '+ Add Feedback',

  loading: 'Loading feedback...',

  success: 'Feedback submitted successfully!',

  summary: {
    total: 'Total Feedback',
    new: 'New Feedback',
    resolved: 'Resolved Feedback',
  },

  errors: {
    load: 'Unable to load feedback records.',

    statusRefresh:
      'Status updated, but the feedback list could not be refreshed.',

    updateRefresh:
      'Feedback updated, but the feedback list could not be refreshed.',

    deleteRefresh:
      'Feedback deleted, but the feedback list could not be refreshed.',
  },
} as const;
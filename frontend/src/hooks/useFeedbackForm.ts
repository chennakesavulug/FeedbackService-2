import { useState } from 'react';
import type { SubmitEvent } from 'react';

import { VALIDATION_CONFIG } from '../config/validation.config';
import { FEEDBACK_TEXT } from '../constants/feedback.constants';
import { feedbackApi } from '../services/feedbackApi';

interface UseFeedbackFormProps {
  onCreated: () => Promise<void>;
}

export function useFeedbackForm({ onCreated }: UseFeedbackFormProps) {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle feedback changes and clear existing errors
  function handleMessageChange(value: string) {
    setMessage(value);

    if (error) {
      setError('');
    }
  }

  // Validate and submit feedback
  async function handleSubmit(
    event: SubmitEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const trimmedMessage = message.trim();

    // Minimum length validation
    if (
      trimmedMessage.length <
      VALIDATION_CONFIG.feedback.minLength
    ) {
      setError(FEEDBACK_TEXT.validation.minLength);
      return;
    }

    // Maximum length validation
    if (
      trimmedMessage.length >
      VALIDATION_CONFIG.feedback.maxLength
    ) {
      setError(FEEDBACK_TEXT.validation.maxLength);
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Responsibility 1: Create feedback
      try {
        await feedbackApi.create(trimmedMessage);
      } catch {
        setError(FEEDBACK_TEXT.errors.submit);
        return;
      }

      // Clear the form after successful submission
      setMessage('');

      // Responsibility 2: Refresh feedback list
      try {
        await onCreated();
      } catch {
        setError(FEEDBACK_TEXT.errors.refresh);
      }

    } finally {
      setLoading(false);
    }
  }

  return {
    message,
    loading,
    error,
    handleMessageChange,
    handleSubmit
  };
}
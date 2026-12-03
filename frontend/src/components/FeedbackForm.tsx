import { VALIDATION_CONFIG } from '../config/validation.config';
import { FEEDBACK_TEXT } from '../constants/feedback.constants';
import { useFeedbackForm } from '../hooks/useFeedbackForm';

interface FeedbackFormProps {
  onCreated: () => Promise<void>;
}

function FeedbackForm({ onCreated }: FeedbackFormProps) {

  const {
    message,
    loading,
    error,
    handleMessageChange,
    handleSubmit
  } = useFeedbackForm({ onCreated });

  return (
    <section className="panel">

      <h2>{FEEDBACK_TEXT.title}</h2>

      <form onSubmit={handleSubmit}>

        <label htmlFor="feedback-message">
          {FEEDBACK_TEXT.label}
        </label>

        <textarea
          id="feedback-message"
          value={message}
          onChange={(event) =>
            handleMessageChange(event.target.value)
          }
          placeholder={FEEDBACK_TEXT.placeholder}
          rows={5}
          maxLength={VALIDATION_CONFIG.feedback.maxLength}
          required
        />

        <div className="form-footer">

          <small>
            {message.length}/
            {VALIDATION_CONFIG.feedback.maxLength}{' '}
            {FEEDBACK_TEXT.characterCountLabel}
          </small>

          <button type="submit" disabled={loading}>
            {loading
              ? FEEDBACK_TEXT.submittingButton
              : FEEDBACK_TEXT.submitButton}
          </button>

        </div>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

      </form>

    </section>
  );
}

export default FeedbackForm;
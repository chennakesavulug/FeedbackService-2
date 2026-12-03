import type {
  FeedbackRecord,
  FeedbackStatus,
} from '../types/feedback.types';

import { VALIDATION_CONFIG } from '../config/validation.config';

import {
  FEEDBACK_LIST_TEXT,
  FEEDBACK_CATEGORY_OPTIONS,
  FEEDBACK_SENTIMENT_OPTIONS,
  FEEDBACK_SEVERITY_OPTIONS,
  FEEDBACK_STATUS_OPTIONS,
} from '../constants/feedback.constants';

import Select from './Select';

import { useFeedbackList } from '../hooks/useFeedbackList';

interface FeedbackListProps {
  feedbacks: FeedbackRecord[];

  onStatusChange: (
    id: string,
    status: FeedbackStatus
  ) => Promise<void>;

  onUpdate: (
    id: string,
    changes: import('../types/feedback.types').FeedbackUpdate
  ) => Promise<void>;

  onDelete: (id: string) => Promise<void>;
}

function FeedbackList({
  feedbacks,
  onStatusChange,
  onUpdate,
  onDelete,
}: FeedbackListProps) {

  const {
    editingId,
    editForm,
    saving,
    errors,
    pendingStatusIds,
    pendingDeleteIds,

    handleEdit,
    handleChange,
    handleCancel,
    handleSave,
    handleStatusChange,
    handleDelete,
  } = useFeedbackList({
    onUpdate,
    onStatusChange,
    onDelete,
  });

  if (feedbacks.length === 0) {
    return (
      <section className="panel">
        <h2>{FEEDBACK_LIST_TEXT.title}</h2>

        <p className="empty">
          {FEEDBACK_LIST_TEXT.empty}
        </p>
      </section>
    );
  }

  return (
    <section className="panel">

      <h2>
        {FEEDBACK_LIST_TEXT.title} ({feedbacks.length})
      </h2>

      <div className="feedback-list">

        {feedbacks.map((feedback) => {

          const isEditing = editingId === feedback.id;

          const isBusy =
            pendingStatusIds.has(feedback.id) ||
            pendingDeleteIds.has(feedback.id);

          return (
            <article
              className="feedback-card"
              key={feedback.id}
            >

              {errors[feedback.id] && (
                <p className="error" role="alert">
                  {errors[feedback.id]}
                </p>
              )}

              {isEditing && editForm ? (

                // EDIT MODE
                <div className="feedback-edit-form">

                  <h3>
                    {FEEDBACK_LIST_TEXT.editTitle}
                  </h3>

                  <Select
                    id={`category-${feedback.id}`}
                    label={FEEDBACK_LIST_TEXT.labels.category}
                    value={editForm.category}
                    options={FEEDBACK_CATEGORY_OPTIONS}
                    disabled={saving}
                    onChange={(value) =>
                      handleChange(
                        'category',
                        value as typeof editForm.category
                      )
                    }
                  />

                  <Select
                    id={`sentiment-${feedback.id}`}
                    label={FEEDBACK_LIST_TEXT.labels.sentiment}
                    value={editForm.sentiment}
                    options={FEEDBACK_SENTIMENT_OPTIONS}
                    disabled={saving}
                    onChange={(value) =>
                      handleChange(
                        'sentiment',
                        value as typeof editForm.sentiment
                      )
                    }
                  />

                  <Select
                    id={`severity-${feedback.id}`}
                    label={FEEDBACK_LIST_TEXT.labels.severity}
                    value={editForm.severity}
                    options={FEEDBACK_SEVERITY_OPTIONS}
                    disabled={saving}
                    onChange={(value) =>
                      handleChange(
                        'severity',
                        value as typeof editForm.severity
                      )
                    }
                  />

                  <label htmlFor={`summary-${feedback.id}`}>
                    {FEEDBACK_LIST_TEXT.labels.summary}
                  </label>

                  <textarea
                    id={`summary-${feedback.id}`}
                    value={editForm.summary}
                    minLength={
                      VALIDATION_CONFIG.feedback.summary.minLength
                    }
                    maxLength={
                      VALIDATION_CONFIG.feedback.summary.maxLength
                    }
                    disabled={saving}
                    onChange={(event) =>
                      handleChange('summary', event.target.value)
                    }
                  />

                  <label htmlFor={`action-${feedback.id}`}>
                    {FEEDBACK_LIST_TEXT.labels.suggestedAction}
                  </label>

                  <textarea
                    id={`action-${feedback.id}`}
                    value={editForm.suggestedAction}
                    minLength={
                      VALIDATION_CONFIG.feedback.suggestedAction.minLength
                    }
                    maxLength={
                      VALIDATION_CONFIG.feedback.suggestedAction.maxLength
                    }
                    disabled={saving}
                    onChange={(event) =>
                      handleChange(
                        'suggestedAction',
                        event.target.value
                      )
                    }
                  />

                  <Select
                    id={`edit-status-${feedback.id}`}
                    label={FEEDBACK_LIST_TEXT.labels.status}
                    value={editForm.status}
                    options={FEEDBACK_STATUS_OPTIONS}
                    disabled={saving}
                    onChange={(value) =>
                      handleChange(
                        'status',
                        value as FeedbackStatus
                      )
                    }
                  />

                  <div className="feedback-actions">

                    <button
                      type="button"
                      className="update-button"
                      disabled={saving}
                      onClick={() => void handleSave()}
                    >
                      {saving
                        ? FEEDBACK_LIST_TEXT.buttons.saving
                        : FEEDBACK_LIST_TEXT.buttons.save}
                    </button>

                    <button
                      type="button"
                      className="delete-button"
                      disabled={saving}
                      onClick={handleCancel}
                    >
                      {FEEDBACK_LIST_TEXT.buttons.cancel}
                    </button>

                  </div>

                </div>

              ) : (

                // VIEW MODE
                <>
                  <div className="feedback-header">

                    <div>
                      <h3>{feedback.summary}</h3>

                      <small>
                        {new Date(
                          feedback.submittedAt
                        ).toLocaleString()}
                      </small>
                    </div>

                    <span
                      className={`severity ${feedback.severity}`}
                    >
                      {feedback.severity}
                    </span>

                  </div>

                  <p className="original-text">
                    {feedback.originalText}
                  </p>

                  <div className="feedback-details">

                    <span>
                      <strong>
                        {FEEDBACK_LIST_TEXT.labels.category}:
                      </strong>{' '}
                      {feedback.category}
                    </span>

                    <span>
                      <strong>
                        {FEEDBACK_LIST_TEXT.labels.sentiment}:
                      </strong>{' '}
                      {feedback.sentiment}
                    </span>

                  </div>

                  <div className="suggested-action">
                    <strong>
                      {FEEDBACK_LIST_TEXT.labels.suggestedAction}:
                    </strong>

                    <p>{feedback.suggestedAction}</p>
                  </div>

                  <div className="feedback-actions">

                    <Select
                      id={`status-${feedback.id}`}
                      label={FEEDBACK_LIST_TEXT.labels.status}
                      value={feedback.status}
                      options={FEEDBACK_STATUS_OPTIONS}
                      disabled={isBusy}
                      onChange={(value) =>
                        void handleStatusChange(
                          feedback.id,
                          value as FeedbackStatus
                        )
                      }
                    />

                    <button
                      type="button"
                      className="update-button"
                      disabled={isBusy}
                      onClick={() => handleEdit(feedback)}
                    >
                      {FEEDBACK_LIST_TEXT.buttons.edit}
                    </button>

                    <button
                      type="button"
                      className="delete-button"
                      disabled={isBusy}
                      onClick={() => void handleDelete(feedback.id)}
                    >
                      {FEEDBACK_LIST_TEXT.buttons.delete}
                    </button>

                  </div>
                </>
              )}

            </article>
          );
        })}

      </div>

    </section>
  );
}

export default FeedbackList;
import { useState } from 'react';

import type {
  FeedbackRecord,
  FeedbackStatus,
  FeedbackUpdate,
} from '../types/feedback.types';

import { VALIDATION_CONFIG } from '../config/validation.config';
import { FEEDBACK_LIST_TEXT } from '../constants/feedback.constants';

interface UseFeedbackListProps {
  onUpdate: (
    id: string,
    changes: FeedbackUpdate
  ) => Promise<void>;

  onStatusChange: (
    id: string,
    status: FeedbackStatus
  ) => Promise<void>;

  onDelete: (id: string) => Promise<void>;
}

type EditableFields = Pick<
  FeedbackRecord,
  | 'category'
  | 'sentiment'
  | 'severity'
  | 'summary'
  | 'suggestedAction'
  | 'status'
>;

export function useFeedbackList({
  onUpdate,
  onStatusChange,
  onDelete,
}: UseFeedbackListProps) {

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [editForm, setEditForm] =
    useState<EditableFields | null>(null);

  const [saving, setSaving] = useState(false);

  const [errors, setErrors] =
    useState<Record<string, string>>({});

  const [pendingStatusIds, setPendingStatusIds] =
    useState<Set<string>>(() => new Set());

  const [pendingDeleteIds, setPendingDeleteIds] =
    useState<Set<string>>(() => new Set());

  // SET ERROR
  function setFeedbackError(id: string, message: string) {
    setErrors((previous) => ({
      ...previous,
      [id]: message,
    }));
  }

  // CLEAR ERROR
  function clearFeedbackError(id: string) {
    setErrors((previous) => {
      if (!(id in previous)) return previous;

      const updated = { ...previous };
      delete updated[id];

      return updated;
    });
  }

  // START EDITING
  function handleEdit(feedback: FeedbackRecord) {
    setEditingId(feedback.id);

    setEditForm({
      category: feedback.category,
      sentiment: feedback.sentiment,
      severity: feedback.severity,
      summary: feedback.summary,
      suggestedAction: feedback.suggestedAction,
      status: feedback.status,
    });

    clearFeedbackError(feedback.id);
  }

  // HANDLE FORM CHANGES
  function handleChange<K extends keyof EditableFields>(
    field: K,
    value: EditableFields[K]
  ) {
    if (!editForm) return;

    setEditForm((previous) =>
      previous
        ? {
            ...previous,
            [field]: value,
          }
        : null
    );

    if (editingId) {
      clearFeedbackError(editingId);
    }
  }

  // CANCEL EDITING
  function handleCancel() {
    if (editingId) {
      clearFeedbackError(editingId);
    }

    setEditingId(null);
    setEditForm(null);
  }

  // VALIDATE EDIT FORM
  function validateEditForm(): boolean {
    if (!editForm || !editingId) return false;

    const summaryLength = editForm.summary.trim().length;

    const actionLength =
      editForm.suggestedAction.trim().length;

    const summaryConfig = VALIDATION_CONFIG.feedback.summary;

    const actionConfig =
      VALIDATION_CONFIG.feedback.suggestedAction;

    if (
      summaryLength < summaryConfig.minLength ||
      summaryLength > summaryConfig.maxLength
    ) {
      setFeedbackError(
        editingId,
        FEEDBACK_LIST_TEXT.validation.summary
      );

      return false;
    }

    if (
      actionLength < actionConfig.minLength ||
      actionLength > actionConfig.maxLength
    ) {
      setFeedbackError(
        editingId,
        FEEDBACK_LIST_TEXT.validation.suggestedAction
      );

      return false;
    }

    return true;
  }

  // SAVE UPDATED FEEDBACK
  async function handleSave() {
    if (!editingId || !editForm || saving) return;

    clearFeedbackError(editingId);

    if (!validateEditForm()) return;

    const currentId = editingId;

    const changes: FeedbackUpdate = {
      ...editForm,
      summary: editForm.summary.trim(),
      suggestedAction: editForm.suggestedAction.trim(),
    };

    setSaving(true);

    try {
      await onUpdate(currentId, changes);

      setEditingId(null);
      setEditForm(null);

      clearFeedbackError(currentId);

    } catch {
      setFeedbackError(
        currentId,
        FEEDBACK_LIST_TEXT.errors.update
      );
    } finally {
      setSaving(false);
    }
  }

  // UPDATE FEEDBACK STATUS
  async function handleStatusChange(
    id: string,
    status: FeedbackStatus
  ) {
    clearFeedbackError(id);

    setPendingStatusIds((previous) =>
      new Set(previous).add(id)
    );

    try {
      await onStatusChange(id, status);

      clearFeedbackError(id);

    } catch {
      setFeedbackError(
        id,
        FEEDBACK_LIST_TEXT.errors.status
      );
    } finally {
      setPendingStatusIds((previous) => {
        const updated = new Set(previous);
        updated.delete(id);

        return updated;
      });
    }
  }

  // DELETE FEEDBACK
  async function handleDelete(id: string) {

    const confirmed = window.confirm(
      FEEDBACK_LIST_TEXT.confirmDelete
    );

    if (!confirmed) return;

    clearFeedbackError(id);

    setPendingDeleteIds((previous) =>
      new Set(previous).add(id)
    );

    try {
      await onDelete(id);

      clearFeedbackError(id);

    } catch {
      setFeedbackError(
        id,
        FEEDBACK_LIST_TEXT.errors.delete
      );
    } finally {
      setPendingDeleteIds((previous) => {
        const updated = new Set(previous);
        updated.delete(id);

        return updated;
      });
    }
  }

  return {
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
  };
}
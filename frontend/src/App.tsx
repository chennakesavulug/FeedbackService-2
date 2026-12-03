
import { useCallback, useEffect, useState } from 'react';

import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';

import { feedbackApi } from './services/feedbackApi';

import type {
  FeedbackRecord,
  FeedbackStatus,
  FeedbackUpdate
} from './types/feedback.types';

function App() {
  const [feedbacks, setFeedbacks] = useState<FeedbackRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Load feedback records from backend
  const loadFeedback = useCallback(async () => {
    try {
      setError('');
      setSuccessMessage('');
      const data = await feedbackApi.getAll();

      setFeedbacks(data);
    } catch (err) {
      console.error(err);
      setError('Unable to load feedback records.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFeedback();
  }, [loadFeedback]);

  // Update feedback status
  async function handleStatusChange(
    id: string,
    status: FeedbackStatus
  ) {
    try {
      await feedbackApi.updateStatus(id, status);
      await loadFeedback();
    } catch (err) {
      console.error(err);
      setError('Unable to update feedback status.');
    }
  }
async function handleUpdate(id: string,changes:FeedbackUpdate) {
    try {
      await feedbackApi.update(id, changes)
      await loadFeedback();
    } catch (err) {
      console.error(err);
      setError('Unable to update feedback.');
    }
  }
  // Delete feedback
  async function handleDelete(id: string) {
    try {
      await feedbackApi.delete(id);
      await loadFeedback();
    } catch (err) {
      console.error(err);
      setError('Unable to delete feedback.');
    }
  }

  const newCount = feedbacks.filter(
    (item) => item.status === 'new'
  ).length;

  const resolvedCount = feedbacks.filter(
    (item) => item.status === 'resolved'
  ).length;

  return (
    <main className="container">
      <header className="page-header">
        <h1>Feedback Intake Service</h1>
        <p>
          Submit, analyze and manage customer feedback.
        </p>
      </header>

      <section className="summary-grid">
        <div className="summary-card">
          <span>Total Feedback</span>
          <strong>{feedbacks.length}</strong>
        </div>

        <div className="summary-card">
          <span>New Feedback</span>
          <strong>{newCount}</strong>
        </div>

        <div className="summary-card">
          <span>Resolved Feedback</span>
          <strong>{resolvedCount}</strong>
        </div>
      </section>

      <div className="add-feedback-container">
  <button
  type="button"
  className="add-feedback-btn"
  onClick={() => {
    setShowForm((previous) => !previous);
    setSuccessMessage('');
  }}
  >
    + Add Feedback
  </button>
   {successMessage && (
    <span className="feedback-success" role="status" aria-live="polite">
      ✓ {successMessage}
    </span>
  )}
</div>
<br/>
{showForm && (
  <FeedbackForm
    onCreated={async () => {
      await loadFeedback();
      setShowForm(false);
       setSuccessMessage('Feedback submitted successfully!');
    }}
  />
)}

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Loading feedback...</p>
      ) : (
        <FeedbackList
          feedbacks={feedbacks}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />
      )}
    </main>
  );
}

export default App;


import { describe, it, expect, beforeEach } from 'vitest';
import { FeedbackRepository } from './feedback.repository.js';
import type { FeedbackRecord } from './feedback.types.js';

describe('FeedbackRepository', () => {
  let repository: FeedbackRepository;

  const createTestFeedback = (
    overrides: Partial<FeedbackRecord> = {},
  ): FeedbackRecord => ({
    id: 'FB001',
    submittedAt: '2026-12-03T10:00:00.000Z',
    category: 'bug',
    sentiment: 'negative',
    severity: 'high',
    summary: 'Application login issue',
    suggestedAction: 'Investigate authentication',
    status: 'new',
    originalText: 'Unable to log in to the application',
    ...overrides,
  });

  beforeEach(() => {
    repository = new FeedbackRepository();
  });

  it('REP01 - should create feedback successfully', () => {
    const feedback = createTestFeedback();

    const result = repository.create(feedback);

    expect(result).toEqual(feedback);
    expect(repository.findOne('FB001')).toEqual(feedback);
  });

  it('REP02 - should return all feedback records', () => {
    const feedback1 = createTestFeedback();
    const feedback2 = createTestFeedback({
      id: 'FB002',
      summary: 'Feature request',
      category: 'feature_request',
    });

    repository.create(feedback1);
    repository.create(feedback2);

    expect(repository.findAll()).toHaveLength(2);
    expect(repository.findAll()).toEqual([feedback1, feedback2]);
  });

  it('REP03 - should return feedback by ID', () => {
    const feedback = createTestFeedback();
    repository.create(feedback);

    expect(repository.findOne('FB001')).toEqual(feedback);
  });

  it('REP04 - should return undefined for an unknown ID', () => {
    expect(repository.findOne('UNKNOWN')).toBeUndefined();
  });

  it('REP05 - should update existing feedback', () => {
    repository.create(createTestFeedback());

    const result = repository.update('FB001', {
      summary: 'Updated login issue',
      severity: 'medium',
    });

    expect(result?.summary).toBe('Updated login issue');
    expect(result?.severity).toBe('medium');
  });

  it('REP06 - should return undefined when updating unknown feedback', () => {
    const result = repository.update('UNKNOWN', {
      summary: 'Updated summary',
    });

    expect(result).toBeUndefined();
  });

  it('REP07 - should preserve the original ID during update', () => {
    repository.create(createTestFeedback());

    const result = repository.update('FB001', {
      id: 'FB999',
    });

    expect(result?.id).toBe('FB001');
  });

  it('REP08 - should preserve submittedAt during update', () => {
    repository.create(createTestFeedback());

    const result = repository.update('FB001', {
      submittedAt: '2027-01-01T00:00:00.000Z',
    });

    expect(result?.submittedAt).toBe(
      '2026-12-03T10:00:00.000Z',
    );
  });

  it('REP09 - should update feedback status', () => {
    repository.create(createTestFeedback());

    const result = repository.updateStatus(
      'FB001',
      'resolved',
    );

    expect(result?.status).toBe('resolved');
    expect(repository.findOne('FB001')?.status).toBe('resolved');
  });

  it('REP10 - should return true when deleting existing feedback', () => {
    repository.create(createTestFeedback());

    const result = repository.remove('FB001');

    expect(result).toBe(true);
  });

  it('REP11 - should return false when deleting unknown feedback', () => {
    const result = repository.remove('UNKNOWN');

    expect(result).toBe(false);
  });

  it('REP12 - should not return deleted feedback', () => {
    repository.create(createTestFeedback());

    repository.remove('FB001');

    expect(repository.findOne('FB001')).toBeUndefined();
    expect(repository.findAll()).toHaveLength(0);
  });
});

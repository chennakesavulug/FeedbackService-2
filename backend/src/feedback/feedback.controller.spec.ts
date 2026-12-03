
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { FeedbackController } from './feedback.controller.js';
import { FeedbackService } from './feedback.service.js';

import type { FeedbackRecord } from './feedback.types.js';
import type { FeedbackUpdate } from './feedback.schema.js';

describe('FeedbackController', () => {
  let controller: FeedbackController;

  let service: {
    create: ReturnType<typeof vi.fn>;
    findAll: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
    updateStatus: ReturnType<typeof vi.fn>;
    remove: ReturnType<typeof vi.fn>;
  };

  const mockFeedback: FeedbackRecord = {
    id: 'FB001',
    submittedAt: '2026-12-03T10:00:00.000Z',
    category: 'bug',
    sentiment: 'negative',
    severity: 'high',
    summary: 'Application login issue',
    suggestedAction: 'Investigate authentication',
    status: 'new',
    originalText: 'Unable to log in',
  };

  beforeEach(() => {
    service = {
      create: vi.fn().mockResolvedValue(mockFeedback),
      findAll: vi.fn().mockReturnValue([mockFeedback]),
      findOne: vi.fn().mockReturnValue(mockFeedback),
      update: vi.fn().mockReturnValue(mockFeedback),
      updateStatus: vi.fn().mockReturnValue({
        ...mockFeedback,
        status: 'resolved',
      }),
      remove: vi.fn(),
    };

    controller = new FeedbackController(
      service as unknown as FeedbackService,
    );
  });

  // CREATE FEEDBACK

  describe('create', () => {
    it('should create feedback using the DTO message', async () => {
      const dto = {
        message: 'Unable to log in',
      };

      const result = await controller.create(dto);

      expect(service.create).toHaveBeenCalledWith(
        'Unable to log in',
      );

      expect(result).toEqual(mockFeedback);
    });
  });

  // GET ALL FEEDBACK

  describe('findAll', () => {
    it('should return all feedback records', () => {
      const result = controller.findAll();

      expect(service.findAll).toHaveBeenCalledTimes(1);
      expect(result).toEqual([mockFeedback]);
    });
  });

  // GET FEEDBACK BY ID

  describe('findOne', () => {
    it('should return feedback by ID', () => {
      const result = controller.findOne('FB001');

      expect(service.findOne).toHaveBeenCalledWith('FB001');
      expect(result).toEqual(mockFeedback);
    });
  });

  // UPDATE COMPLETE FEEDBACK

  describe('update', () => {
    it('should update feedback using ID and changes', () => {
      const changes: FeedbackUpdate = {
        summary: 'Updated login issue',
      };

      const result = controller.update('FB001', changes);

      expect(service.update).toHaveBeenCalledWith(
        'FB001',
        changes,
      );

      expect(result).toEqual(mockFeedback);
    });
  });

  // UPDATE STATUS ONLY

  describe('updateStatus', () => {
    it('should update feedback status', () => {
      const dto = {
        status: 'resolved',
      } as const;

      const result = controller.updateStatus('FB001', dto);

      expect(service.updateStatus).toHaveBeenCalledWith(
        'FB001',
        'resolved',
      );

      expect(result.status).toBe('resolved');
    });
  });

  // DELETE FEEDBACK

  describe('remove', () => {
    it('should delete feedback and return success message', () => {
      const result = controller.remove('FB001');

      expect(service.remove).toHaveBeenCalledWith('FB001');

      expect(result).toEqual({
        message: 'Feedback deleted successfully',
      });
    });
  });
});


import {
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';

import { describe, it, expect, beforeEach, vi } from 'vitest';

import { FeedbackService } from './feedback.service.js';
import { AiService } from '../ai/ai.service.js';
import { FeedbackRepository } from './feedback.repository.js';

import type { FeedbackRecord } from './feedback.types.js';

describe('FeedbackService', () => {
  let service: FeedbackService;

  let aiService: {
    extractFeedback: ReturnType<typeof vi.fn>;
  };

  let repository: {
    create: ReturnType<typeof vi.fn>;
    findAll: ReturnType<typeof vi.fn>;
    findOne: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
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
    aiService = {
      extractFeedback: vi.fn().mockResolvedValue({
        category: 'bug',
        sentiment: 'negative',
        severity: 'high',
        summary: 'Application login issue',
        suggestedAction: 'Investigate authentication',
      }),
    };

    repository = {
      create: vi.fn().mockImplementation((record) => record),
      findAll: vi.fn().mockReturnValue([mockFeedback]),
      findOne: vi.fn().mockReturnValue(mockFeedback),
      update: vi.fn().mockReturnValue(mockFeedback),
      remove: vi.fn().mockReturnValue(true),
    };

    service = new FeedbackService(
      aiService as unknown as AiService,
      repository as unknown as FeedbackRepository,
    );
  });

  // CREATE FEEDBACK

  describe('create', () => {
    it('should trim the message before sending it to AI', async () => {
      await service.create('  Unable to log in  ');

      expect(aiService.extractFeedback)
        .toHaveBeenCalledWith('Unable to log in');
    });

    it('should create and return feedback', async () => {
      const result = await service.create('Unable to log in');

      expect(result.category).toBe('bug');
      expect(result.sentiment).toBe('negative');
      expect(result.severity).toBe('high');
      expect(result.status).toBe('new');
      expect(result.originalText).toBe('Unable to log in');
    });

    it('should save the generated feedback in repository', async () => {
      await service.create('Unable to log in');

      expect(repository.create).toHaveBeenCalledTimes(1);
      expect(repository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          originalText: 'Unable to log in',
          status: 'new',
        }),
      );
    });

    it('should generate a feedback ID and submission date', async () => {
      const result = await service.create('Unable to log in');

      expect(result.id).toMatch(/^fb_/);
      expect(new Date(result.submittedAt).toISOString())
        .toBe(result.submittedAt);
    });
  });

  // GET ALL FEEDBACK

  describe('findAll', () => {
    it('should return all feedback records', () => {
      const result = service.findAll();

      expect(result).toEqual([mockFeedback]);
      expect(repository.findAll).toHaveBeenCalledTimes(1);
    });
  });

  // GET FEEDBACK BY ID

  describe('findOne', () => {
    it('should return feedback when ID exists', () => {
      const result = service.findOne('FB001');

      expect(result).toEqual(mockFeedback);
      expect(repository.findOne).toHaveBeenCalledWith('FB001');
    });

    it('should throw NotFoundException when ID does not exist', () => {
      repository.findOne.mockReturnValue(undefined);

      expect(() => service.findOne('INVALID'))
        .toThrow(NotFoundException);
    });
  });

  // UPDATE FEEDBACK

  describe('update', () => {
    it('should update feedback with valid data', () => {
      const changes = {
        summary: 'Updated login issue',
      };

      const result = service.update('FB001', changes);

      expect(repository.update).toHaveBeenCalledWith(
        'FB001',
        changes,
      );
      expect(result).toEqual(mockFeedback);
    });

    it('should throw BadRequestException for invalid summary', () => {
      expect(() =>
        service.update('FB001', {
          summary: 'Bad',
        }),
      ).toThrow(BadRequestException);
    });

    it('should throw BadRequestException for invalid category', () => {
      expect(() =>
        service.update('FB001', {
          category: 'invalid' as FeedbackRecord['category'],
        }),
      ).toThrow(BadRequestException);
    });

    it('should throw BadRequestException for empty update', () => {
      expect(() =>
        service.update('FB001', {}),
      ).toThrow(BadRequestException);
    });

    it('should reject unknown update fields', () => {
      expect(() =>
        service.update('FB001', {
          unknownField: 'value',
        } as never),
      ).toThrow(BadRequestException);
    });

    it('should throw NotFoundException when feedback does not exist', () => {
      repository.findOne.mockReturnValue(undefined);

      expect(() =>
        service.update('INVALID', {
          summary: 'Updated login issue',
        }),
      ).toThrow(NotFoundException);
    });

    it('should throw NotFoundException when repository update fails', () => {
      repository.update.mockReturnValue(undefined);

      expect(() =>
        service.update('FB001', {
          summary: 'Updated login issue',
        }),
      ).toThrow(NotFoundException);
    });
  });

  // UPDATE STATUS

  describe('updateStatus', () => {
    it('should update feedback status', () => {
      service.updateStatus('FB001', 'resolved');

      expect(repository.update).toHaveBeenCalledWith(
        'FB001',
        { status: 'resolved' },
      );
    });
  });

  // DELETE FEEDBACK

  describe('remove', () => {
    it('should delete feedback when ID exists', () => {
      service.remove('FB001');

      expect(repository.remove).toHaveBeenCalledWith('FB001');
    });

    it('should throw NotFoundException when feedback does not exist', () => {
      repository.remove.mockReturnValue(false);

      expect(() => service.remove('INVALID'))
        .toThrow(NotFoundException);
    });
  });
});

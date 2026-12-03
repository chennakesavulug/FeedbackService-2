
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { AiService } from './ai.service.js';

// Mock the OpenAI API
const { mockCreate } = vi.hoisted(() => ({
  mockCreate: vi.fn(),
}));

vi.mock('openai', () => ({
  default: class MockOpenAI {
    chat = {
      completions: {
        create: mockCreate,
      },
    };
  },
}));

describe('AiService', () => {
  let service: AiService;

  let config: {
    get: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    vi.clearAllMocks();

    config = {
      get: vi.fn((key: string, defaultValue: string) => defaultValue),
    };

    vi.spyOn(Logger.prototype, 'log').mockImplementation(() => {});
    vi.spyOn(Logger.prototype, 'warn').mockImplementation(() => {});

    service = new AiService(
      config as unknown as ConfigService,
    );
  });

  const validAiResponse = {
    category: 'bug',
    sentiment: 'negative',
    severity: 'high',
    summary: 'Application login issue',
    suggestedAction: 'Investigate authentication',
  };

  // OPENAI SUCCESS

  describe('extractFeedback - OpenAI', () => {
    it('should return validated feedback from OpenAI', async () => {
      mockCreate.mockResolvedValue({
        choices: [
          {
            message: {
              content: JSON.stringify(validAiResponse),
            },
          },
        ],
      });

      const result = await service.extractFeedback(
        'Unable to log in',
      );

      expect(result).toEqual(validAiResponse);
    });

    it('should use the default OpenAI model', async () => {
      mockCreate.mockResolvedValue({
        choices: [
          {
            message: {
              content: JSON.stringify(validAiResponse),
            },
          },
        ],
      });

      await service.extractFeedback('Unable to log in');

      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          model: 'gpt-4.1-mini',
        }),
      );
    });

    it('should use the configured OpenAI model', async () => {
      config.get.mockImplementation((key: string, defaultValue: string) => {
        if (key === 'OPENAI_MODEL') {
          return 'custom-model';
        }
        return defaultValue;
      });

      service = new AiService(
        config as unknown as ConfigService,
      );

      mockCreate.mockResolvedValue({
        choices: [
          {
            message: {
              content: JSON.stringify(validAiResponse),
            },
          },
        ],
      });

      await service.extractFeedback('Unable to log in');

      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          model: 'custom-model',
        }),
      );
    });

    it('should send the feedback message to OpenAI', async () => {
      mockCreate.mockResolvedValue({
        choices: [
          {
            message: {
              content: JSON.stringify(validAiResponse),
            },
          },
        ],
      });

      await service.extractFeedback('Login is broken');

      expect(mockCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          messages: expect.arrayContaining([
            {
              role: 'user',
              content: 'Login is broken',
            },
          ]),
          response_format: {
            type: 'json_object',
          },
        }),
      );
    });
  });

  // OPENAI FAILURE AND FALLBACK

  describe('local fallback', () => {
    it('should use fallback when OpenAI returns empty content', async () => {
      mockCreate.mockResolvedValue({
        choices: [
          {
            message: {
              content: null,
            },
          },
        ],
      });

      const result = await service.extractFeedback('Application is working');

      expect(result.category).toBe('other');
      expect(result.sentiment).toBe('neutral');
    });

    it('should use fallback when OpenAI returns invalid JSON', async () => {
      mockCreate.mockResolvedValue({
        choices: [
          {
            message: {
              content: 'invalid json',
            },
          },
        ],
      });

      const result = await service.extractFeedback('The application is great');

      expect(result.category).toBe('praise');
      expect(result.sentiment).toBe('positive');
    });

    it('should use fallback when OpenAI response fails schema validation', async () => {
      mockCreate.mockResolvedValue({
        choices: [
          {
            message: {
              content: JSON.stringify({
                category: 'unknown',
                sentiment: 'negative',
                severity: 'high',
                summary: 'Invalid category',
                suggestedAction: 'Review the feedback',
              }),
            },
          },
        ],
      });

      const result = await service.extractFeedback('The application is broken');

      expect(result.category).toBe('bug');
      expect(result.sentiment).toBe('negative');
    });

   it('should use fallback when OpenAI API throws an exception', async () => {
  mockCreate.mockRejectedValue(new Error('API unavailable'));

  const result = await service.extractFeedback(
    'The application has an error',
  );

  expect(result.category).toBe('bug');
  expect(result.severity).toBe('medium');
});

    it('should handle a non-Error exception', async () => {
      mockCreate.mockRejectedValue('Unexpected failure');

      const result = await service.extractFeedback('Application is working');

      expect(result.category).toBe('other');
    });
  });

  // LOCAL CLASSIFICATION

  describe('localClassification', () => {
    it('should classify bug feedback', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'The application has a crash',
      );

      expect(result.category).toBe('bug');
    });

    it('should classify feature request feedback', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'I would like a new feature',
      );

      expect(result.category).toBe('feature_request');
    });

    it('should classify praise feedback', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'Excellent application, thank you',
      );

      expect(result.category).toBe('praise');
      expect(result.sentiment).toBe('positive');
    });

    it('should classify other feedback', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'The application is available',
      );

      expect(result.category).toBe('other');
      expect(result.sentiment).toBe('neutral');
    });

    it('should identify negative sentiment', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'I am frustrated with this problem',
      );

      expect(result.sentiment).toBe('negative');
    });

    it('should identify positive sentiment', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'I am happy with this application',
      );

      expect(result.sentiment).toBe('positive');
    });

    it('should identify neutral sentiment', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'Please review this application',
      );

      expect(result.sentiment).toBe('neutral');
    });

    it('should identify high severity', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'Critical security issue with data loss',
      );

      expect(result.severity).toBe('high');
    });

    it('should identify medium severity', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'The application is slow',
      );

      expect(result.severity).toBe('medium');
    });

    it('should identify low severity by default', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback(
        'The application is available',
      );

      expect(result.severity).toBe('low');
    });

    it('should shorten feedback longer than 150 characters', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const message = 'A'.repeat(200);

      const result = await service.extractFeedback(message);

      expect(result.summary).toBe(`${'A'.repeat(147)}...`);
      expect(result.summary.length).toBe(150);
    });

    it('should preserve feedback shorter than or equal to 150 characters', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const message = 'Application is working correctly';

      const result = await service.extractFeedback(message);

      expect(result.summary).toBe(message);
    });

    it('should return the bug suggested action', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback('Application has a bug');

      expect(result.suggestedAction).toContain('Investigate');
    });

    it('should return the feature request suggested action', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback('Please add a feature');

      expect(result.suggestedAction).toContain('backlog');
    });

    it('should return the praise suggested action', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback('Great application');

      expect(result.suggestedAction).toContain('positive feedback');
    });

    it('should return the default suggested action for other feedback', async () => {
      mockCreate.mockRejectedValue(new Error('API unavailable'));

      const result = await service.extractFeedback('Application is available');

      expect(result.suggestedAction).toContain('appropriate team');
    });
  });
});

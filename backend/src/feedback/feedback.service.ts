
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';

import { AiService } from '../ai/ai.service.js';
import { FeedbackRepository } from './feedback.repository.js';

import {
  FeedbackUpdateSchema,
} from './feedback.schema.js';
import type {
  FeedbackUpdate,
} from './feedback.schema.js';
import type {
  FeedbackRecord,
  FeedbackStatus,
} from './feedback.types.js';

@Injectable()
export class FeedbackService {
  constructor(
    private readonly aiService: AiService,
    private readonly repository: FeedbackRepository,
  ) {}

  // CREATE FEEDBACK
  async create(message: string): Promise<FeedbackRecord> {
    const cleanedMessage = message.trim();

    const extraction =
      await this.aiService.extractFeedback(cleanedMessage);

    const record: FeedbackRecord = {
      id: `fb_${randomUUID()}`,
      submittedAt: new Date().toISOString(),

      category: extraction.category,
      sentiment: extraction.sentiment,
      severity: extraction.severity,

      summary: extraction.summary,
      suggestedAction: extraction.suggestedAction,

      status: 'new',
      originalText: cleanedMessage,
    };

    return this.repository.create(record);
  }

  // GET ALL FEEDBACK
  findAll(): FeedbackRecord[] {
    return this.repository.findAll();
  }

  // GET FEEDBACK BY ID
  findOne(id: string): FeedbackRecord {
    const feedback = this.repository.findOne(id);

    if (!feedback) {
      throw new NotFoundException(
        `Feedback with ID ${id} not found`,
      );
    }

    return feedback;
  }

  // UPDATE ALL EDITABLE FIELDS
  update(
    id: string,
    changes: FeedbackUpdate,
  ): FeedbackRecord {

    // 1. Validate feedback ID
    this.findOne(id);

    // 2. Validate update data
    const validation =
      FeedbackUpdateSchema.safeParse(changes);

    if (!validation.success) {
      throw new BadRequestException({
        message: 'Invalid feedback update',
        errors: validation.error.flatten(),
      });
    }

    // 3. Update repository
    const updated = this.repository.update(
      id,
      validation.data,
    );

    if (!updated) {
      throw new NotFoundException(
        `Feedback with ID ${id} not found`,
      );
    }

    return updated;
  }

  // UPDATE STATUS ONLY
  updateStatus(
    id: string,
    status: FeedbackStatus,
  ): FeedbackRecord {

    return this.update(id, { status });
  }

  // DELETE FEEDBACK
  remove(id: string): void {
    const deleted = this.repository.remove(id);

    if (!deleted) {
      throw new NotFoundException(
        `Feedback with ID ${id} not found`,
      );
    }
  }
}

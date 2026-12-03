
import { Injectable } from '@nestjs/common';

import type {
  FeedbackRecord,
  FeedbackStatus,
} from './feedback.types.js';

@Injectable()
export class FeedbackRepository {
  private readonly feedbacks =
    new Map<string, FeedbackRecord>();

  // CREATE
  create(record: FeedbackRecord): FeedbackRecord {
    this.feedbacks.set(record.id, record);
    return record;
  }

  // READ ALL
  findAll(): FeedbackRecord[] {
    return Array.from(this.feedbacks.values());
  }

  // READ ONE
  findOne(id: string): FeedbackRecord | undefined {
    return this.feedbacks.get(id);
  }

  // UPDATE ALL EDITABLE FIELDS
  update(
    id: string,
    changes: Partial<FeedbackRecord>,
  ): FeedbackRecord | undefined {

    const existing = this.feedbacks.get(id);

    if (!existing) {
      return undefined;
    }

    const updated: FeedbackRecord = {
      ...existing,
      ...changes,

      // Preserve immutable fields
      id: existing.id,
      submittedAt: existing.submittedAt,
    };

    this.feedbacks.set(id, updated);

    return updated;
  }

  // UPDATE STATUS ONLY
  updateStatus(
    id: string,
    status: FeedbackStatus,
  ): FeedbackRecord | undefined {

    return this.update(id, { status });
  }

  // DELETE
  remove(id: string): boolean {
    return this.feedbacks.delete(id);
  }
}

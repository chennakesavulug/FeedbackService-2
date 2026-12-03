import { IsIn } from 'class-validator';

import type { FeedbackStatus } from '../feedback/feedback.types.js';

export class UpdateFeedbackDto {

  @IsIn(['new', 'triaged', 'resolved'])
  status!: FeedbackStatus;
}
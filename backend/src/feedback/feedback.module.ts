
import { Module } from '@nestjs/common';

import { FeedbackController } from './feedback.controller.js';
import { FeedbackService } from './feedback.service.js';
import { FeedbackRepository } from './feedback.repository.js';

import { AiModule } from '../ai/ai.module.js';

@Module({
  imports: [AiModule],
  controllers: [FeedbackController],
  providers: [
    FeedbackService,
    FeedbackRepository
  ],
  exports: [FeedbackService]
})
export class FeedbackModule {}

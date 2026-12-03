
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';

import { FeedbackService } from './feedback.service.js';

import { CreateFeedbackDto } from '../dto/create-feedback.dto.js';
import { UpdateFeedbackDto } from '../dto/update-feedback.dto.js';

import type {
  FeedbackUpdate,
} from './feedback.schema.js';

@Controller('feedback')
export class FeedbackController {
  constructor(
    private readonly service: FeedbackService,
  ) {}

  // CREATE FEEDBACK
  @Post()
  create(@Body() dto: CreateFeedbackDto) {
    return this.service.create(dto.message);
  }

  // GET ALL FEEDBACK
  @Get()
  findAll() {
    return this.service.findAll();
  }

  // GET FEEDBACK BY ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  // UPDATE COMPLETE FEEDBACK
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() changes: FeedbackUpdate,
  ) {
    return this.service.update(id, changes);
  }

  // UPDATE STATUS ONLY
  @Patch(':id')
  updateStatus(
    @Param('id') id: string,
    @Body() dto: UpdateFeedbackDto,
  ) {
    return this.service.updateStatus(
      id,
      dto.status,
    );
  }

  // DELETE FEEDBACK
  @Delete(':id')
  remove(@Param('id') id: string) {
    this.service.remove(id);

    return {
      message: 'Feedback deleted successfully',
    };
  }
}

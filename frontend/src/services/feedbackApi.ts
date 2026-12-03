import axios from 'axios';

import type {
  FeedbackRecord,
  FeedbackStatus,
  FeedbackUpdate
} from '../types/feedback.types';

import { API_ENDPOINTS } from '../constants/api.constants';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error(
    'VITE_API_BASE_URL is not configured.'
  );
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const feedbackApi = {
  async getAll(): Promise<FeedbackRecord[]> {
    const response = await api.get<FeedbackRecord[]>(
      API_ENDPOINTS.FEEDBACK
    );

    return response.data;
  },

  async getById(id: string): Promise<FeedbackRecord> {
    const response = await api.get<FeedbackRecord>(
      `${API_ENDPOINTS.FEEDBACK}/${encodeURIComponent(id)}`
    );

    return response.data;
  },

  async create(message: string): Promise<FeedbackRecord> {
    const response = await api.post<FeedbackRecord>(
      API_ENDPOINTS.FEEDBACK,
      { message }
    );

    return response.data;
  },

  async updateStatus(
    id: string,
    status: FeedbackStatus
  ): Promise<FeedbackRecord> {
    const response = await api.patch<FeedbackRecord>(
      `${API_ENDPOINTS.FEEDBACK}/${encodeURIComponent(id)}`,
      { status }
    );

    return response.data;
  },

  async update(
    id: string,
    changes: FeedbackUpdate
  ): Promise<FeedbackRecord> {
    const response = await api.put<FeedbackRecord>(
      `${API_ENDPOINTS.FEEDBACK}/${encodeURIComponent(id)}`,
      changes
    );

    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(
      `${API_ENDPOINTS.FEEDBACK}/${encodeURIComponent(id)}`
    );
  }
};
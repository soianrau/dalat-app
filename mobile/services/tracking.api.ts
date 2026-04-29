import { api } from './api';

export interface TrackingPayload {
  event: string;
  place_id?: string;
  search_query?: string;
  chat_message?: string;
  metadata?: Record<string, unknown>;
}

export async function postEvent(payload: TrackingPayload, token?: string | null): Promise<void> {
  await api.post<null>('/api/events', payload, token);
}
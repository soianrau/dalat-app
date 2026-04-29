import type { ChatResponse } from '../types/chat';
import { api } from './api';

export async function sendChatMessage(
  message: string,
  token?: string | null,
  conversationId?: string
): Promise<ChatResponse> {
  return api.post<ChatResponse>(
    '/api/chat',
    {
      message,
      conversation_id: conversationId
    },
    token
  );
}
import { create } from 'zustand';
import type { ChatMessage } from '../types/chat';
import { sendChatMessage } from '../services/chat.api';
import { useAuthStore } from './useAuthStore';
import { useTrackingStore } from './useTrackingStore';

interface ChatState {
  messages: ChatMessage[];
  loading: boolean;
  send: (text: string) => Promise<void>;
  clear: () => void;
  init: () => void;
}

function messageId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  loading: false,
  init() {
    if (get().messages.length > 0) return;
    set({
      messages: [
        {
          id: messageId(),
          role: 'bot',
          text: 'Hi 👋\n\nTôi là AI Đà Lạt, trợ lý du lịch trực tuyến 24/7 của bạn.\nĐi đâu, chơi gì, chuẩn bị ra sao, bạn có thể hỏi tôi bất cứ lúc nào.\n\nHãy chia sẻ những dự định nhỏ của bạn, để chúng ta cùng nhau lên kế hoạch cho chuyến đi này nhé.',
          suggestions: ['🏕️ Cẩm nang đi Đà Lạt mùa mưa', '📸 Gợi ý điểm check-in cực chill', '☕ Quán cà phê view đồi thông'],
          timestamp: Date.now()
        }
      ]
    });
  },
  async send(text) {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: messageId(),
      role: 'user',
      text,
      timestamp: Date.now()
    };

    set((state) => ({ messages: [...state.messages, userMsg], loading: true }));

    try {
      const res = await sendChatMessage(text);
      const botMsg: ChatMessage = {
        id: messageId(),
        role: 'bot',
        text: res.message,
        places: res.places,
        suggestions: res.suggestions,
        timestamp: Date.now()
      };

      set((state) => ({ messages: [...state.messages, botMsg], loading: false }));
      useTrackingStore.getState().track('chat_ask', { chatMessage: text });
    } catch (error) {
      set((state) => ({
        loading: false,
        messages: [
          ...state.messages,
          {
            id: messageId(),
            role: 'bot',
            text: `Xin lỗi, đã có lỗi: ${(error as Error).message}`,
            timestamp: Date.now()
          }
        ]
      }));
    }
  },
  clear() {
    set({ messages: [] });
  }
}));
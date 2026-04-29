import { AppState } from 'react-native';
import type { NativeEventSubscription } from 'react-native';
import { create } from 'zustand';
import { postEvent, type TrackingPayload } from '../services/tracking.api';
import { useAuthStore } from './useAuthStore';

interface TrackEventInput {
  placeId?: string;
  query?: string;
  chatMessage?: string;
  metadata?: Record<string, unknown>;
}

interface TrackingState {
  queue: TrackingPayload[];
  started: boolean;
  track: (event: string, data?: TrackEventInput) => void;
  flush: () => Promise<void>;
  start: () => void;
  stop: () => void;
}

let intervalId: ReturnType<typeof setInterval> | null = null;
let appStateSubscription: NativeEventSubscription | null = null;

export const useTrackingStore = create<TrackingState>((set, get) => ({
  queue: [],
  started: false,
  track(event, data = {}) {
    const item: TrackingPayload = {
      event,
      place_id: data.placeId,
      search_query: data.query,
      chat_message: data.chatMessage,
      metadata: data.metadata
    };

    set((state) => ({ queue: [...state.queue, item] }));

    if (get().queue.length >= 10) {
      void get().flush();
    }
  },
  async flush() {
    const token = useAuthStore.getState().token;
    const items = [...get().queue];
    if (!items.length || !token) return;

    set({ queue: [] });

    for (const item of items) {
      try {
        await postEvent(item, token);
      } catch {
        set((state) => ({ queue: [item, ...state.queue] }));
      }
    }
  },
  start() {
    if (get().started) return;
    set({ started: true });

    intervalId = setInterval(() => {
      void get().flush();
    }, 30000);

    appStateSubscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') {
        void get().flush();
      }
    });
  },
  stop() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    if (appStateSubscription) {
      appStateSubscription.remove();
      appStateSubscription = null;
    }
    set({ started: false });
  }
}));
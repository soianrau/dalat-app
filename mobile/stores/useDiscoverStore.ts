import { create } from 'zustand';
import type { Place } from '../types/place';
import type { TimeSlotConfig } from '../constants/timeSlots';
import { TIME_SLOT_CONFIGS } from '../constants/timeSlots';
import { fetchDiscoverFeed, fetchNextSlot, fetchTrending } from '../services/discover.api';
import { useAuthStore } from './useAuthStore';

interface DiscoverState {
  currentSlot: TimeSlotConfig | null;
  places: Place[];
  trendingPlaces: Place[];
  nextSlot: TimeSlotConfig | null;
  nextPlaces: Place[];
  loading: boolean;
  error: string | null;
  fetchFeed: (lat?: number, lng?: number, timeSlotOverride?: string) => Promise<void>;
  fetchTrending: () => Promise<void>;
  refresh: (lat?: number, lng?: number) => Promise<void>;
}

function findSlot(key?: string | null): TimeSlotConfig | null {
  if (!key) return null;
  return TIME_SLOT_CONFIGS.find((slot) => slot.key === key) || null;
}

export const useDiscoverStore = create<DiscoverState>((set, get) => ({
  currentSlot: null,
  places: [],
  trendingPlaces: [],
  nextSlot: null,
  nextPlaces: [],
  loading: false,
  error: null,
  async fetchFeed(lat, lng, timeSlotOverride) {
    set({ loading: true, error: null });
    try {
      const token = useAuthStore.getState().token;
      const [feed, next] = await Promise.all([
        fetchDiscoverFeed({ lat, lng, timeSlot: timeSlotOverride, token, limit: 10 }),
        fetchNextSlot({ lat, lng, token, limit: 3 })
      ]);

      set({
        currentSlot: findSlot(feed.time_slot?.key),
        places: feed.places || [],
        nextSlot: findSlot(feed.next_slot?.key),
        nextPlaces: next.places || [],
        loading: false
      });
    } catch (error) {
      set({ loading: false, error: (error as Error).message });
    }
  },
  async fetchTrending() {
    try {
      const data = await fetchTrending(5);
      set({ trendingPlaces: data.data || [] });
    } catch {
      set({ trendingPlaces: [] });
    }
  },
  async refresh(lat, lng) {
    await Promise.all([get().fetchFeed(lat, lng), get().fetchTrending()]);
  }
}));
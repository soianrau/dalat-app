import { create } from 'zustand';
import type { Place } from '../types/place';
import type { PreferenceProfile } from '../types/user';
import { fetchPreferences, fetchSavedPlaces, savePlace, unsavePlace } from '../services/saved.api';
import { useAuthStore } from './useAuthStore';

interface SavedState {
  items: Place[];
  preferences: PreferenceProfile | null;
  loading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  toggleSave: (placeId: string, currentlySaved: boolean) => Promise<void>;
  isSaved: (placeId: string) => boolean;
}

export const useSavedStore = create<SavedState>((set, get) => ({
  items: [],
  preferences: null,
  loading: false,
  error: null,
  async fetchAll() {
    const token = useAuthStore.getState().token;
    if (!token) return;
    set({ loading: true, error: null });
    try {
      const [saved, prefs] = await Promise.all([fetchSavedPlaces(token), fetchPreferences(token)]);
      set({ items: saved.data || [], preferences: prefs, loading: false });
    } catch (error) {
      set({ loading: false, error: (error as Error).message });
    }
  },
  async toggleSave(placeId, currentlySaved) {
    const token = useAuthStore.getState().token;
    if (!token) return;

    try {
      if (currentlySaved) {
        set((state) => ({ items: state.items.filter((item) => item.id !== placeId) }));
        await unsavePlace(placeId, token);
      } else {
        await savePlace(placeId, token);
        await get().fetchAll();
      }
    } catch {
      // Rollback: refetch on error
      await get().fetchAll();
    }
  },
  isSaved(placeId) {
    return get().items.some((item) => item.id === placeId);
  }
}));
import { create } from 'zustand';
import type { Place } from '../types/place';
import { searchPlaces } from '../services/search.api';
import { fetchPlaces } from '../services/places.api';

interface SearchFilters {
  category?: string;
  vibe?: string;
  audience?: string;
  minRating?: number;
}

interface SearchState {
  query: string;
  filters: SearchFilters;
  results: Place[];
  loading: boolean;
  error: string | null;
  setQuery: (query: string) => void;
  setFilters: (filters: SearchFilters) => void;
  search: () => Promise<void>;
  browseByFilter: (categoryOverride?: string) => Promise<void>;
  clear: () => void;
}

export const useSearchStore = create<SearchState>((set, get) => ({
  query: '',
  filters: {},
  results: [],
  loading: false,
  error: null,
  setQuery(query) {
    set({ query });
  },
  setFilters(filters) {
    set((state) => ({ filters: { ...state.filters, ...filters } }));
  },
  async search() {
    set({ loading: true, error: null });
    try {
      const { query, filters } = get();
      const data = await searchPlaces({
        q: query,
        category: filters.category,
        vibe: filters.vibe,
        audience: filters.audience,
        minRating: filters.minRating,
        limit: 30
      });
      set({ results: data.data || [], loading: false });
    } catch (error) {
      set({ loading: false, error: (error as Error).message });
    }
  },
  async browseByFilter(categoryOverride?: string) {
    set({ loading: true, error: null });
    try {
      const { filters } = get();
      const category = categoryOverride ?? filters.category;
      const data = await fetchPlaces({ category, limit: 30 });
      set({ results: data.data || [], loading: false });
    } catch (error) {
      set({ loading: false, error: (error as Error).message });
    }
  },
  clear() {
    set({ query: '', filters: {}, results: [] });
  }
}));
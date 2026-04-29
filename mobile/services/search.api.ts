import type { Place } from '../types/place';
import { api } from './api';

export async function searchPlaces(params: {
  q?: string;
  category?: string;
  vibe?: string;
  audience?: string;
  minRating?: number;
  limit?: number;
  token?: string | null;
}): Promise<{ data: Place[]; total: number }> {
  const search = new URLSearchParams();
  if (params.q) search.set('q', params.q);
  if (params.category) search.set('category', params.category);
  if (params.vibe) search.set('vibe', params.vibe);
  if (params.audience) search.set('audience', params.audience);
  if (params.minRating) search.set('min_rating', String(params.minRating));
  if (params.limit) search.set('limit', String(params.limit));
  return api.get<{ data: Place[]; total: number }>(`/api/search?${search.toString()}`, params.token);
}
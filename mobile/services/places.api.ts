import type { Place } from '../types/place';
import { api } from './api';

export async function fetchPlaces(params: {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  timeSlot?: string;
  token?: string | null;
}): Promise<{ data: Place[] }> {
  const search = new URLSearchParams();
  if (params.page) search.set('page', String(params.page));
  if (params.limit) search.set('limit', String(params.limit));
  if (params.category) search.set('category', params.category);
  if (params.search) search.set('search', params.search);
  if (params.timeSlot) search.set('time_slot', params.timeSlot);
  return api.get<{ data: Place[] }>(`/api/places?${search.toString()}`, params.token);
}

export async function fetchPlaceDetail(id: string, token?: string | null): Promise<Place> {
  return api.get<Place>(`/api/places/${id}`, token);
}
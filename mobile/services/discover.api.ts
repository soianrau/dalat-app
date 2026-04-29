import type { DiscoverResponse } from '../types/discover';
import type { Place } from '../types/place';
import { api } from './api';

export async function fetchDiscoverFeed(params: {
  lat?: number;
  lng?: number;
  timeSlot?: string;
  token?: string | null;
  limit?: number;
}): Promise<DiscoverResponse> {
  const search = new URLSearchParams();
  if (params.lat != null) search.set('lat', String(params.lat));
  if (params.lng != null) search.set('lng', String(params.lng));
  if (params.timeSlot) search.set('time_slot', params.timeSlot);
  if (params.limit) search.set('limit', String(params.limit));
  return api.get<DiscoverResponse>(`/api/discover?${search.toString()}`, params.token);
}

export async function fetchTrending(limit = 5): Promise<{ data: Place[] }> {
  return api.get<{ data: Place[] }>(`/api/discover/trending?limit=${limit}`);
}

export async function fetchNextSlot(params: {
  lat?: number;
  lng?: number;
  limit?: number;
  token?: string | null;
}): Promise<DiscoverResponse> {
  const search = new URLSearchParams();
  if (params.lat != null) search.set('lat', String(params.lat));
  if (params.lng != null) search.set('lng', String(params.lng));
  if (params.limit) search.set('limit', String(params.limit));
  return api.get<DiscoverResponse>(`/api/discover/next?${search.toString()}`, params.token);
}
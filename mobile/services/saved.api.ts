import type { Place } from '../types/place';
import type { PreferenceProfile } from '../types/user';
import { api } from './api';

export async function savePlace(id: string, token: string): Promise<void> {
  await api.post<null>(`/api/places/${id}/save`, {}, token);
}

export async function unsavePlace(id: string, token: string): Promise<void> {
  await api.del<null>(`/api/places/${id}/save`, token);
}

export async function fetchSavedPlaces(token: string): Promise<{ data: Place[] }> {
  return api.get<{ data: Place[] }>('/api/saved', token);
}

export async function fetchPreferences(token: string): Promise<PreferenceProfile> {
  return api.get<PreferenceProfile>('/api/preferences', token);
}
import type { Place } from './place';

export interface DiscoverResponse {
  time_slot: {
    key: string;
    label: string;
    subtitle: string;
    gradient: [string, string] | [string, string, string];
    time_range: string;
  };
  places: Place[];
  next_slot: {
    key: string;
    label: string;
    preview_count?: number;
  };
}
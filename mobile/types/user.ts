export interface User {
  id: string;
  displayName: string;
  email?: string;
  avatarUrl?: string;
}

export interface PreferenceProfile {
  top_categories?: string[];
  top_vibes?: string[];
  category_scores?: Record<string, number>;
  vibe_scores?: Record<string, number>;
  audience_score?: Record<string, number>;
  time_slot_scores?: Record<string, number>;
}
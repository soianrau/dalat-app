import type { Place } from './place';

export interface ChatResponse {
  type: 'places' | 'text' | 'itinerary';
  message: string;
  places: Place[];
  suggestions: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  places?: Place[];
  suggestions?: string[];
  timestamp: number;
}
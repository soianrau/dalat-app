import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { useTrackingStore } from '../stores/useTrackingStore';

export function useTrackView(placeId?: string) {
  useFocusEffect(
    useCallback(() => {
      if (!placeId) return () => undefined;

      useTrackingStore.getState().track('view', { placeId });
      const timer = setTimeout(() => {
        useTrackingStore.getState().track('deep_view', { placeId });
      }, 10000);

      return () => clearTimeout(timer);
    }, [placeId])
  );
}
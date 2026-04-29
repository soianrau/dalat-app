import { useMemo } from 'react';
import { TIME_SLOT_CONFIGS } from '../constants/timeSlots';

export function useTimeSlot(overrideKey?: string) {
  return useMemo(() => {
    if (overrideKey) {
      return TIME_SLOT_CONFIGS.find((slot) => slot.key === overrideKey) || TIME_SLOT_CONFIGS[0];
    }

    const hour = new Date().getHours();
    const slot = TIME_SLOT_CONFIGS.find((item) => {
      if (item.key === 'night') {
        return hour >= 22 || hour <= 4;
      }
      return hour >= item.hours.start && hour <= item.hours.end;
    });

    return slot || TIME_SLOT_CONFIGS[0];
  }, [overrideKey]);
}
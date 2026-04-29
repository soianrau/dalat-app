import { ScrollView, Pressable, StyleSheet, Text } from 'react-native';
import type { TimeSlotConfig } from '../../constants/timeSlots';
import { colors, radius, spacing } from '../../constants/theme';

interface TimeSlotSelectorProps {
  slots: TimeSlotConfig[];
  active: string;
  onSelect: (key: string) => void;
}

export default function TimeSlotSelector({ slots, active, onSelect }: TimeSlotSelectorProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {slots.map((slot) => {
        const isActive = slot.key === active;
        return (
          <Pressable key={slot.key} onPress={() => onSelect(slot.key)} style={[styles.pill, isActive && styles.pillActive]}>
            <Text style={[styles.text, isActive && styles.textActive]}>{slot.emoji} {slot.key}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
    paddingVertical: spacing.sm
  },
  pill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.bgInput,
    borderWidth: 1,
    borderColor: colors.bgCardHover
  },
  pillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryLight
  },
  text: {
    color: colors.textSecondary,
    fontWeight: '600'
  },
  textActive: {
    color: '#fff'
  }
});
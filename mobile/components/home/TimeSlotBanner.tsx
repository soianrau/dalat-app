import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { TimeSlotConfig } from '../../constants/timeSlots';
import { radius, spacing } from '../../constants/theme';

export default function TimeSlotBanner({ slot }: { slot: TimeSlotConfig }) {
  return (
    <LinearGradient colors={slot.gradient} style={styles.container}>
      <Text style={[styles.emoji, { color: slot.textColor }]}>{slot.emoji}</Text>
      <Text style={[styles.title, { color: slot.textColor }]}>{slot.label}</Text>
      <Text style={[styles.subtitle, { color: slot.textColor }]}>{slot.subtitle}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    padding: spacing.base,
    gap: spacing.xs
  },
  emoji: {
    fontSize: 28
  },
  title: {
    fontSize: 24,
    fontWeight: '800'
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '500'
  }
});
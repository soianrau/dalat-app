import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { PreferenceProfile } from '../../types/user';
import { colors, radius, spacing, shadows } from '../../constants/theme';

export default function PreferenceSummary({ preferences }: { preferences: PreferenceProfile | null }) {
  if (!preferences) return null;

  const top = [...(preferences.top_categories || []), ...(preferences.top_vibes || [])].slice(0, 6);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Ionicons name="sparkles" size={20} color={colors.accent} />
        <Text style={styles.title}>Sở thích của bạn</Text>
      </View>
      
      {top.length ? (
        <View style={styles.chipContainer}>
          {top.map((item, index) => (
            <View key={index} style={styles.chip}>
              <Text style={styles.chipText}>{item}</Text>
            </View>
          ))}
        </View>
      ) : (
        <Text style={styles.emptyText}>Đang cập nhật sở thích...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadows.soft
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  title: {
    color: colors.textPrimary,
    fontWeight: '800',
    fontSize: 18,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    backgroundColor: colors.bgCardHover,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'rgba(47, 107, 79, 0.1)',
  },
  chipText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  emptyText: {
    color: colors.textSecondary,
    fontStyle: 'italic',
  }
});
import { ScrollView, Pressable, StyleSheet, Text } from 'react-native';
import { CATEGORIES } from '../../constants/categories';
import { colors, radius, spacing } from '../../constants/theme';

interface FilterChipsProps {
  active?: string;
  onSelect: (value: string) => void;
  onOpenAdvanced: () => void;
}

export default function FilterChips({ active, onSelect, onOpenAdvanced }: FilterChipsProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {CATEGORIES.map((item) => {
        const isActive = item.key === active;
        return (
          <Pressable key={item.key} onPress={() => onSelect(item.key)} style={[styles.chip, isActive && styles.active]}>
            <Text style={[styles.text, isActive && styles.activeText]}>{item.label}</Text>
          </Pressable>
        );
      })}
      <Pressable style={styles.chip} onPress={onOpenAdvanced}>
        <Text style={styles.text}>🎯 Bộ lọc</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.sm,
    paddingVertical: spacing.sm
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.bgCardHover
  },
  active: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryLight
  },
  text: {
    color: colors.textSecondary,
    fontWeight: '600'
  },
  activeText: {
    color: '#fff'
  }
});
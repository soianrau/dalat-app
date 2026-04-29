import { ScrollView, Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';

export default function SuggestionChips({ suggestions, onSelect }: { suggestions: string[]; onSelect: (text: string) => void }) {
  if (!suggestions.length) return null;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {suggestions.map((item, index) => {
        // Simple logic to parse icon and text (e.g. "💡 Suy nghĩ thông minh")
        // If the first character is an emoji, we could treat it as icon.
        // For simplicity, we just render the whole text.
        // Make the first item look slightly different (like the blue active state in mockup)
        const isFirst = index === 0;

        return (
          <Pressable key={item} onPress={() => onSelect(item)} style={[styles.chip, isFirst && styles.firstChip]}>
            <Text style={[styles.text, isFirst && styles.firstChipText]}>{item}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  chip: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  firstChip: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingVertical: 9, // to offset border
  },
  text: {
    color: '#4B5563',
    fontWeight: '600',
    fontSize: 13,
  },
  firstChipText: {
    color: '#3B82F6',
  }
});
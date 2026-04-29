import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../../constants/theme';

const CATEGORIES = [
  { key: 'trending', label: 'Trending', icon: 'flame' },
  { key: 'food', label: 'Ăn uống', icon: 'restaurant' },
  { key: 'hotel', label: 'Khách sạn', icon: 'business' },
  { key: 'checkin', label: 'Check-in', icon: 'camera' },
  { key: 'schedule', label: 'Lịch Trình', icon: 'calendar' },
] as const;

const ICON_COLOR = '#2F6B4F';

export default function CategoryGrid() {
  return (
    <View style={styles.row}>
      {CATEGORIES.map((item) => (
        <Pressable key={item.key} style={styles.item}>
          <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={24} color={ICON_COLOR} />
          <Text style={styles.label}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
  },
  item: {
    alignItems: 'center',
    gap: 6
  },
  label: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '600'
  }
});

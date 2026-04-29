import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../../constants/theme';

export default function OpeningHours({ openingHours }: { openingHours?: Record<string, string[]> | null }) {
  const entries = Object.entries(openingHours || {});
  if (!entries.length) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⏰ Giờ mở cửa</Text>
      {entries.map(([day, value]) => (
        <View key={day} style={styles.row}>
          <Text style={styles.day}>{day}</Text>
          <Text style={styles.value}>{value.join(', ')}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.base
  },
  title: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.sm
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 4
  },
  day: {
    color: colors.textSecondary
  },
  value: {
    color: colors.textPrimary,
    maxWidth: '64%',
    textAlign: 'right'
  }
});
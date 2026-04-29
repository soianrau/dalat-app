import { StyleSheet, Text, View } from 'react-native';
import type { Place } from '../../types/place';
import { colors, radius, spacing } from '../../constants/theme';

export default function QuickInfoRow({ place }: { place: Place }) {
  return (
    <View style={styles.row}>
      <View style={styles.box}><Text style={styles.text}>💰 {place.price_range || '--'}</Text></View>
      <View style={styles.box}><Text style={styles.text}>⏰ {place.opening_hours ? 'Mở cửa' : 'Không rõ'}</Text></View>
      <View style={styles.box}><Text style={styles.text}>👥 {place.audience_tags?.[0] || 'Mọi người'}</Text></View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm
  },
  box: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    padding: spacing.sm
  },
  text: {
    color: colors.textPrimary,
    fontWeight: '600'
  }
});
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../../constants/theme';

export default function TypingIndicator() {
  return (
    <View style={styles.row}>
      <Text style={styles.dot}>●</Text>
      <Text style={styles.dot}>●</Text>
      <Text style={styles.dot}>●</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginVertical: spacing.sm
  },
  dot: {
    color: colors.textMuted,
    fontSize: 12
  }
});
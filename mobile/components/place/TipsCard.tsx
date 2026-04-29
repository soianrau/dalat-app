import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';

export default function TipsCard({ tips }: { tips?: string | null }) {
  if (!tips) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.title}>💡 Tips từ Editor</Text>
      <Text style={styles.content}>{tips}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    padding: spacing.base
  },
  title: {
    color: colors.warning,
    fontWeight: '700'
  },
  content: {
    marginTop: spacing.sm,
    color: colors.textPrimary,
    lineHeight: 21
  }
});
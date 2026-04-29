import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../../constants/theme';

export default function Badge({ text }: { text: string }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: colors.bgInput,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.bgCardHover
  },
  text: {
    color: colors.textSecondary,
    fontSize: 12,
    fontWeight: '600'
  }
});
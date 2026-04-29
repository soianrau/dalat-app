import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../constants/theme';

export default function EmptyState({
  title = 'Không có dữ liệu',
  description = 'Hãy thử bộ lọc khác'
}: {
  title?: string;
  description?: string;
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center'
  },
  title: {
    color: colors.textPrimary,
    fontSize: 17,
    fontWeight: '600'
  },
  description: {
    marginTop: 6,
    color: colors.textSecondary,
    textAlign: 'center'
  }
});
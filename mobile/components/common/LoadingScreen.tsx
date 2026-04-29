import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../constants/theme';
import Skeleton from './Skeleton';

export default function LoadingScreen({ label = 'Đang tải dữ liệu...' }: { label?: string }) {
  return (
    <View style={styles.container}>
      <Skeleton height={22} width="60%" />
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
    gap: 16
  },
  text: {
    color: colors.textSecondary,
    fontSize: 15
  }
});
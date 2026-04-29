import { StyleSheet, Text, View } from 'react-native';
import SafeArea from '../../components/common/SafeArea';
import { colors, radius, spacing } from '../../constants/theme';

export default function ShopScreen() {
  return (
    <SafeArea>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Cửa hàng Đà Lạt</Text>
          <Text style={styles.description}>Tính năng đang được cập nhật. Bạn sẽ sớm đặt đặc sản và voucher tại đây.</Text>
        </View>
      </View>
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.base
  },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: spacing.lg
  },
  title: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '800'
  },
  description: {
    marginTop: spacing.sm,
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20
  }
});

import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';

export default function HomeHeader() {
  return (
    <View style={styles.row}>
      <View style={styles.center}>
        <Text style={styles.tabs}>Đà Lạt xin chào bạn 👋</Text>
        <View style={styles.locationRow}>
          <Ionicons name="partly-sunny" size={14} color={colors.primary} />
          <Text style={styles.location}>18°C • Phố núi mờ sương</Text>
        </View>
      </View>

      <Pressable style={styles.postButton}>
        <Ionicons name="create-outline" size={14} color={colors.bgCard} />
        <Text style={styles.postText}>Đăng bài</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center'
  },
  center: {
    flex: 1,
    marginRight: spacing.md
  },
  tabs: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700'
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2
  },
  location: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 4
  },
  postButton: {
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  postText: {
    color: colors.bgCard,
    fontWeight: '700',
    fontSize: 12
  }
});

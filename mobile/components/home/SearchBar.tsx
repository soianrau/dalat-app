import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { colors, radius, shadows, spacing } from '../../constants/theme';

export default function SearchBar() {
  return (
    <Pressable style={styles.container} onPress={() => router.push('/search')}>
      <Ionicons name="search" size={18} color={colors.textMuted} />
      <Text style={styles.placeholder}>Tìm kiếm ở Đà Lạt...</Text>
      <View style={styles.camera}>
        <Ionicons name="camera-outline" size={16} color={colors.primary} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    ...shadows.soft,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.bgInput,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm
  },
  placeholder: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 14
  },
  camera: {
    width: 30,
    height: 30,
    borderRadius: radius.full,
    backgroundColor: colors.bgCardHover,
    alignItems: 'center',
    justifyContent: 'center'
  }
});

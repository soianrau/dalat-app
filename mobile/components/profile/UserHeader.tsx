import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, shadows } from '../../constants/theme';

export default function UserHeader({ name, email }: { name: string; email?: string }) {
  return (
    <View style={styles.container}>
      <View style={styles.avatarContainer}>
        <Image 
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }} 
          style={styles.avatar} 
          contentFit="cover"
          transition={200}
        />
        <View style={styles.badge}>
          <Ionicons name="camera" size={12} color={colors.bg} />
        </View>
      </View>
      
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.email}>{email || 'dalat.user@example.com'}</Text>

      <Pressable style={styles.editButton} onPress={() => {}}>
        <Text style={styles.editButtonText}>Chỉnh sửa hồ sơ</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: spacing.md,
    ...shadows.soft
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: colors.bg,
  },
  badge: {
    position: 'absolute',
    bottom: 0,
    right: 4,
    backgroundColor: colors.primary,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.bg,
  },
  name: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  email: {
    marginTop: 4,
    color: colors.textSecondary,
    fontSize: 14,
  },
  editButton: {
    marginTop: spacing.base,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
  },
  editButtonText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 14,
  }
});
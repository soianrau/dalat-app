import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../../components/common/Button';
import SafeArea from '../../components/common/SafeArea';
import { colors, spacing } from '../../constants/theme';
import { useAuthStore } from '../../stores/useAuthStore';

export default function WelcomeScreen() {
  async function onGuestPreview() {
    // Bypass auth for preview – sets a temporary guest session
    await useAuthStore.getState().login('guest-preview-token', {
      id: 'guest-user',
      displayName: 'Khách Đà Lạt'
    });
    router.replace('/(tabs)');
  }

  return (
    <SafeArea>
      <View style={styles.container}>
        <Text style={styles.title}>🏔️ DaLat App</Text>
        <Text style={styles.subtitle}>Khám phá Đà Lạt theo khung giờ và vibe của bạn.</Text>
        <Button label="Bắt đầu" onPress={() => router.push('/(auth)/login')} />
        <Button label="Xem trước (không đăng nhập)" onPress={onGuestPreview} variant="secondary" />
      </View>
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.base
  },
  title: {
    color: colors.textPrimary,
    fontSize: 34,
    fontWeight: '800'
  },
  subtitle: {
    color: colors.textSecondary,
    lineHeight: 22
  }
});
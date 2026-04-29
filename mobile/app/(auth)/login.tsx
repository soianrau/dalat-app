import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import SafeArea from '../../components/common/SafeArea';
import Button from '../../components/common/Button';
import { colors, radius, spacing } from '../../constants/theme';
import { adminLogin } from '../../services/auth.api';
import { useAuthStore } from '../../stores/useAuthStore';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function onLogin() {
    setLoading(true);
    try {
      const res = await adminLogin(username, password);
      if (!res.success) {
        throw new Error('Đăng nhập thất bại');
      }

      await useAuthStore.getState().login(res.token, {
        id: 'editor-user',
        displayName: 'Editor Đà Lạt'
      });

      router.replace('/(tabs)');
    } catch (error) {
      Alert.alert('Lỗi', (error as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeArea>
      <View style={styles.container}>
        <Text style={styles.title}>Đăng nhập</Text>
        <TextInput value={username} onChangeText={setUsername} style={styles.input} placeholder="Tên đăng nhập" placeholderTextColor={colors.textMuted} />
        <TextInput value={password} onChangeText={setPassword} secureTextEntry style={styles.input} placeholder="Mật khẩu" placeholderTextColor={colors.textMuted} />
        <Button label={loading ? 'Đang đăng nhập...' : 'Đăng nhập'} onPress={onLogin} disabled={loading} />
      </View>
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.md
  },
  title: {
    color: colors.textPrimary,
    fontSize: 30,
    fontWeight: '800',
    marginBottom: spacing.sm
  },
  input: {
    backgroundColor: colors.bgInput,
    color: colors.textPrimary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.bgCardHover,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.md
  }
});
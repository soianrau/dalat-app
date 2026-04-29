import { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import UserHeader from '../../components/profile/UserHeader';
import PreferenceSummary from '../../components/profile/PreferenceSummary';
import SavedPlaces from '../../components/profile/SavedPlaces';
import SettingsMenu from '../../components/profile/SettingsMenu';
import { spacing, colors } from '../../constants/theme';
import { useAuthStore } from '../../stores/useAuthStore';
import { useSavedStore } from '../../stores/useSavedStore';

export default function ProfileScreen() {
  const { user, logout } = useAuthStore();
  const { items, preferences, fetchAll } = useSavedStore();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    void fetchAll();
  }, []);

  async function onLogout() {
    await logout();
    router.replace('/(auth)/welcome');
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradients.morning} style={[StyleSheet.absoluteFill, { height: 300 }]} />
      <ScrollView contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + spacing.base, paddingBottom: insets.bottom + spacing.xxxl }]}>
        <UserHeader name={user?.displayName || 'Người dùng Đà Lạt'} email={user?.email} />
        
        <View style={styles.body}>
          <PreferenceSummary preferences={preferences} />
          <SavedPlaces places={items} onPress={(id) => router.push(`/place/${id}`)} />
          <SettingsMenu onLogout={onLogout} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg
  },
  scrollContent: {
    flexGrow: 1
  },
  body: {
    paddingHorizontal: spacing.base,
    gap: spacing.lg,
    marginTop: spacing.lg
  }
});
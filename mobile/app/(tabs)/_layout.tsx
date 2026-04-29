import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { colors } from '../../constants/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: colors.bgCard,
          borderTopColor: '#E5E7EB',
          borderTopWidth: 1,
          height: 82,
          paddingTop: 8,
          borderTopLeftRadius: 18,
          borderTopRightRadius: 18
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600'
        },
        tabBarIcon: ({ color, focused }) => {
          const iconMap: Record<string, [keyof typeof Ionicons.glyphMap, keyof typeof Ionicons.glyphMap]> = {
            index: ['home-outline', 'home'],
            explore: ['search-outline', 'search'],
            chat: ['chatbubble-ellipses-outline', 'chatbubble-ellipses'],
            shop: ['bag-outline', 'bag'],
            profile: ['person-outline', 'person']
          };

          const [normal, active] = iconMap[route.name] || ['ellipse-outline', 'ellipse'];
          if (route.name === 'chat') {
            return (
              <View style={styles.centerTab}>
                <Image source={require('../../assets/images/icon-hoiai.png')} style={{ width: 80, height: 80 }} contentFit="contain" />
              </View>
            );
          }

          return <Ionicons name={focused ? active : normal} size={22} color={color} />;
        }
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Trang chủ' }} />
      <Tabs.Screen name="explore" options={{ title: 'Khám phá' }} />
      <Tabs.Screen
        name="chat"
        options={{
          title: '',
          tabBarShowLabel: false,
          tabBarItemStyle: {
            marginTop: -15
          }
        }}
      />
      <Tabs.Screen name="shop" options={{ title: 'Cửa hàng' }} />
      <Tabs.Screen name="profile" options={{ title: 'Cá nhân' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  centerTab: {
    alignItems: 'center',
    justifyContent: 'center'
  }
});

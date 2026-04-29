import { Alert, Linking, Share } from 'react-native';
import type { Place } from '../types/place';

export async function openDirections(place: Place): Promise<void> {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`;
  const ok = await Linking.canOpenURL(url);
  if (!ok) {
    Alert.alert('Lỗi', 'Không thể mở Google Maps');
    return;
  }
  await Linking.openURL(url);
}

export async function callPlace(phone?: string | null): Promise<void> {
  if (!phone) return;
  const url = `tel:${phone}`;
  const ok = await Linking.canOpenURL(url);
  if (!ok) {
    Alert.alert('Lỗi', 'Không thể gọi điện');
    return;
  }
  await Linking.openURL(url);
}

export async function sharePlace(place: Place): Promise<void> {
  await Share.share({
    message: `${place.name} - ${place.address || ''}`
  });
}
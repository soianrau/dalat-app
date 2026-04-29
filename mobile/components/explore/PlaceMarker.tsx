import { StyleSheet, View } from 'react-native';
import { colors } from '../../constants/theme';

export default function PlaceMarker({ category }: { category?: string }) {
  const color = colors.category[(category as keyof typeof colors.category) || 'other'] || colors.info;
  return <View style={[styles.dot, { backgroundColor: color }]} />;
}

const styles = StyleSheet.create({
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#fff'
  }
});
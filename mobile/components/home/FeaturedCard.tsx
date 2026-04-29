import { Image } from 'expo-image';
import { Pressable, StyleSheet } from 'react-native';
import type { Place } from '../../types/place';
import { colors, radius, shadows } from '../../constants/theme';

interface FeaturedCardProps {
  place?: Place;
  onPress?: () => void;
}

export default function FeaturedCard({ onPress }: FeaturedCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={require('../../assets/images/banner-ai2.jpg')} style={styles.image} contentFit="cover" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    ...shadows.card,
    height: 160,
    borderRadius: radius.lg,
    overflow: 'hidden',
    backgroundColor: colors.bgCard
  },
  image: {
    width: '100%',
    height: '100%'
  }
});

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { Place } from '../../types/place';
import { colors, radius, spacing } from '../../constants/theme';
import { formatDistance } from '../../utils/formatters';

export default function PlaceCardCompact({ place, onPress }: { place: Place; onPress: () => void }) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <Image source={{ uri: place.thumbnail || place.images?.[0]?.image }} style={styles.thumb} contentFit="cover" />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{place.name}</Text>
        <Text style={styles.meta}>⭐ {place.rating?.toFixed(1) || '--'} • {formatDistance(place.distance_km)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: radius.sm
  },
  info: {
    flex: 1
  },
  name: {
    color: colors.textPrimary,
    fontWeight: '700'
  },
  meta: {
    marginTop: 2,
    color: colors.textSecondary,
    fontSize: 12
  }
});
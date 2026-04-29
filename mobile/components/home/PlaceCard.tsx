import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import type { Place } from '../../types/place';
import { colors, radius, spacing } from '../../constants/theme';
import { formatDistance, formatPrice, formatRating } from '../../utils/formatters';

interface PlaceCardProps {
  place: Place;
  onPress: () => void;
  onSave?: () => void;
  saved?: boolean;
}

export default function PlaceCard({ place, onPress, onSave, saved = false }: PlaceCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: place.thumbnail || place.images?.[0]?.image }} style={styles.image} contentFit="cover" />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{place.name}</Text>
        <Text style={styles.meta}>{formatRating(place.rating, place.review_count)}</Text>
        <Text style={styles.meta}>{formatPrice(place.price_range, place.avg_price)} • {formatDistance(place.distance_km)}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.tag}>#{place.vibe_tags?.[0] || 'dalat'}</Text>
          {onSave ? (
            <Pressable onPress={onSave} style={styles.saveBtn}>
              <Text style={styles.saveText}>{saved ? '♥' : '♡'}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 260,
    backgroundColor: colors.bgCard,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginRight: spacing.md
  },
  image: {
    width: '100%',
    height: 150
  },
  content: {
    padding: spacing.md,
    gap: 4
  },
  name: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700'
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 13
  },
  bottomRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  tag: {
    color: colors.primaryLight,
    fontWeight: '600'
  },
  saveBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bgInput
  },
  saveText: {
    color: colors.accent,
    fontSize: 16
  }
});
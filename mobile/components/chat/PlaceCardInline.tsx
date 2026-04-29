import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Place } from '../../types/place';
import { colors, radius, spacing } from '../../constants/theme';

export default function PlaceCardInline({ place, onPress }: { place: Place; onPress: () => void }) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.dot} />
      <View style={styles.content}>
        <Text style={styles.name}>{place.name}</Text>
        <Text style={styles.meta}>⭐ {place.rating?.toFixed(1) || '--'} • {place.category}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: radius.md,
    padding: spacing.sm
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.secondary,
    marginRight: spacing.sm
  },
  content: {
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
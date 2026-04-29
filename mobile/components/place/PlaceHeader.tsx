import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Place } from '../../types/place';
import { colors, spacing } from '../../constants/theme';

interface PlaceHeaderProps {
  place: Place;
  saved: boolean;
  onToggleSave: () => void;
  onShare: () => void;
}

export default function PlaceHeader({ place, saved, onToggleSave, onShare }: PlaceHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{place.name}</Text>
        <Text style={styles.meta}>⭐ {place.rating?.toFixed(1)} • {place.review_count} đánh giá</Text>
      </View>
      <Pressable onPress={onToggleSave} style={styles.iconBtn}>
        <Ionicons name={saved ? 'heart' : 'heart-outline'} size={20} color={colors.accent} />
      </Pressable>
      <Pressable onPress={onShare} style={styles.iconBtn}>
        <Ionicons name="share-social-outline" size={20} color={colors.textPrimary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm
  },
  name: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800'
  },
  meta: {
    marginTop: 4,
    color: colors.textSecondary
  },
  iconBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Place } from '../../types/place';
import type { TimeSlotConfig } from '../../constants/timeSlots';
import { colors, spacing } from '../../constants/theme';
import PlaceCardCompact from './PlaceCardCompact';

export default function NextSlotPreview({ slot, places, onPress }: { slot: TimeSlotConfig | null; places: Place[]; onPress: (id: string) => void }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tiếp theo: {slot?.label || 'Khung giờ kế tiếp'}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {places.map((place) => (
          <View style={styles.item} key={place.id}>
            <PlaceCardCompact place={place} onPress={() => onPress(place.id)} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg
  },
  title: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: spacing.sm
  },
  item: {
    width: 240,
    marginRight: spacing.sm
  }
});
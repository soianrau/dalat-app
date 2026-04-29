import { StyleSheet, View } from 'react-native';
import type { Place } from '../../types/place';
import { spacing } from '../../constants/theme';
import DiscoveryCard from './DiscoveryCard';

interface DiscoveryGridProps {
  places: Place[];
  onPress: (id: string) => void;
}

const LEFT_HEIGHTS = [260, 230, 250];
const RIGHT_HEIGHTS = [220, 270, 240];

export default function DiscoveryGrid({ places, onPress }: DiscoveryGridProps) {
  const leftColumn = places.filter((_, index) => index % 2 === 0);
  const rightColumn = places.filter((_, index) => index % 2 === 1);

  return (
    <View style={styles.columns}>
      <View style={styles.column}>
        {leftColumn.map((place, i) => (
          <DiscoveryCard
            key={place.id}
            place={place}
            height={LEFT_HEIGHTS[i % LEFT_HEIGHTS.length]}
            onPress={() => onPress(place.id)}
          />
        ))}
      </View>
      <View style={styles.column}>
        {rightColumn.map((place, i) => (
          <DiscoveryCard
            key={place.id}
            place={place}
            height={RIGHT_HEIGHTS[i % RIGHT_HEIGHTS.length]}
            onPress={() => onPress(place.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  columns: {
    flexDirection: 'row',
    gap: spacing.sm
  },
  column: {
    flex: 1,
    gap: spacing.sm
  }
});

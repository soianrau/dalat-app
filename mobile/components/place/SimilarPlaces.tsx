import { ScrollView, StyleSheet, View } from 'react-native';
import type { Place } from '../../types/place';
import PlaceCardCompact from '../home/PlaceCardCompact';

export default function SimilarPlaces({ places, onPress }: { places: Place[]; onPress: (id: string) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.row}>
        {places.map((item) => (
          <View style={styles.item} key={item.id}>
            <PlaceCardCompact place={item} onPress={() => onPress(item.id)} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8
  },
  item: {
    width: 220
  }
});
import { FlatList } from 'react-native';
import type { Place } from '../../types/place';
import PlaceCardCompact from '../home/PlaceCardCompact';

interface ResultsListProps {
  results: Place[];
  onPress: (id: string) => void;
}

export default function ResultsList({ results, onPress }: ResultsListProps) {
  return (
    <FlatList
      data={results}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PlaceCardCompact place={item} onPress={() => onPress(item.id)} />}
      showsVerticalScrollIndicator={false}
    />
  );
}
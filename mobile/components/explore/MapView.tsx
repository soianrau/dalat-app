import MapView, { Marker } from 'react-native-maps';
import { StyleSheet, View } from 'react-native';
import type { Place } from '../../types/place';
import { layout } from '../../constants/layout';
import PlaceMarker from './PlaceMarker';

interface ExploreMapProps {
  places: Place[];
  onPressMarker: (id: string) => void;
  fullScreen?: boolean;
}

export default function ExploreMapView({ places, onPressMarker, fullScreen }: ExploreMapProps) {
  return (
    <View style={fullScreen ? styles.fullScreenContainer : styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 11.9404,
          longitude: 108.4583,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08
        }}
      >
        {places
          .filter((place) => place.latitude != null && place.longitude != null)
          .map((place) => (
          <Marker key={place.id} coordinate={{ latitude: Number(place.latitude), longitude: Number(place.longitude) }} onPress={() => onPressMarker(place.id)}>
            <PlaceMarker category={place.category} />
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: layout.mapHeight,
    borderRadius: 16,
    overflow: 'hidden'
  },
  fullScreenContainer: {
    flex: 1,
    borderRadius: 0,
    overflow: 'hidden'
  },
  map: {
    flex: 1
  }
});
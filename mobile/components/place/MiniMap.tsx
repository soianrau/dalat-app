import MapView, { Marker } from 'react-native-maps';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Place } from '../../types/place';
import { colors, radius, spacing } from '../../constants/theme';

export default function MiniMap({ place, onPress }: { place: Place; onPress: () => void }) {
  const lat = Number(place.latitude) || 11.9404;
  const lng = Number(place.longitude) || 108.4583;

  return (
    <Pressable style={styles.wrap} onPress={onPress}>
      <MapView
        style={styles.map}
        pointerEvents="none"
        region={{
          latitude: lat,
          longitude: lng,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01
        }}
      >
        <Marker coordinate={{ latitude: lat, longitude: lng }} />
      </MapView>
      <View style={styles.overlay}><Text style={styles.text}>Mở chỉ đường</Text></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: radius.lg,
    overflow: 'hidden'
  },
  map: {
    width: '100%',
    height: 160
  },
  overlay: {
    position: 'absolute',
    right: spacing.sm,
    bottom: spacing.sm,
    backgroundColor: colors.bg,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6
  },
  text: {
    color: colors.textPrimary,
    fontSize: 12,
    fontWeight: '600'
  }
});
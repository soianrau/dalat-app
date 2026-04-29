import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import type { Place } from '../../types/place';
import { radius } from '../../constants/theme';

interface DiscoveryCardProps {
  place: Place;
  onPress: () => void;
  height?: number;
}

export default function DiscoveryCard({ place, onPress, height = 200 }: DiscoveryCardProps) {
  return (
    <Pressable style={[styles.card, { height }]} onPress={onPress}>
      <Image
        source={{ uri: place.thumbnail || place.images?.[0]?.image }}
        style={StyleSheet.absoluteFillObject}
        contentFit="cover"
      />
      
      {/* Top Tag Overlay */}
      <View style={styles.topTag}>
        <Ionicons name="location" size={10} color="#fff" />
        <Text style={styles.tagText}>{getLocationTag(place)}</Text>
      </View>

      {/* Bottom Gradient Overlay */}
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.8)']}
        style={styles.gradient}
      >
        <Text style={styles.name} numberOfLines={2}>{place.name}</Text>
      </LinearGradient>
    </Pressable>
  );
}

function getLocationTag(place: Place) {
  if (place.id === 'sample-1') return 'Trung tâm Đà Lạt';
  if (place.id === 'sample-2') return 'Đồi thông';
  if (place.id === 'sample-3') return 'Hồ Tuyền Lâm';
  if (place.id === 'sample-4') return 'Khu Hòa Bình';
  if (place.id === 'sample-5') return 'Vườn hoa TP';
  if (place.id === 'sample-6') return 'Chợ đêm';
  
  // Real data parsing: try extracting short name, or use category
  if (place.name.length < 15) return place.name;
  return 'Đà Lạt';
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#333',
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: 8,
    position: 'relative'
  },
  topTag: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.full,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  },
  tagText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600'
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    paddingTop: 40,
  },
  name: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
    marginBottom: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6
  },
  avatar: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#fff'
  },
  author: {
    color: '#ddd',
    fontSize: 11,
    flexShrink: 1,
    fontWeight: '500'
  }
});

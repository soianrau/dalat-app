import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import type { Place } from '../../types/place';
import { colors, radius, spacing } from '../../constants/theme';

export default function TrendingSection({ places, onPress }: { places: Place[]; onPress: (id: string) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {places.map((place, index) => {
        return (
          <Pressable key={place.id} style={styles.card} onPress={() => onPress(place.id)}>
            <View style={styles.imageContainer}>
              <Image source={{ uri: place.thumbnail || place.images?.[0]?.image }} style={styles.thumb} contentFit="cover" />
              
              <LinearGradient 
                colors={index === 0 ? ['#E07A5F', '#D46A4F'] : index === 1 ? ['#DFB769', '#CD9E4A'] : ['#8FB996', '#72A17B']} 
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                style={styles.rankBadge}
              >
                <Text style={styles.rankText}>TOP {index + 1}</Text>
              </LinearGradient>
            </View>
            
            <Text style={styles.name} numberOfLines={2}>{place.name}</Text>
            <Text style={styles.meta}>{getCategoryLabel(place.category)}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function getCategoryLabel(category?: string) {
  const map: Record<string, string> = {
    cafe: '☕ Cà phê',
    restaurant: '🍜 Ẩm thực',
    attraction: '🏔️ Tham quan',
    hotel: '🏨 Lưu trú',
    nature: '🌿 Thiên nhiên',
    bar: '🍺 Giải trí'
  };
  return map[category || ''] || '📍 Địa điểm';
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.xs,
    gap: spacing.md
  },
  card: {
    width: 140,
  },
  imageContainer: {
    width: 140,
    height: 140,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: '#E5E7EB',
    marginBottom: spacing.sm,
    position: 'relative'
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  rankBadge: {
    position: 'absolute',
    top: 0,
    left: 0,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderBottomRightRadius: radius.md,
  },
  rankText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.5
  },
  name: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 13,
    lineHeight: 18
  },
  meta: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4
  }
});
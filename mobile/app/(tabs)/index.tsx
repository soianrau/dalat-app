import { useEffect, useMemo } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import SafeArea from '../../components/common/SafeArea';
import HomeHeader from '../../components/home/HomeHeader';
import SearchBar from '../../components/home/SearchBar';
import CategoryGrid from '../../components/home/CategoryGrid';
import FeaturedCard from '../../components/home/FeaturedCard';
import DiscoveryGrid from '../../components/home/DiscoveryGrid';
import TrendingSection from '../../components/home/TrendingSection';
import SectionHeader from '../../components/home/SectionHeader';
import { colors, spacing } from '../../constants/theme';
import { useDiscoverStore } from '../../stores/useDiscoverStore';
import { useLocation } from '../../hooks/useLocation';
import { useTrackingStore } from '../../stores/useTrackingStore';
import type { Place } from '../../types/place';

const SAMPLE_PLACES: Place[] = [
  {
    id: 'sample-1',
    name: 'Đà Lạt | Hòn ngọc xanh trên cao nguyên, nơi bình yên gọi tên...',
    category: 'attraction',
    latitude: 11.9404,
    longitude: 108.4583,
    rating: 4.8,
    review_count: 324,
    thumbnail: 'https://picsum.photos/id/866/800/800',
    vibe_tags: ['romantic', 'peaceful'],
    distance_km: 0
  },
  {
    id: 'sample-2',
    name: 'Cà phê view đồi thông cực chill cuối tuần',
    category: 'cafe',
    latitude: 11.9465,
    longitude: 108.4385,
    rating: 4.6,
    review_count: 156,
    thumbnail: 'https://picsum.photos/id/1060/800/800',
    vibe_tags: ['chill'],
    distance_km: 2.1
  },
  {
    id: 'sample-3',
    name: 'Sunset tuyệt đẹp tại hồ Tuyền Lâm',
    category: 'nature',
    latitude: 11.8986,
    longitude: 108.4270,
    rating: 4.9,
    review_count: 512,
    thumbnail: 'https://picsum.photos/id/1043/800/800',
    vibe_tags: ['nature'],
    distance_km: 5.3
  },
  {
    id: 'sample-4',
    name: 'Bánh mì xíu mại ngon nhất phố cổ Đà Lạt',
    category: 'restaurant',
    latitude: 11.9424,
    longitude: 108.4398,
    rating: 4.5,
    review_count: 287,
    thumbnail: 'https://picsum.photos/id/1068/800/800',
    vibe_tags: ['foodie'],
    distance_km: 1.2
  },
  {
    id: 'sample-5',
    name: 'Vườn hoa thành phố rực rỡ sắc màu',
    category: 'attraction',
    latitude: 11.9459,
    longitude: 108.4359,
    rating: 4.3,
    review_count: 198,
    thumbnail: 'https://picsum.photos/id/152/800/800',
    vibe_tags: ['colorful'],
    distance_km: 0.8
  },
  {
    id: 'sample-6',
    name: 'Chợ đêm Đà Lạt – thiên đường ẩm thực đường phố',
    category: 'restaurant',
    latitude: 11.9430,
    longitude: 108.4426,
    rating: 4.4,
    review_count: 645,
    thumbnail: 'https://picsum.photos/id/122/800/800',
    vibe_tags: ['nightlife'],
    distance_km: 0.5
  }
];

export default function HomeScreen() {
  const { coords } = useLocation();
  const { places, trendingPlaces, loading, fetchFeed, fetchTrending, refresh } = useDiscoverStore();

  useEffect(() => {
    void fetchFeed(coords?.lat, coords?.lng).catch(() => {});
    void fetchTrending().catch(() => {});
  }, [coords?.lat, coords?.lng]);

  const allPlaces = useMemo(() => {
    const merged = [...places, ...trendingPlaces];
    const unique = merged.filter((item, index) => merged.findIndex((t) => t.id === item.id) === index);
    return unique.length > 0 ? unique : SAMPLE_PLACES;
  }, [places, trendingPlaces]);

  const featured = allPlaces[0];
  const discovery = allPlaces.slice(1, 7);

  return (
    <SafeArea>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => refresh(coords?.lat, coords?.lng)} />}
      >
        <HomeHeader />
        <SearchBar />
        <CategoryGrid />

        <FeaturedCard
          place={featured}
          onPress={
            featured && !featured.id.startsWith('sample')
              ? () => {
                  useTrackingStore.getState().track('view', { placeId: featured.id });
                  router.push(`/place/${featured.id}`);
                }
              : undefined
          }
        />

        <SectionHeader title="Đang hot" emoji="🔥" />
        <TrendingSection
          places={allPlaces.slice(1, 4)}
          onPress={(id) => {
            if (!id.startsWith('sample')) {
              useTrackingStore.getState().track('view', { placeId: id });
              router.push(`/place/${id}`);
            }
          }}
        />

        <Text style={styles.sectionTitle}>Khám phá hôm nay</Text>
        <DiscoveryGrid
          places={discovery}
          onPress={(id) => {
            if (!id.startsWith('sample')) {
              useTrackingStore.getState().track('view', { placeId: id });
              router.push(`/place/${id}`);
            }
          }}
        />
      </ScrollView>
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    padding: spacing.base,
    paddingBottom: 100,
    gap: spacing.base
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '800'
  }
});

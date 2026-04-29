import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import SafeArea from '../../components/common/SafeArea';
import LoadingScreen from '../../components/common/LoadingScreen';
import ErrorScreen from '../../components/common/ErrorScreen';
import ImageCarousel from '../../components/place/ImageCarousel';
import PlaceHeader from '../../components/place/PlaceHeader';
import QuickInfoRow from '../../components/place/QuickInfoRow';
import VibeTags from '../../components/place/VibeTags';
import TipsCard from '../../components/place/TipsCard';
import OpeningHours from '../../components/place/OpeningHours';
import MiniMap from '../../components/place/MiniMap';
import ActionButtons from '../../components/place/ActionButtons';
import SimilarPlaces from '../../components/place/SimilarPlaces';
import { colors, spacing } from '../../constants/theme';
import type { Place } from '../../types/place';
import { fetchPlaceDetail } from '../../services/places.api';
import { searchPlaces } from '../../services/search.api';
import { openDirections, callPlace, sharePlace } from '../../utils/linking';
import { useSavedStore } from '../../stores/useSavedStore';
import { useTrackView } from '../../hooks/useTrackView';
import { useTrackingStore } from '../../stores/useTrackingStore';

export default function PlaceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [place, setPlace] = useState<Place | null>(null);
  const [similar, setSimilar] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isSaved, toggleSave } = useSavedStore();

  useTrackView(id);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
      const detail = await fetchPlaceDetail(id);
        setPlace(detail);
        try {
          const related = await searchPlaces({ category: detail.category, vibe: detail.vibe_tags?.[0], limit: 5 });
          setSimilar((related.data ?? []).filter((item) => item.id !== id));
        } catch {
          setSimilar([]);
        }
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, [id]);

  const saved = useMemo(() => isSaved(id), [id, isSaved]);

  if (loading) return <LoadingScreen label="Đang tải chi tiết địa điểm..." />;
  if (!place || error) return <ErrorScreen message={error || 'Không tìm thấy địa điểm'} onRetry={() => router.replace(`/place/${id}`)} />;

  return (
    <SafeArea>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <ImageCarousel images={[...(place.curated_images || []), ...(place.images?.map((item) => item.image) || [])]} />

        <View style={styles.section}>
          <PlaceHeader
            place={place}
            saved={saved}
            onToggleSave={() => {
              void toggleSave(place.id, saved);
              useTrackingStore.getState().track(saved ? 'unsave' : 'save', { placeId: place.id });
            }}
            onShare={() => {
              void sharePlace(place);
              useTrackingStore.getState().track('share', { placeId: place.id });
            }}
          />
        </View>

        <QuickInfoRow place={place} />
        <VibeTags tags={place.vibe_tags} />
        <TipsCard tips={place.tips} />

        {place.description_vi ? <Text style={styles.description}>{place.description_vi}</Text> : null}

        <OpeningHours openingHours={place.opening_hours || null} />
        <MiniMap
          place={place}
          onPress={() => {
            void openDirections(place);
            useTrackingStore.getState().track('direction', { placeId: place.id });
          }}
        />

        <ActionButtons
          onDirection={() => {
            void openDirections(place);
            useTrackingStore.getState().track('direction', { placeId: place.id });
          }}
          onCall={() => {
            void callPlace(place.phone);
            useTrackingStore.getState().track('call', { placeId: place.id });
          }}
          onShare={() => {
            void sharePlace(place);
            useTrackingStore.getState().track('share', { placeId: place.id });
          }}
        />

        <Text style={styles.heading}>Tương tự</Text>
        <SimilarPlaces places={similar} onPress={(nextId) => router.push(`/place/${nextId}`)} />
      </ScrollView>
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg
  },
  content: {
    paddingBottom: spacing.xxxl
  },
  section: {
    paddingHorizontal: spacing.base,
    marginTop: spacing.base
  },
  description: {
    marginTop: spacing.base,
    color: colors.textSecondary,
    lineHeight: 22,
    paddingHorizontal: spacing.base
  },
  heading: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    paddingHorizontal: spacing.base
  }
});
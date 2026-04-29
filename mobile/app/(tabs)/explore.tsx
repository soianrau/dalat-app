import { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import SearchBar from '../../components/explore/SearchBar';
import FilterChips from '../../components/explore/FilterChips';
import FilterSheet from '../../components/explore/FilterSheet';
import ExploreMapView from '../../components/explore/MapView';
import EmptyState from '../../components/common/EmptyState';
import DiscoveryGrid from '../../components/home/DiscoveryGrid';
import { colors, spacing, shadows } from '../../constants/theme';
import { useSearchStore } from '../../stores/useSearchStore';
import { useTrackingStore } from '../../stores/useTrackingStore';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  const { query, setQuery, filters, setFilters, results, search, browseByFilter } = useSearchStore();
  const [sheetVisible, setSheetVisible] = useState(false);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('list');
  const insets = useSafeAreaInsets();

  useEffect(() => {
    void browseByFilter();
  }, []);

  async function submitSearch() {
    await search();
    useTrackingStore.getState().track('search', { query });
  }

  return (
    <View style={styles.container}>
      {/* Background Content */}
      {viewMode === 'map' ? (
        <View style={StyleSheet.absoluteFill}>
           <ExploreMapView fullScreen places={results} onPressMarker={(id) => router.push(`/place/${id}`)} />
        </View>
      ) : (
        <ScrollView style={styles.listContainer} contentContainerStyle={[styles.listContent, { paddingTop: insets.top + 130 }]} showsVerticalScrollIndicator={false}>
          <Text style={styles.headerTitle}>Khám phá</Text>
          {results.length ? (
            <DiscoveryGrid places={results} onPress={(id) => router.push(`/place/${id}`)} />
          ) : (
            <View style={styles.emptyContainer}>
              <EmptyState title="Không có kết quả" description="Hãy thử tìm kiếm khác" />
            </View>
          )}
        </ScrollView>
      )}

      {/* Floating Header */}
      <View style={[styles.floatingHeader, { paddingTop: insets.top || spacing.base }]}>
        <SearchBar value={query} onChange={setQuery} onSubmit={submitSearch} />
        <FilterChips
          active={filters.category}
          onSelect={(value) => {
            setFilters({ category: value });
            void browseByFilter(value);
          }}
          onOpenAdvanced={() => setSheetVisible(true)}
        />
      </View>

      {/* Floating Toggle Button */}
      <Pressable 
        style={styles.toggleButton} 
        onPress={() => setViewMode(viewMode === 'map' ? 'list' : 'map')}
      >
        <Ionicons name={viewMode === 'map' ? 'list' : 'map'} size={20} color="#fff" />
        <Text style={styles.toggleText}>{viewMode === 'map' ? 'Danh sách' : 'Bản đồ'}</Text>
      </Pressable>

      <FilterSheet visible={sheetVisible} onClose={() => setSheetVisible(false)} onApply={() => setSheetVisible(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgBase,
  },
  floatingHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    ...shadows.sm,
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: spacing.base,
    paddingBottom: 120, // Space for bottom nav and toggle
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: spacing.base,
  },
  emptyContainer: {
    flex: 1,
    marginTop: spacing.xl * 2,
  },
  toggleButton: {
    position: 'absolute',
    bottom: 110, // Above bottom tabs
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: 30,
    gap: spacing.sm,
    ...shadows.lg,
  },
  toggleText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  }
});
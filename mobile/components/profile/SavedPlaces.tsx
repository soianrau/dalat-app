import { FlatList, StyleSheet, Text, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Place } from '../../types/place';
import PlaceCardCompact from '../home/PlaceCardCompact';
import { colors, radius, spacing, shadows } from '../../constants/theme';

export default function SavedPlaces({ places, onPress }: { places: Place[]; onPress: (id: string) => void }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerTitle}>
          <Ionicons name="bookmark" size={20} color={colors.primary} />
          <Text style={styles.title}>Đã lưu ({places.length})</Text>
        </View>
        <Pressable>
          <Text style={styles.seeAll}>Xem tất cả</Text>
        </Pressable>
      </View>

      {places.length > 0 ? (
        <FlatList
          data={places.slice(0, 3)} // Show max 3 compactly
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <PlaceCardCompact place={item} onPress={() => onPress(item.id)} />}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="map-outline" size={32} color={colors.textMuted} />
          <Text style={styles.emptyText}>Chưa có địa điểm nào được lưu.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadows.soft
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  headerTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    color: colors.textPrimary,
    fontWeight: '800',
    fontSize: 18,
  },
  seeAll: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  list: {
    gap: spacing.sm,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
  emptyText: {
    color: colors.textSecondary,
  }
});
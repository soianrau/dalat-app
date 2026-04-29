import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ScrollView, Platform, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../constants/theme';

const { width } = Dimensions.get('window');

const HISTORY_SEARCH = ['Thái Lan', 'Hồ Tuyền Lâm', 'Quán cà phê chill'];
const RECOMMENDATIONS = [
  { text: 'Nhận trợ cấp du lịch 1151k', isHot: true },
  { text: 'Cẩm nang du lịch Đà Lạt', isHot: false },
  { text: 'Review homestay Đà Lạt', isHot: false },
  { text: 'Kinh nghiệm du lịch bụi', isHot: false },
  { text: 'Đà Lạt ở đâu', isHot: false },
  { text: 'Top địa điểm hot', isHot: false },
  { text: 'Điểm tham quan mới', isHot: false },
];

const DESTINATIONS = [
  { id: '1', title: 'Lạc Dương', subtitle: 'Ngắm mây đồi cỏ hồng tuyệt đẹp!', score: '33445', img: 'https://picsum.photos/id/1018/200' },
  { id: '2', title: 'Đồi chè Cầu Đất', subtitle: 'Xanh mướt một vùng trà.', score: '33392', img: 'https://picsum.photos/id/1015/200' },
  { id: '3', title: 'Hồ Tuyền Lâm', subtitle: 'Bình yên mặt nước trong xanh.', score: '28626', img: 'https://picsum.photos/id/1016/200' },
  { id: '4', title: 'Langbiang', subtitle: 'Nóc nhà Đà Lạt hùng vĩ.', score: '25917', img: 'https://picsum.photos/id/1019/200' },
  { id: '5', title: 'Chợ Đêm', subtitle: 'Thiên đường ẩm thực đường phố.', score: '22628', img: 'https://picsum.photos/id/1025/200' },
  { id: '6', title: 'Thác Datanla', subtitle: 'Phiêu lưu máng trượt kỳ thú.', score: '20100', img: 'https://picsum.photos/id/1036/200' },
];

const ATTRACTIONS = [
  { id: '7', title: 'Tiệm Túi Mơ To', subtitle: 'Góc nhỏ bình yên cực chill.', score: '31200', img: 'https://picsum.photos/id/1060/200' },
  { id: '8', title: 'Lululola Coffee', subtitle: 'Ngắm trọn thung lũng sương.', score: '29800', img: 'https://picsum.photos/id/1070/200' },
  { id: '9', title: 'Vườn Ánh Sáng', subtitle: 'Lung linh huyền ảo.', score: '25100', img: 'https://picsum.photos/id/1080/200' },
  { id: '10', title: 'Thung Lũng Tình Yêu', subtitle: 'Điểm đến lãng mạn.', score: '24500', img: 'https://picsum.photos/id/1040/200' },
  { id: '11', title: 'Đường Hầm Điêu Khắc', subtitle: 'Công trình đất sét độc đáo.', score: '21000', img: 'https://picsum.photos/id/1035/200' },
  { id: '12', title: 'Quảng Trường Lâm Viên', subtitle: 'Biểu tượng nụ hoa Atiso.', score: '19500', img: 'https://picsum.photos/id/1020/200' },
];

export default function SearchScreen() {
  const [searchText, setSearchText] = useState('');

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#FEFFDF', '#F8F9FA']} style={styles.headerGradient}>
        <SafeAreaView edges={['top']} style={styles.safeArea}>
          {/* Header Search Bar */}
          <View style={styles.header}>
            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color="#6B7280" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Nhận trợ cấp du lịch 1151k"
                placeholderTextColor="#9CA3AF"
                value={searchText}
                onChangeText={setSearchText}
                autoFocus
              />
              <Pressable style={styles.aiButton}>
                <Ionicons name="planet" size={16} color="#3B82F6" />
                <Text style={styles.aiText}>AI</Text>
              </Pressable>
            </View>
            <Pressable onPress={() => router.back()} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Hủy</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </LinearGradient>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* History Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Lịch sử tìm kiếm</Text>
            <Ionicons name="trash-outline" size={20} color="#9CA3AF" />
          </View>
          <View style={styles.tagsContainer}>
            {HISTORY_SEARCH.map((item, index) => (
              <Pressable key={index} style={styles.tag}>
                <Text style={styles.tagText}>{item}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Recommendations Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gợi ý tìm kiếm</Text>
          <View style={styles.tagsContainer}>
            {RECOMMENDATIONS.map((item, index) => (
              <Pressable key={index} style={[styles.tag, item.isHot && styles.hotTag]}>
                {item.isHot && <Text style={styles.hotIcon}>🔥</Text>}
                <Text style={[styles.tagText, item.isHot && styles.hotTagText]}>{item.text}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Trending Cards Horizontal Scroll */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trendingScrollContent}
        >
          {/* Card 1: Destinations */}
          <View style={styles.trendingCard}>
            <LinearGradient colors={['#D5F3D1', '#FFFFFF']} start={{x: 0, y: 0}} end={{x: 0, y: 0.3}} style={styles.cardHeaderBg} />
            <View style={styles.cardHeader}>
              <Ionicons name="search" size={20} color="#1F2937" />
              <Text style={styles.cardTitle}>Bảng xếp hạng điểm đến</Text>
            </View>
            <View style={styles.cardContent}>
              {DESTINATIONS.map((item) => (
                <View key={item.id} style={styles.trendingItem}>
                  <Image source={{ uri: item.img }} style={styles.itemImage} />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemTitle}>{item.title}</Text>
                    <Text style={styles.itemSubtitle} numberOfLines={1}>{item.subtitle}</Text>
                  </View>
                  <View style={styles.itemScore}>
                    <Text style={styles.scoreText}>{item.score}</Text>
                    <Ionicons name="arrow-up" size={12} color="#EF4444" />
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Card 2: Attractions */}
          <View style={styles.trendingCard}>
            <LinearGradient colors={['#FFF2CC', '#FFFFFF']} start={{x: 0, y: 0}} end={{x: 0, y: 0.3}} style={styles.cardHeaderBg} />
            <View style={styles.cardHeader}>
              <Ionicons name="location" size={20} color="#1F2937" />
              <Text style={styles.cardTitle}>Bảng xếp hạng điểm tham quan</Text>
            </View>
            <View style={styles.cardContent}>
              {ATTRACTIONS.map((item) => (
                <View key={item.id} style={styles.trendingItem}>
                  <Image source={{ uri: item.img }} style={styles.itemImage} />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemTitle}>{item.title}</Text>
                    <Text style={styles.itemSubtitle} numberOfLines={1}>{item.subtitle}</Text>
                  </View>
                  <View style={styles.itemScore}>
                    <Text style={styles.scoreText}>{item.score}</Text>
                    <Ionicons name="arrow-up" size={12} color="#EF4444" />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerGradient: {
    // Wrapper for header background
  },
  safeArea: {
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.sm,
    paddingTop: spacing.xs, // small padding inside safe area
    gap: spacing.sm,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    height: 44,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  searchIcon: {
    marginRight: spacing.xs,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
    height: '100%',
  },
  aiButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.full,
    gap: 4,
  },
  aiText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3B82F6',
  },
  cancelBtn: {
    paddingVertical: spacing.sm,
    paddingLeft: spacing.xs,
  },
  cancelText: {
    fontSize: 16,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  scrollContainer: {
    flex: 1,
  },
  section: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: radius.full,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
  },
  hotTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  tagText: {
    fontSize: 14,
    color: '#4B5563',
  },
  hotIcon: {
    fontSize: 14,
  },
  hotTagText: {
    color: '#1F2937',
    fontWeight: '600',
  },
  trendingScrollContent: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.md,
    gap: spacing.base,
  },
  trendingCard: {
    width: width * 0.85,
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeaderBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.base,
    gap: spacing.sm,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F2937',
  },
  cardContent: {
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.base,
  },
  trendingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  itemImage: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: '#F3F4F6',
  },
  itemInfo: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  itemSubtitle: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  itemScore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginLeft: spacing.sm,
  },
  scoreText: {
    fontSize: 12,
    color: '#D1D5DB',
  },
});

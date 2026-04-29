export function formatPrice(priceRange?: string | null, avgPrice?: number | null): string {
  if (avgPrice) {
    return `${new Intl.NumberFormat('vi-VN').format(avgPrice)}đ`;
  }
  return priceRange || '--';
}

export function formatDistance(distanceKm?: number | null): string {
  if (distanceKm == null) return '--';
  return `${distanceKm.toFixed(1)} km`;
}

export function formatRating(rating?: number, reviewCount?: number): string {
  if (!rating) return 'Chưa có đánh giá';
  return `⭐ ${rating.toFixed(1)} (${new Intl.NumberFormat('vi-VN').format(reviewCount || 0)})`;
}
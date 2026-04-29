export const CATEGORIES = [
  { key: 'cafe', label: '☕ Cà phê' },
  { key: 'restaurant', label: '🍜 Nhà hàng' },
  { key: 'attraction', label: '🏔️ Tham quan' },
  { key: 'hotel', label: '🏨 Khách sạn' },
  { key: 'bar', label: '🍺 Bar/Pub' },
  { key: 'nature', label: '🌿 Thiên nhiên' },
  { key: 'other', label: '📍 Khác' }
] as const;

export const HOME_CATEGORIES = [
  { key: 'find', label: 'Tìm quán', icon: 'search' },
  { key: 'review', label: 'Xem review', icon: 'book' },
  { key: 'hotel_booking', label: 'Đặt phòng', icon: 'business' },
  { key: 'small_tour', label: 'Tour nhỏ', icon: 'people' },
  { key: 'inner_city', label: 'Nội thành', icon: 'location' },
  { key: 'promo', label: 'Khuyến mãi', icon: 'pricetags' },
  { key: 'table_booking', label: 'Đặt bàn', icon: 'restaurant' },
  { key: 'ai_schedule', label: 'Lịch trình AI', icon: 'hardware-chip' },
  { key: 'best_price', label: 'Giá tốt', icon: 'cash' },
  { key: 'tour_booking', label: 'Đặt tour', icon: 'map' }
] as const;

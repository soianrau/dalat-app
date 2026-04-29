export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const CATEGORIES = [
  { value: 'cafe', label: 'Cà phê' },
  { value: 'restaurant', label: 'Nhà hàng' },
  { value: 'attraction', label: 'Điểm tham quan' },
  { value: 'hotel', label: 'Khách sạn/Homestay' },
  { value: 'bar', label: 'Bar/Pub' },
  { value: 'bakery', label: 'Tiệm bánh' },
  { value: 'market', label: 'Chợ/Market' },
  { value: 'nature', label: 'Thiên nhiên' },
  { value: 'temple', label: 'Chùa/Đền' },
  { value: 'other', label: 'Khác' }
];

export const TIME_SLOTS = [
  { value: 'sunrise', label: 'Bình minh' },
  { value: 'morning', label: 'Buổi sáng' },
  { value: 'noon', label: 'Buổi trưa' },
  { value: 'afternoon', label: 'Buổi chiều' },
  { value: 'sunset', label: 'Hoàng hôn' },
  { value: 'evening', label: 'Buổi tối' },
  { value: 'night', label: 'Khuya' }
];

export const VIBE_TAGS = [
  { value: 'chill', label: 'Chill' },
  { value: 'romantic', label: 'Lãng mạn' },
  { value: 'adventure', label: 'Phiêu lưu' },
  { value: 'view', label: 'View đẹp' },
  { value: 'checkin', label: 'Check-in' },
  { value: 'cozy', label: 'Ấm cúng' },
  { value: 'modern', label: 'Hiện đại' },
  { value: 'vintage', label: 'Vintage' },
  { value: 'local', label: 'Địa phương' }
];

export const AUDIENCE_TAGS = [
  { value: 'couple', label: 'Cặp đôi' },
  { value: 'family', label: 'Gia đình' },
  { value: 'solo', label: 'Một mình' },
  { value: 'friends', label: 'Bạn bè' },
  { value: 'group', label: 'Nhóm lớn' }
];

export const AGE_RANGES = [
  { value: '18-25', label: '18-25 tuổi' },
  { value: '25-35', label: '25-35 tuổi' },
  { value: '35-50', label: '35-50 tuổi' },
  { value: 'all', label: 'Tất cả' }
];

export const PLACE_STATUSES = [
  { value: '', label: 'Tất cả' },
  { value: 'raw', label: 'Raw' },
  { value: 'ai_tagged', label: 'AI Tagged' },
  { value: 'reviewing', label: 'Reviewing' },
  { value: 'approved', label: 'Approved' },
  { value: 'published', label: 'Published' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'archived', label: 'Archived' }
];
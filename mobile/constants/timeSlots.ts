export interface TimeSlotConfig {
  key: string;
  label: string;
  subtitle: string;
  emoji: string;
  gradient: [string, string, string];
  textColor: string;
  hours: { start: number; end: number };
}

export const TIME_SLOT_CONFIGS: TimeSlotConfig[] = [
  {
    key: 'sunrise',
    label: 'Bình Minh Đà Lạt',
    subtitle: 'Săn mây và cà phê sáng sớm',
    emoji: '🌄',
    gradient: ['#F8B500', '#FCE38A', '#FFF1C1'],
    textColor: '#5a3e00',
    hours: { start: 5, end: 7 }
  },
  {
    key: 'morning',
    label: 'Buổi Sáng Tươi Đẹp',
    subtitle: 'Nắng nhẹ, không khí mát lành',
    emoji: '☀️',
    gradient: ['#74b9ff', '#a0d2ff', '#e8f4fd'],
    textColor: '#1a3a5c',
    hours: { start: 8, end: 10 }
  },
  {
    key: 'noon',
    label: 'Giờ Ăn Trưa',
    subtitle: 'Nghỉ trưa và thử món ngon',
    emoji: '🍜',
    gradient: ['#F7B267', '#FCD29F', '#fff3e0'],
    textColor: '#5a3e00',
    hours: { start: 11, end: 13 }
  },
  {
    key: 'afternoon',
    label: 'Chiều Đà Lạt',
    subtitle: 'Dạo phố và ngắm đồi thông',
    emoji: '🌿',
    gradient: ['#00b894', '#55efc4', '#e0f7f0'],
    textColor: '#004d40',
    hours: { start: 14, end: 16 }
  },
  {
    key: 'sunset',
    label: 'Hoàng Hôn Đà Lạt',
    subtitle: 'View đẹp và ánh vàng cuối ngày',
    emoji: '🌅',
    gradient: ['#e17055', '#fab1a0', '#ffeaa7'],
    textColor: '#5a1a00',
    hours: { start: 17, end: 18 }
  },
  {
    key: 'evening',
    label: 'Đêm Đà Lạt',
    subtitle: 'Ăn tối, cafe và chợ đêm',
    emoji: '🌙',
    gradient: ['#6c5ce7', '#a29bfe', '#dfe6e9'],
    textColor: '#ffffff',
    hours: { start: 19, end: 21 }
  },
  {
    key: 'night',
    label: 'Khuya Đà Lạt',
    subtitle: 'Thành phố yên tĩnh lúc về đêm',
    emoji: '✨',
    gradient: ['#2d3436', '#636e72', '#b2bec3'],
    textColor: '#ffffff',
    hours: { start: 22, end: 4 }
  }
];
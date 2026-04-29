const TIME_SLOTS = [
  {
    key: 'sunrise',
    label: '🌄 Bình Minh Đà Lạt',
    subtitle: 'Săn mây và cà phê sáng sớm',
    gradient: ['#F8B500', '#FCE38A'],
    time_range: '05:00 - 07:59',
    start: 5,
    end: 7
  },
  {
    key: 'morning',
    label: '☀️ Buổi Sáng Tươi Đẹp',
    subtitle: 'Nắng nhẹ, không khí mát lành',
    gradient: ['#7BC6CC', '#BEF2FF'],
    time_range: '08:00 - 10:59',
    start: 8,
    end: 10
  },
  {
    key: 'noon',
    label: '🍜 Giờ Ăn Trưa',
    subtitle: 'Nghỉ trưa và thử món ngon',
    gradient: ['#F7B267', '#FCD29F'],
    time_range: '11:00 - 13:59',
    start: 11,
    end: 13
  },
  {
    key: 'afternoon',
    label: '🌿 Chiều Đà Lạt',
    subtitle: 'Dạo phố và ngắm đồi thông',
    gradient: ['#96C93D', '#4CAF50'],
    time_range: '14:00 - 16:59',
    start: 14,
    end: 16
  },
  {
    key: 'sunset',
    label: '🌅 Hoàng Hôn Đà Lạt',
    subtitle: 'View đẹp và ánh vàng cuối ngày',
    gradient: ['#FF6B35', '#F7C59F'],
    time_range: '17:00 - 18:59',
    start: 17,
    end: 18
  },
  {
    key: 'evening',
    label: '🌙 Đêm Đà Lạt',
    subtitle: 'Ăn tối, cafe và chợ đêm',
    gradient: ['#355C7D', '#6C5B7B'],
    time_range: '19:00 - 21:59',
    start: 19,
    end: 21
  }
];

const NIGHT_SLOT = {
  key: 'night',
  label: '✨ Khuya Đà Lạt',
  subtitle: 'Thành phố yên tĩnh lúc về đêm',
  gradient: ['#141E30', '#243B55'],
  time_range: '22:00 - 04:59'
};

export function getCurrentTimeSlot(date = new Date()) {
  const hour = date.getHours();
  const slot = TIME_SLOTS.find((item) => hour >= item.start && hour <= item.end);
  return slot || NIGHT_SLOT;
}

export function getNextTimeSlot(currentKey) {
  const all = [...TIME_SLOTS, NIGHT_SLOT];
  const index = all.findIndex((item) => item.key === currentKey);
  if (index === -1) {
    return all[0];
  }
  return all[(index + 1) % all.length];
}
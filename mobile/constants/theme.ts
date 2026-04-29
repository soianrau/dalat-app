export const colors = {
  bg: '#FFFFFF',
  bgCard: '#FFFFFF',
  bgCardHover: '#E6F0E8',
  bgInput: '#FFFFFF',
  bgSheet: '#FFFFFF',
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  primary: '#2F6B4F',
  primaryLight: '#6FAF8F',
  secondary: '#A8D5BA',
  accent: '#F4A623',
  success: '#4F9D69',
  warning: '#FFD166',
  danger: '#D64545',
  info: '#4A90E2',
  gradients: {
    sunrise: ['#FFE3A3', '#FFD166', '#FFF2CC'],
    morning: ['#A8D5BA', '#CFE8D8', '#EEF7F0'],
    noon: ['#B7DCC7', '#D7EEDF', '#F6FBF8'],
    afternoon: ['#6FAF8F', '#A8D5BA', '#E7F4EC'],
    sunset: ['#F4A623', '#F7C97E', '#FDE9C9'],
    evening: ['#5C8E73', '#87BA9A', '#E7F4EC'],
    night: ['#7E9E8B', '#A7BDAF', '#D8E4DD']
  },
  category: {
    cafe: '#B27A4E',
    restaurant: '#C47A5A',
    attraction: '#4F9D69',
    hotel: '#6FAF8F',
    bar: '#D17E5C',
    bakery: '#F4C15A',
    nature: '#69A48D',
    other: '#8B9A8C',
    robot: '#2F6B4F',
    landscape: '#8DB596'
  }
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999
} as const;

export const shadows = {
  card: {
    shadowColor: '#172B1F',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4
  },
  soft: {
    shadowColor: '#172B1F',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2
  }
} as const;

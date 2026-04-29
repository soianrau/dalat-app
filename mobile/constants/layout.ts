import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const layout = {
  screenWidth: width,
  screenHeight: height,
  cardWidth: width * 0.72,
  mapHeight: height * 0.52
} as const;
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radius } from '../../constants/theme';

interface SkeletonProps {
  height?: number;
  width?: number | string;
  style?: StyleProp<ViewStyle>;
}

export default function Skeleton({ height = 16, width = '100%', style }: SkeletonProps) {
  return <View style={[styles.base, { height, width }, style]} />;
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.bgCardHover,
    borderRadius: radius.sm,
    overflow: 'hidden'
  }
});
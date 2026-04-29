import { StyleSheet, View } from 'react-native';
import Button from '../common/Button';

interface ActionButtonsProps {
  onDirection: () => void;
  onCall: () => void;
  onShare: () => void;
}

export default function ActionButtons({ onDirection, onCall, onShare }: ActionButtonsProps) {
  return (
    <View style={styles.row}>
      <View style={styles.item}><Button label="🧭 Chỉ đường" onPress={onDirection} /></View>
      <View style={styles.item}><Button label="📞 Gọi" onPress={onCall} variant="secondary" /></View>
      <View style={styles.item}><Button label="⬆️ Chia sẻ" onPress={onShare} variant="secondary" /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8
  },
  item: {
    flex: 1
  }
});
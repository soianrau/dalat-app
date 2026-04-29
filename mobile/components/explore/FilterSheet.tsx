import { StyleSheet, Text, View } from 'react-native';
import BottomSheet from '../common/BottomSheet';
import Button from '../common/Button';
import { colors, spacing } from '../../constants/theme';

interface FilterSheetProps {
  visible: boolean;
  onClose: () => void;
  onApply: () => void;
}

export default function FilterSheet({ visible, onClose, onApply }: FilterSheetProps) {
  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <View style={styles.container}>
        <Text style={styles.title}>Bộ lọc nâng cao</Text>
        <Text style={styles.desc}>Trong bản này đã hỗ trợ bộ lọc nhanh theo category, vibe, audience từ store.</Text>
        <Button label="Áp dụng" onPress={onApply} />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.base
  },
  title: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700'
  },
  desc: {
    color: colors.textSecondary,
    lineHeight: 20
  }
});
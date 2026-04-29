import { ScrollView, StyleSheet } from 'react-native';
import Badge from '../common/Badge';
import { spacing } from '../../constants/theme';

export default function VibeTags({ tags = [] }: { tags?: string[] }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {tags.map((tag) => (
        <Badge key={tag} text={`#${tag}`} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.sm,
    paddingVertical: spacing.sm
  }
});
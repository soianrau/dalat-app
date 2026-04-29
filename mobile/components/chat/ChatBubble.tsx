import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { colors, radius, spacing } from '../../constants/theme';

export default function ChatBubble({ text, role }: { text: string; role: 'user' | 'bot' }) {
  const user = role === 'user';
  return (
    <View style={[styles.wrapper, user ? styles.right : styles.left]}>
      {!user && (
        <Image
          source={require('../../assets/images/icon-hoiai.png')}
          style={styles.avatar}
          contentFit="cover"
        />
      )}
      <View style={[styles.bubble, user ? styles.userBubble : styles.botBubble]}>
        <Text style={[styles.text, user && styles.userText]}>{text}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: spacing.xs,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  right: {
    justifyContent: 'flex-end',
  },
  left: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginTop: 2,
    backgroundColor: '#EBF5FF',
  },
  bubble: {
    maxWidth: '82%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
  },
  userBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  botBubble: {
    backgroundColor: 'transparent',
    paddingHorizontal: 0, // no horizontal padding for bot to align with text
  },
  text: {
    color: '#1F2937',
    lineHeight: 22,
    fontSize: 15,
  },
  userText: {
    color: '#FFFFFF',
  },
});
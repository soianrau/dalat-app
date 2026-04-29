import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { colors, radius, spacing } from '../../constants/theme';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  disabled?: boolean;
}

export default function ChatInput({ value, onChange, onSend, disabled = false }: ChatInputProps) {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Hỏi AI Đà Lạt~"
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChange}
        editable={!disabled}
      />
      <Pressable style={[styles.button, value ? styles.buttonActive : styles.buttonInactive]} onPress={onSend} disabled={disabled}>
        <Ionicons name={value ? "send" : "mic"} size={16} color={value ? "#fff" : "#4B5563"} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: '#FFFFFF',
    borderRadius: radius.full,
    paddingLeft: spacing.lg,
    paddingRight: spacing.xs + 2,
    paddingVertical: spacing.xs + 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  input: {
    flex: 1,
    color: '#1F2937',
    paddingVertical: spacing.sm,
    fontSize: 15,
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonInactive: {
    backgroundColor: '#F3F4F6',
  },
  buttonActive: {
    backgroundColor: '#3B82F6', // Blue color for send when active
  }
});
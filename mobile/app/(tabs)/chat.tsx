import { useEffect, useRef, useState } from 'react';
import { FlatList, Platform, StyleSheet, View, Text, Pressable, Keyboard } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import ChatBubble from '../../components/chat/ChatBubble';
import ChatInput from '../../components/chat/ChatInput';
import SuggestionChips from '../../components/chat/SuggestionChips';
import TypingIndicator from '../../components/chat/TypingIndicator';
import PlaceCardInline from '../../components/chat/PlaceCardInline';
import { colors, radius, spacing } from '../../constants/theme';
import { useChatStore } from '../../stores/useChatStore';

const TAB_BAR_HEIGHT = 95;
const QUICK_ACTIONS = ['💡 Suy nghĩ thông minh', '🗺️ Lên lịch trình', '🏨 Tìm phòng giá rẻ🔥', '📸 Góc check-in'];

export default function ChatScreen() {
  const [input, setInput] = useState('');
  const { messages, loading, send, init, clear } = useChatStore();
  const listRef = useRef<FlatList>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    init();

    const showSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      (e) => setKeyboardHeight(e.endCoordinates.height)
    );
    const hideSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => setKeyboardHeight(0)
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    }
  }, [messages.length, keyboardHeight]);

  async function onSend(value?: string) {
    const text = (value ?? input).trim();
    if (!text) return;
    setInput('');
    await send(text);
  }

  const isKeyboardOpen = keyboardHeight > 0;
  // When keyboard is open, tab bar is hidden (tabBarHideOnKeyboard),
  // so we need keyboardHeight as bottom padding instead of TAB_BAR_HEIGHT
  const bottomPadding = isKeyboardOpen ? keyboardHeight : TAB_BAR_HEIGHT;

  return (
    <View style={styles.container}>
      {/* Pastel gradient at the top only */}
      <LinearGradient 
        colors={['#E0F2FE', '#ECFDF5', '#F7F9FC']} 
        style={styles.topGradient} 
      />

      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.push('/(tabs)')} style={styles.headerBtn}>
            <Ionicons name="chevron-back" size={28} color="#1F2937" />
          </Pressable>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>AI Đà Lạt ✨</Text>
          </View>
          <View style={styles.headerRight}>
            <Pressable style={styles.iconBtn}>
              <Ionicons name="volume-high-outline" size={24} color="#4B5563" />
            </Pressable>
            <Pressable onPress={clear} style={styles.iconBtn}>
              <Ionicons name="trash-outline" size={22} color="#4B5563" />
            </Pressable>
          </View>
        </View>
      </SafeAreaView>

      <View style={styles.content}>
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messages}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item, index }) => (
            <View style={styles.messageBlock}>
              {index === 0 && item.role === 'bot' && (
                <View style={styles.botNameRow}>
                  <Text style={styles.botName}>AI Đà Lạt</Text>
                </View>
              )}
              <ChatBubble text={item.text} role={item.role} />
              
              {/* In-chat Suggestions (like "Everyone is asking") */}
              {item.role === 'bot' && item.suggestions && item.suggestions.length > 0 && (
                <View style={styles.inlineSuggestions}>
                  <Text style={styles.inlineSuggestionsTitle}>Mọi người thường hỏi</Text>
                  {item.suggestions.map((sug, i) => (
                    <Pressable key={i} style={styles.inlineSuggestionChip} onPress={() => onSend(sug)}>
                      <Text style={styles.inlineSuggestionText}>{sug}</Text>
                    </Pressable>
                  ))}
                </View>
              )}

              {item.places?.map((place) => (
                <PlaceCardInline key={place.id} place={place} onPress={() => router.push(`/place/${place.id}`)} />
              ))}
            </View>
          )}
          ListFooterComponent={loading ? <TypingIndicator /> : null}
        />

        <View style={[styles.bottomArea, { paddingBottom: bottomPadding }]}>
          <SuggestionChips suggestions={QUICK_ACTIONS} onSelect={(text) => void onSend(text)} />
          <ChatInput value={input} onChange={setInput} onSend={() => void onSend()} disabled={loading} />
          <Text style={styles.aiDisclaimer}>Nội dung được tạo bởi AI</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 300,
  },
  safeArea: {
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.sm,
    paddingTop: spacing.xs,
  },
  headerBtn: {
    padding: spacing.xs,
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: spacing.xs,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconBtn: {
    padding: spacing.xs,
  },
  content: {
    flex: 1,
  },
  messages: {
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
  },
  messageBlock: {
    marginBottom: spacing.md,
  },
  botNameRow: {
    marginLeft: 42,
    marginBottom: -4,
  },
  botName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },
  inlineSuggestions: {
    marginLeft: 42,
    marginTop: spacing.md,
  },
  inlineSuggestionsTitle: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: spacing.sm,
  },
  inlineSuggestionChip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1,
    alignSelf: 'flex-start',
  },
  inlineSuggestionText: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '500',
  },
  bottomArea: {
    backgroundColor: 'transparent',
    paddingHorizontal: spacing.base,
    paddingBottom: TAB_BAR_HEIGHT,
  },
  aiDisclaimer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: spacing.sm,
  },
});
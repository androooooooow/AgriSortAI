import React, { ComponentRef, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bot, Send, WifiOff, BookOpen, Tag } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import { OFFLINE_FAQS, QUICK_PROMPTS } from '../data/mockData';
import { colors, radius } from '../theme/colors';
import { useResponsiveLayout } from '../utils/responsive';

export const ChatScreen: React.FC = () => {
  const {
    isOffline,
    toggleOffline,
    language,
    t,
    chatMessages,
    sendChatMessage,
    askOfflineFaq,
  } = useApp();
  const { contentMaxWidth, floatingNavClearance } = useResponsiveLayout();

  const [input, setInput] = useState('');
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const handleSend = () => {
    if (!input.trim() || isOffline) return;
    sendChatMessage(input);
    setInput('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const handleQuickPrompt = (prompt: string) => {
    if (isOffline) return;
    sendChatMessage(prompt);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const handleTapOfflineFaq = (faq: (typeof OFFLINE_FAQS)[number]) => {
    askOfflineFaq(
      language === 'tl' ? faq.questionTl : faq.questionEn,
      language === 'tl' ? faq.answerTl : faq.answerEn,
      language === 'tl' ? faq.tipsTl : faq.tipsEn
    );
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={70}
      >
        <View
          style={[
            styles.shell,
            {
              maxWidth: contentMaxWidth,
              paddingBottom: floatingNavClearance - 4,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.avatar}>
              <Bot size={22} color={colors.white} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{t('chatTitle')}</Text>
              <Text style={styles.subtitle}>
                {isOffline ? t('chatSubtitleOffline') : t('chatSubtitleOnline')}
              </Text>
            </View>
            <TouchableOpacity
              onPress={toggleOffline}
              style={[styles.modePill, isOffline && styles.modePillOffline]}
            >
              <Text
                style={[
                  styles.modePillText,
                  { color: isOffline ? colors.amberText : colors.primary },
                ]}
              >
                {isOffline ? t('offline') : t('online')}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Messages & Offline FAQ Area */}
          <ScrollView
            ref={scrollRef}
            contentContainerStyle={styles.chatList}
            showsVerticalScrollIndicator={false}
          >
            {/* Offline Fallback Notice + Cached FAQs */}
            {isOffline && (
              <View style={styles.offlineBox}>
                <View style={styles.offlineNoticeRow}>
                  <WifiOff size={18} color={colors.amber} />
                  <Text style={styles.offlineNoticeText}>{t('offlineChatNotice')}</Text>
                </View>

                <View style={styles.faqHeadingRow}>
                  <BookOpen size={15} color={colors.primary} />
                  <Text style={styles.faqHeading}>{t('cachedFaqsTitle')}</Text>
                </View>

                <View style={styles.faqList}>
                  {OFFLINE_FAQS.map((faq) => (
                    <TouchableOpacity
                      key={faq.id}
                      onPress={() => handleTapOfflineFaq(faq)}
                      style={styles.faqChip}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.faqChipText}>
                        {language === 'tl' ? faq.questionTl : faq.questionEn}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Chat Bubbles */}
            {chatMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <View
                  key={msg.id}
                  style={[styles.bubbleWrap, isUser ? styles.bubbleWrapUser : styles.bubbleWrapAi]}
                >
                  <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleAi]}>
                    <Text style={[styles.bubbleText, isUser && styles.bubbleTextUser]}>
                      {msg.text}
                    </Text>

                    {msg.tips && msg.tips.length > 0 && (
                      <View style={styles.tipsBox}>
                        {msg.tips.map((tip) => (
                          <View key={tip} style={styles.tipRow}>
                            <View style={styles.tipDot} />
                            <Text style={styles.tipText}>{tip}</Text>
                          </View>
                        ))}
                      </View>
                    )}

                    {msg.priceCard && (
                      <View style={styles.inlinePriceCard}>
                        <View style={styles.inlinePriceTop}>
                          <Tag size={13} color={colors.primary} />
                          <Text style={styles.inlinePriceLabel}>{msg.priceCard.label}</Text>
                        </View>
                        <Text style={styles.inlinePriceRange}>{msg.priceCard.range}</Text>
                        <Text style={styles.inlinePriceDate}>As of {msg.priceCard.date}</Text>
                      </View>
                    )}

                    <Text style={[styles.timestamp, isUser && styles.timestampUser]}>
                      {msg.timestamp}
                    </Text>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          {/* Quick-Prompt Chips (Online) */}
          {!isOffline && (
            <View style={styles.quickStrip}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.quickScroll}
              >
                {QUICK_PROMPTS.map((q) => (
                  <TouchableOpacity
                    key={q}
                    onPress={() => handleQuickPrompt(q)}
                    style={styles.quickChip}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.quickChipText}>{q}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          {/* Input Composer */}
          <View style={styles.composerRow}>
            <TextInput
              value={input}
              onChangeText={setInput}
              editable={!isOffline}
              placeholder={
                isOffline ? t('chatPlaceholderOffline') : t('chatPlaceholderOnline')
              }
              placeholderTextColor={colors.muted}
              style={[styles.input, isOffline && styles.inputDisabled]}
              onSubmitEditing={handleSend}
            />
            <TouchableOpacity
              onPress={handleSend}
              disabled={isOffline || !input.trim()}
              style={[
                styles.sendBtn,
                (isOffline || !input.trim()) && styles.sendBtnDisabled,
              ]}
              accessibilityLabel={t('send')}
            >
              <Send size={18} color={colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas, alignItems: 'center' },
  flex: { flex: 1, width: '100%', alignItems: 'center' },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    paddingBottom: 88,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 17, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 12, color: colors.muted, marginTop: 1 },
  modePill: {
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: '#C5DEC0',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  modePillOffline: {
    backgroundColor: colors.amberSoft,
    borderColor: colors.amber,
  },
  modePillText: { fontSize: 11, fontWeight: '800' },
  chatList: { padding: 16, gap: 12 },
  offlineBox: {
    backgroundColor: colors.amberSoft,
    borderWidth: 1,
    borderColor: '#E8BC83',
    borderRadius: radius.card,
    padding: 14,
    marginBottom: 4,
  },
  offlineNoticeRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  offlineNoticeText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
    color: colors.amberText,
    lineHeight: 18,
  },
  faqHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    marginBottom: 8,
  },
  faqHeading: { fontSize: 13, fontWeight: '800', color: colors.text },
  faqList: { gap: 8 },
  faqChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  faqChipText: { fontSize: 13, fontWeight: '700', color: colors.primary },
  bubbleWrap: { flexDirection: 'row' },
  bubbleWrapUser: { justifyContent: 'flex-end' },
  bubbleWrapAi: { justifyContent: 'flex-start' },
  bubble: {
    maxWidth: '86%',
    borderRadius: 18,
    padding: 14,
  },
  bubbleUser: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  bubbleAi: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderBottomLeftRadius: 4,
  },
  bubbleText: { fontSize: 14, color: colors.text, lineHeight: 20, fontWeight: '500' },
  bubbleTextUser: { color: colors.white, fontWeight: '600' },
  tipsBox: {
    marginTop: 10,
    backgroundColor: colors.canvas,
    borderRadius: 12,
    padding: 10,
    gap: 6,
  },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 7 },
  tipDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.sage,
    marginTop: 6,
  },
  tipText: { flex: 1, fontSize: 12.5, color: colors.text, lineHeight: 18 },
  inlinePriceCard: {
    marginTop: 10,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: '#C5DEC0',
    borderRadius: 12,
    padding: 10,
  },
  inlinePriceTop: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  inlinePriceLabel: { fontSize: 12, fontWeight: '700', color: colors.primary },
  inlinePriceRange: { fontSize: 16, fontWeight: '800', color: colors.primary, marginTop: 3 },
  inlinePriceDate: { fontSize: 11, color: colors.muted, marginTop: 2 },
  timestamp: { fontSize: 10, color: colors.muted, marginTop: 7, alignSelf: 'flex-end' },
  timestampUser: { color: '#D3E6CE' },
  quickStrip: { paddingVertical: 8 },
  quickScroll: { paddingHorizontal: 16, gap: 8 },
  quickChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  quickChipText: { fontSize: 12.5, fontWeight: '700', color: colors.primary },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 14,
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
  },
  input: {
    flex: 1,
    minHeight: 46,
    backgroundColor: colors.canvas,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.text,
  },
  inputDisabled: { opacity: 0.6 },
  sendBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: '#98A895' },
});

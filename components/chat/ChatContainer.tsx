import React, { useRef, useEffect } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import type { ChatMessage } from '@/types/chat';
import { MessageBubble } from './MessageBubble';
import { MessageComposer } from './MessageComposer';
import { QuickReactions } from './QuickReactions';
import { LoadingState } from '@/components/ui/LoadingState';
import { AppColors, Spacing, FontSize, FontFamily } from '@/constants/theme';

interface ChatContainerProps {
  messages: ChatMessage[];
  isLoading: boolean;
  fanId: string;
  onSendText: (text: string) => Promise<string | null>;
  onSendReaction: (emoji: string) => Promise<string | null>;
  isSending: boolean;
  isDisabled: boolean;
  isRateLimited: boolean;
}

export function ChatContainer({
  messages,
  isLoading,
  fanId,
  onSendText,
  onSendReaction,
  isSending,
  isDisabled,
  isRateLimited,
}: ChatContainerProps) {
  const flatListRef = useRef<FlatList>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages.length]);

  const composerPlaceholder = isRateLimited
    ? 'Slow down! Try again shortly...'
    : isDisabled
    ? 'Chat is unavailable'
    : 'Type a message...';

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LoadingState message="Loading chat..." />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Chat Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FanZone Chat</Text>
        <Text style={styles.headerCount}>{messages.length} messages</Text>
      </View>

      {/* Message List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MessageBubble
            message={item}
            isOwnMessage={item.fanId === fanId}
          />
        )}
        contentContainerStyle={styles.messageList}
        showsVerticalScrollIndicator={false}
        initialNumToRender={20}
        maxToRenderPerBatch={10}
        windowSize={10}
      />

      {/* Quick Reactions */}
      <QuickReactions
        onReaction={onSendReaction}
        disabled={isDisabled || isRateLimited}
      />

      {/* Message Composer */}
      <MessageComposer
        onSend={onSendText}
        isSending={isSending}
        isDisabled={isDisabled || isRateLimited}
        placeholder={composerPlaceholder}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: AppColors.border,
  },
  headerTitle: {
    color: AppColors.text,
    fontSize: FontSize.lg,
    fontFamily: FontFamily.semiBold,
  },
  headerCount: {
    color: AppColors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: FontFamily.regular,
  },
  messageList: {
    paddingVertical: Spacing.sm,
  },
});

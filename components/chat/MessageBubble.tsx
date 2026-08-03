import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppColors, Spacing, FontSize, FontFamily, Radius } from '@/constants/theme';
import type { ChatMessage } from '@/types/chat';
import { formatRelativeTime } from '@/utils/date';

interface MessageBubbleProps {
  message: ChatMessage;
  isOwnMessage: boolean;
}

export function MessageBubble({ message, isOwnMessage }: MessageBubbleProps) {
  if (message.messageType === 'reaction') {
    return (
      <View style={styles.reactionContainer}>
        <Text style={styles.reactionEmoji}>{message.message}</Text>
        <Text style={styles.reactionName}>{message.fanName}</Text>
      </View>
    );
  }

  return (
    <View style={[
      styles.container,
      isOwnMessage && styles.ownContainer,
    ]}>
      <View style={styles.header}>
        <Text style={[
          styles.fanName,
          isOwnMessage && styles.ownFanName,
        ]}>
          {message.fanName}
        </Text>
        <Text style={styles.timestamp}>
          {formatRelativeTime(message.createdAt)}
        </Text>
      </View>
      <Text style={styles.messageText}>{message.message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.surfaceLight,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginVertical: 2,
    marginHorizontal: Spacing.lg,
    maxWidth: '85%',
    alignSelf: 'flex-start',
  },
  ownContainer: {
    backgroundColor: AppColors.primaryMuted,
    alignSelf: 'flex-end',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  fanName: {
    color: AppColors.primary,
    fontSize: FontSize.xs,
    fontFamily: FontFamily.semiBold,
  },
  ownFanName: {
    color: AppColors.primary,
  },
  timestamp: {
    color: AppColors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: FontFamily.regular,
    marginLeft: Spacing.sm,
  },
  messageText: {
    color: AppColors.text,
    fontSize: FontSize.md,
    fontFamily: FontFamily.regular,
    lineHeight: 20,
  },
  reactionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginVertical: 1,
    marginHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
  },
  reactionEmoji: {
    fontSize: 20,
  },
  reactionName: {
    color: AppColors.textTertiary,
    fontSize: FontSize.xs,
    fontFamily: FontFamily.regular,
  },
});

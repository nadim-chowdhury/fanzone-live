import React, { useState } from 'react';
import { View, TextInput, StyleSheet, Pressable, Text, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppColors, Spacing, FontSize, FontFamily, Radius } from '@/constants/theme';
import { AppConfig } from '@/constants/config';

interface MessageComposerProps {
  onSend: (text: string) => Promise<string | null>;
  isSending: boolean;
  isDisabled: boolean;
  placeholder?: string;
}

export function MessageComposer({
  onSend,
  isSending,
  isDisabled,
  placeholder = 'Type a message...',
}: MessageComposerProps) {
  const [text, setText] = useState('');

  const handleSend = async () => {
    const trimmed = text.trim();
    if (!trimmed || isSending || isDisabled) return;

    const error = await onSend(trimmed);
    if (!error) {
      setText('');
      Keyboard.dismiss();
    }
  };

  const canSend = text.trim().length > 0 && !isSending && !isDisabled;
  const charCount = text.length;
  const isNearLimit = charCount > AppConfig.chat.maxMessageLength * 0.8;

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder={placeholder}
          placeholderTextColor={AppColors.textTertiary}
          maxLength={AppConfig.chat.maxMessageLength}
          multiline
          editable={!isDisabled}
          returnKeyType="send"
          onSubmitEditing={handleSend}
          blurOnSubmit
        />
        <Pressable
          style={[styles.sendButton, canSend && styles.sendButtonActive]}
          onPress={handleSend}
          disabled={!canSend}
        >
          <Ionicons
            name="send"
            size={20}
            color={canSend ? AppColors.background : AppColors.textTertiary}
          />
        </Pressable>
      </View>
      {isNearLimit && (
        <Text style={styles.charCount}>
          {charCount}/{AppConfig.chat.maxMessageLength}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 0.5,
    borderTopColor: AppColors.border,
    backgroundColor: AppColors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: AppColors.surfaceLight,
    borderRadius: Radius.xl,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    color: AppColors.text,
    fontSize: FontSize.md,
    fontFamily: FontFamily.regular,
    maxHeight: 100,
    minHeight: 40,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    backgroundColor: AppColors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: {
    backgroundColor: AppColors.primary,
  },
  charCount: {
    color: AppColors.warning,
    fontSize: FontSize.xs,
    fontFamily: FontFamily.regular,
    textAlign: 'right',
    marginTop: Spacing.xs,
    paddingRight: Spacing.sm,
  },
});

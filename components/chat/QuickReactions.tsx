import React from 'react';
import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { AppColors, Spacing, Radius } from '@/constants/theme';
import { QUICK_REACTIONS } from '@/constants/sports';

interface QuickReactionsProps {
  onReaction: (emoji: string) => Promise<string | null>;
  disabled: boolean;
}

export function QuickReactions({ onReaction, disabled }: QuickReactionsProps) {
  return (
    <View style={styles.container}>
      {QUICK_REACTIONS.map((emoji) => (
        <ReactionButton
          key={emoji}
          emoji={emoji}
          onPress={() => onReaction(emoji)}
          disabled={disabled}
        />
      ))}
    </View>
  );
}

function ReactionButton({
  emoji,
  onPress,
  disabled,
}: {
  emoji: string;
  onPress: () => void;
  disabled: boolean;
}) {
  const scale = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 1.3,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[styles.button, disabled && styles.buttonDisabled]}
    >
      <Animated.Text style={[styles.emoji, { transform: [{ scale }] }]}>
        {emoji}
      </Animated.Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    backgroundColor: AppColors.surface,
  },
  button: {
    width: 44,
    height: 44,
    borderRadius: Radius.full,
    backgroundColor: AppColors.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  emoji: {
    fontSize: 22,
  },
});

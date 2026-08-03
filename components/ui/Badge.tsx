import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Animated, type ViewStyle, type StyleProp } from 'react-native';
import { AppColors, Radius, Spacing, FontSize, FontFamily, Duration } from '@/constants/theme';

interface BadgeProps {
  label: string;
  variant?: 'live' | 'info' | 'success' | 'warning';
  size?: 'sm' | 'md';
  pulse?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Badge({ label, variant = 'info', size = 'sm', pulse, style }: BadgeProps) {
  const opacity = useRef(new Animated.Value(1)).current;
  const isPulse = pulse ?? variant === 'live';

  useEffect(() => {
    if (isPulse) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0.4,
            duration: Duration.slow * 2,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: Duration.slow * 2,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      opacity.setValue(1);
    }
  }, [isPulse, opacity]);

  const containerStyles = [
    styles.base,
    size === 'sm' && styles.sizeSm,
    size === 'md' && styles.sizeMd,
    variant === 'live' && styles.liveBg,
    variant === 'info' && styles.infoBg,
    variant === 'success' && styles.successBg,
    variant === 'warning' && styles.warningBg,
    style
  ];

  const textStyles = [
    styles.textBase,
    size === 'sm' && styles.textSm,
    size === 'md' && styles.textMd,
    (variant === 'live' || variant === 'info' || variant === 'success') && { color: AppColors.text },
    variant === 'warning' && { color: AppColors.background },
  ];

  return (
    <Animated.View style={[containerStyles, isPulse && { opacity }]}>
      <Text style={textStyles}>{label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizeSm: {
    paddingVertical: 2,
    paddingHorizontal: Spacing.sm,
  },
  sizeMd: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  liveBg: {
    backgroundColor: AppColors.live,
  },
  infoBg: {
    backgroundColor: AppColors.primary,
  },
  successBg: {
    backgroundColor: AppColors.success,
  },
  warningBg: {
    backgroundColor: AppColors.warning,
  },
  textBase: {
    fontFamily: FontFamily.semiBold,
  },
  textSm: {
    fontSize: FontSize.xs,
  },
  textMd: {
    fontSize: FontSize.sm,
  },
});

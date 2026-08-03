import React, { useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  Pressable, 
  Animated, 
  ActivityIndicator, 
  View,
  type StyleProp,
  type ViewStyle,
  type TextStyle
} from 'react-native';
import { AppColors, Radius, Spacing, FontSize, FontFamily, Duration } from '@/constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function Button({ 
  title, 
  onPress, 
  variant = 'primary', 
  size = 'md', 
  disabled = false, 
  loading = false, 
  icon,
  style
}: ButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (disabled || loading) return;
    Animated.timing(scale, {
      toValue: 0.95,
      duration: Duration.fast,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(scale, {
      toValue: 1,
      duration: Duration.fast,
      useNativeDriver: true,
    }).start();
  };

  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';
  const isGhost = variant === 'ghost';
  const isDanger = variant === 'danger';

  const containerStyles = [
    styles.base,
    size === 'sm' && styles.sizeSm,
    size === 'md' && styles.sizeMd,
    size === 'lg' && styles.sizeLg,
    (size === 'md' || size === 'lg') && styles.sizeMdLg,
    isPrimary && styles.primaryBg,
    isSecondary && styles.secondaryBg,
    isGhost && styles.ghostBg,
    isDanger && styles.dangerBg,
    (disabled || loading) && styles.disabled,
    style
  ];

  const textStyles = [
    styles.textBase,
    size === 'sm' && styles.textSm,
    size === 'md' && styles.textMd,
    size === 'lg' && styles.textLg,
    isPrimary && styles.primaryText,
    isSecondary && styles.secondaryText,
    isGhost && styles.ghostText,
    isDanger && styles.dangerText,
  ];

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
    >
      <Animated.View style={[containerStyles, { transform: [{ scale }] }]}>
        {loading ? (
          <ActivityIndicator color={isPrimary || isDanger ? AppColors.text : AppColors.primary} size="small" />
        ) : (
          <View style={styles.content}>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            <Text style={textStyles}>{title}</Text>
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizeSm: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.full,
  },
  sizeMdLg: {
    borderRadius: Radius.lg,
  },
  sizeMd: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  sizeLg: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  primaryBg: {
    backgroundColor: AppColors.primary,
  },
  secondaryBg: {
    backgroundColor: AppColors.surface,
    borderWidth: 1,
    borderColor: AppColors.primary,
  },
  ghostBg: {
    backgroundColor: 'transparent',
  },
  dangerBg: {
    backgroundColor: AppColors.error,
  },
  disabled: {
    opacity: 0.6,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: Spacing.sm,
  },
  textBase: {
    fontFamily: FontFamily.semiBold,
    textAlign: 'center',
  },
  textSm: {
    fontSize: FontSize.sm,
  },
  textMd: {
    fontSize: FontSize.md,
  },
  textLg: {
    fontSize: FontSize.lg,
  },
  primaryText: {
    color: AppColors.background,
  },
  secondaryText: {
    color: AppColors.primary,
  },
  ghostText: {
    color: AppColors.textSecondary,
  },
  dangerText: {
    color: AppColors.text,
  },
});

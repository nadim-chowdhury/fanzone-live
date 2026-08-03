import React, { useRef } from 'react';
import { StyleSheet, View, Pressable, Animated, type ViewStyle, type StyleProp } from 'react-native';
import { AppColors, Radius, Shadow, Duration, Spacing } from '@/constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: 'default' | 'outlined' | 'glass';
  onPress?: () => void;
}

export function Card({ children, style, variant = 'default', onPress }: CardProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.timing(scale, {
      toValue: 0.98,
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

  const cardStyle = [
    styles.base,
    variant === 'default' && styles.default,
    variant === 'outlined' && styles.outlined,
    variant === 'glass' && styles.glass,
    style,
  ];

  const content = <View style={cardStyle}>{children}</View>;

  if (onPress) {
    return (
      <Pressable 
        onPress={onPress} 
        onPressIn={handlePressIn} 
        onPressOut={handlePressOut}
      >
        <Animated.View style={{ transform: [{ scale }] }}>
          {content}
        </Animated.View>
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    overflow: 'hidden',
  },
  default: {
    backgroundColor: AppColors.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: AppColors.border,
  },
  glass: {
    backgroundColor: AppColors.glass,
    borderWidth: 1,
    borderColor: AppColors.border,
  },
});

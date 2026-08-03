import React from 'react';
import { StyleSheet, View, ActivityIndicator, Text } from 'react-native';
import { AppColors, Spacing, FontSize, FontFamily } from '@/constants/theme';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message }: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={AppColors.primary} />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    padding: Spacing.lg,
  },
  message: {
    marginTop: Spacing.md,
    color: AppColors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: FontFamily.medium,
    textAlign: 'center',
  },
});

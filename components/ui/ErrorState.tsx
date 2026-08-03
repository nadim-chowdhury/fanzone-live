import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { AppColors, Spacing, FontSize, FontFamily } from '@/constants/theme';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorState({ 
  title = 'Something went wrong', 
  message, 
  onRetry, 
  retryLabel = 'Try Again' 
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>❌</Text>
      <Text style={styles.title}>{title}</Text>
      {message && <Text style={styles.message}>{message}</Text>}
      {onRetry && (
        <View style={styles.actionContainer}>
          <Button 
            title={retryLabel} 
            onPress={onRetry} 
            variant="secondary" 
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xxl,
  },
  icon: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  title: {
    color: AppColors.text,
    fontSize: FontSize.lg,
    fontFamily: FontFamily.semiBold,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  message: {
    color: AppColors.textSecondary,
    fontSize: FontSize.md,
    fontFamily: FontFamily.regular,
    textAlign: 'center',
  },
  actionContainer: {
    marginTop: Spacing.lg,
  },
});

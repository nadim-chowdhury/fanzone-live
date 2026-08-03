import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { AppColors, Spacing, FontSize, FontFamily } from '@/constants/theme';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, subtitle, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      {icon && <Text style={styles.icon}>{icon}</Text>}
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {actionLabel && onAction && (
        <View style={styles.actionContainer}>
          <Button 
            title={actionLabel} 
            onPress={onAction} 
            variant="ghost" 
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
  subtitle: {
    color: AppColors.textSecondary,
    fontSize: FontSize.md,
    fontFamily: FontFamily.regular,
    textAlign: 'center',
  },
  actionContainer: {
    marginTop: Spacing.lg,
  },
});

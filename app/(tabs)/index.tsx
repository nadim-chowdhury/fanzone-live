import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { EmptyState } from '@/components/ui/EmptyState';
import { AppColors, FontFamily, FontSize, Spacing } from '@/constants/theme';
import { Text } from 'react-native';

export default function LiveScreen() {
  return (
    <Screen edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.logo}>FanZone</Text>
        <Text style={styles.logoAccent}>LIVE</Text>
      </View>
      <View style={styles.content}>
        <EmptyState
          icon="📡"
          title="No live match right now"
          subtitle="Check upcoming fixtures or return later when a match is live."
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    gap: Spacing.sm,
  },
  logo: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: AppColors.text,
  },
  logoAccent: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: AppColors.primary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { EmptyState } from '@/components/ui/EmptyState';
import { AppColors, FontFamily, FontSize, Spacing } from '@/constants/theme';

export default function FixturesScreen() {
  return (
    <Screen edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Fixtures</Text>
      </View>
      <View style={styles.content}>
        <EmptyState
          icon="📅"
          title="No upcoming fixtures"
          subtitle="Fixture schedules will appear here once available."
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: AppColors.text,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
});

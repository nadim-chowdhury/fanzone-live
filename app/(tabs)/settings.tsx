import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { AppColors, FontFamily, FontSize, Spacing, Radius } from '@/constants/theme';

export default function SettingsScreen() {
  return (
    <Screen edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
        </View>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>About</Text>
          <Text style={styles.cardText}>FanZone Live v1.0.0</Text>
          <Text style={styles.cardText}>Watch live sports and chat with fans.</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Legal</Text>
          <Text style={styles.cardLink}>Privacy Policy</Text>
          <Text style={styles.cardLink}>Terms of Use</Text>
          <Text style={styles.cardLink}>Community Guidelines</Text>
        </Card>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: Spacing.xxxl,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  title: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: AppColors.text,
  },
  card: {
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  cardTitle: {
    fontSize: FontSize.lg,
    fontFamily: FontFamily.semiBold,
    color: AppColors.text,
    marginBottom: Spacing.xs,
  },
  cardText: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.regular,
    color: AppColors.textSecondary,
  },
  cardLink: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.medium,
    color: AppColors.primary,
    paddingVertical: Spacing.xs,
  },
});

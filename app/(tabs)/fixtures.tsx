/**
 * FanZone Live — Fixtures Screen
 *
 * Displays upcoming and recent match fixtures.
 */

import React from 'react';
import { View, Text, StyleSheet, SectionList, RefreshControl } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { LoadingState } from '@/components/ui/LoadingState';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { FixtureCard } from '@/components/fixtures/FixtureCard';
import { OfflineBanner } from '@/components/ui/OfflineBanner';
import { AdBanner } from '@/services/ad.service';
import { useFixtures } from '@/hooks/useFixtures';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { formatDayGroup } from '@/utils/date';
import type { Match } from '@/types/match';
import { AppColors, FontFamily, FontSize, Spacing } from '@/constants/theme';

interface FixtureSection {
  title: string;
  data: Match[];
}

export default function FixturesScreen() {
  const { isOnline } = useNetworkStatus();
  const { upcoming, recent, isLoading, error, refetch } = useFixtures();

  // Build sections for SectionList
  const sections: FixtureSection[] = [];

  if (upcoming.length > 0) {
    // Group upcoming by day
    const grouped = new Map<string, Match[]>();
    for (const match of upcoming) {
      const dayLabel = formatDayGroup(match.startsAt);
      const existing = grouped.get(dayLabel) ?? [];
      existing.push(match);
      grouped.set(dayLabel, existing);
    }
    for (const [title, data] of grouped) {
      sections.push({ title, data });
    }
  }

  if (recent.length > 0) {
    sections.push({ title: 'Recent Results', data: recent });
  }

  // ─── Loading ───────────────────────────────────────────
  if (isLoading) {
    return (
      <Screen edges={['top']}>
        <OfflineBanner visible={!isOnline} />
        <Header />
        <LoadingState message="Loading fixtures..." />
      </Screen>
    );
  }

  // ─── Error ─────────────────────────────────────────────
  if (error) {
    return (
      <Screen edges={['top']}>
        <OfflineBanner visible={!isOnline} />
        <Header />
        <ErrorState title="Failed to load fixtures" message={error} onRetry={refetch} />
      </Screen>
    );
  }

  // ─── Empty ─────────────────────────────────────────────
  if (sections.length === 0) {
    return (
      <Screen edges={['top']}>
        <OfflineBanner visible={!isOnline} />
        <Header />
        <EmptyState
          icon="📅"
          title="No fixtures available"
          subtitle="Check back later for upcoming matches."
          actionLabel="Refresh"
          onAction={refetch}
        />
      </Screen>
    );
  }

  // ─── Fixtures List ─────────────────────────────────────
  return (
    <Screen edges={['top']}>
      <OfflineBanner visible={!isOnline} />
      <Header />
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <FixtureCard match={item} />}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={refetch}
            tintColor={AppColors.primary}
            colors={[AppColors.primary]}
          />
        }
        ListFooterComponent={<AdBanner />}
      />
    </Screen>
  );
}

// ─── Screen Header ─────────────────────────────────────────

function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Fixtures</Text>
    </View>
  );
}

// ─── Styles ────────────────────────────────────────────────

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
  listContent: {
    paddingBottom: Spacing.xxxl,
  },
  sectionHeader: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.semiBold,
    color: AppColors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});

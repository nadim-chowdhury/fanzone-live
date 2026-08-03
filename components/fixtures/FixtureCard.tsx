/**
 * FanZone Live — Fixture Card Component
 *
 * Displays an upcoming match fixture with team names, date/time, and sport.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppColors, Spacing, FontSize, FontFamily, Radius } from '@/constants/theme';
import { Card } from '@/components/ui/Card';
import { SPORT_ICONS } from '@/constants/sports';
import { formatTime, formatDayGroup } from '@/utils/date';
import type { Match } from '@/types/match';

interface FixtureCardProps {
  match: Match;
}

export function FixtureCard({ match }: FixtureCardProps) {
  const sportIcon = SPORT_ICONS[match.sport] ?? '🏆';

  return (
    <Card style={styles.card}>
      {/* League / Sport Row */}
      <View style={styles.topRow}>
        <Text style={styles.sportIcon}>{sportIcon}</Text>
        <Text style={styles.league} numberOfLines={1}>
          {match.league ?? match.sport}
        </Text>
        <Text style={styles.time}>{formatTime(match.startsAt)}</Text>
      </View>

      {/* Teams */}
      <View style={styles.teamsRow}>
        <Text style={styles.teamName} numberOfLines={1}>{match.teamA}</Text>
        <Text style={styles.vs}>vs</Text>
        <Text style={styles.teamName} numberOfLines={1}>{match.teamB}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: Spacing.xl,
    marginVertical: Spacing.xs,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  sportIcon: {
    fontSize: 16,
  },
  league: {
    flex: 1,
    color: AppColors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: FontFamily.medium,
  },
  time: {
    color: AppColors.primary,
    fontSize: FontSize.sm,
    fontFamily: FontFamily.semiBold,
  },
  teamsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  teamName: {
    flex: 1,
    color: AppColors.text,
    fontSize: FontSize.md,
    fontFamily: FontFamily.semiBold,
  },
  vs: {
    color: AppColors.textTertiary,
    fontSize: FontSize.sm,
    fontFamily: FontFamily.regular,
    marginHorizontal: Spacing.md,
  },
});

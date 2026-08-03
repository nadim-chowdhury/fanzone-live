import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AppColors, Spacing, FontSize, FontFamily, Radius } from '@/constants/theme';
import { Badge } from '@/components/ui/Badge';
import type { Match } from '@/types/match';

interface MatchHeaderProps {
  match: Match;
}

export function MatchHeader({ match }: MatchHeaderProps) {
  const isLive = match.status === 'live' || match.status === 'half_time';
  const statusLabel = match.status === 'half_time' ? 'HT' : match.minute ?? '';

  return (
    <View style={styles.container}>
      {/* Status Row */}
      <View style={styles.statusRow}>
        {isLive && <Badge label="LIVE" variant="live" />}
        {match.league && (
          <Text style={styles.league}>{match.league}</Text>
        )}
      </View>

      {/* Score Row */}
      <View style={styles.scoreRow}>
        {/* Team A */}
        <View style={styles.teamContainer}>
          <Text style={styles.teamName} numberOfLines={2}>{match.teamA}</Text>
        </View>

        {/* Score */}
        <View style={styles.scoreContainer}>
          <Text style={styles.score}>{match.scoreA}</Text>
          <Text style={styles.scoreDivider}>-</Text>
          <Text style={styles.score}>{match.scoreB}</Text>
        </View>

        {/* Team B */}
        <View style={styles.teamContainer}>
          <Text style={styles.teamName} numberOfLines={2}>{match.teamB}</Text>
        </View>
      </View>

      {/* Minute / Status */}
      {isLive && statusLabel !== '' && (
        <Text style={styles.minute}>{statusLabel}{match.status === 'live' ? "'" : ''}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.xl,
    marginVertical: Spacing.sm,
    alignItems: 'center',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  league: {
    color: AppColors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: FontFamily.medium,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  teamContainer: {
    flex: 1,
    alignItems: 'center',
  },
  teamName: {
    color: AppColors.text,
    fontSize: FontSize.lg,
    fontFamily: FontFamily.semiBold,
    textAlign: 'center',
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  score: {
    color: AppColors.text,
    fontSize: 40,
    fontFamily: FontFamily.bold,
  },
  scoreDivider: {
    color: AppColors.textTertiary,
    fontSize: 28,
    fontFamily: FontFamily.regular,
  },
  minute: {
    color: AppColors.primary,
    fontSize: FontSize.md,
    fontFamily: FontFamily.semiBold,
    marginTop: Spacing.sm,
  },
});

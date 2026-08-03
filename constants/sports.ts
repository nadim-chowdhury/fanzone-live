/**
 * FanZone Live — Sports Constants
 */

import type { SportCategory } from '@/types/match';

export const SPORT_LABELS: Record<SportCategory, string> = {
  football: 'Football',
  cricket: 'Cricket',
  basketball: 'Basketball',
  tennis: 'Tennis',
  other: 'Other',
};

export const SPORT_ICONS: Record<SportCategory, string> = {
  football: '⚽',
  cricket: '🏏',
  basketball: '🏀',
  tennis: '🎾',
  other: '🏆',
};

export const QUICK_REACTIONS = ['🔥', '⚽', '🎯', '🚩', '😱', '👏'] as const;

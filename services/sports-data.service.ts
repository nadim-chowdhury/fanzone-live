/**
 * FanZone Live — Sports Data Service
 *
 * Provides API integrations and data normalization for external sports data sources.
 * Acts as an abstraction layer between external sports APIs (TheSportsDB / API-Football)
 * and internal FanZone Live domain models.
 */

import type { Match } from '@/types/match';
import { getUpcomingMatches, getRecentMatches } from '@/services/matches.service';

export interface ExternalFixtureRaw {
  idEvent?: string;
  strEvent?: string;
  strHomeTeam?: string;
  strAwayTeam?: string;
  strThumb?: string;
  strLeague?: string;
  strTimestamp?: string;
  intHomeScore?: string | number;
  intAwayScore?: string | number;
}

/**
 * Normalizes external API fixture payload into FanZone Live Match interface.
 */
export function normalizeFixture(raw: ExternalFixtureRaw): Partial<Match> {
  return {
    id: raw.idEvent || `ext-${Date.now()}`,
    sport: 'football',
    league: raw.strLeague || 'General',
    teamA: raw.strHomeTeam || 'Team A',
    teamB: raw.strAwayTeam || 'Team B',
    scoreA: Number(raw.intHomeScore) || 0,
    scoreB: Number(raw.intAwayScore) || 0,
    status: 'scheduled',
    startsAt: raw.strTimestamp || new Date().toISOString(),
  };
}

/**
 * Safely fetches fixtures with automatic fallback handling.
 */
export async function getUpcomingFixturesWithFallback(): Promise<Match[]> {
  try {
    return await getUpcomingMatches();
  } catch (error) {
    console.warn('[SportsDataService] Failed to fetch live fixtures, returning empty list fallback:', error);
    return [];
  }
}

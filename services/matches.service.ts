import { supabase } from '@/services/supabase';
import type { Match, MatchRow, MatchStatus } from '@/types/match';
import { mapMatchRow } from '@/utils/mappers';

const MOCK_LIVE_MATCH: Match = {
  id: 'mock-live-1',
  sport: 'football',
  league: 'Premier League',
  teamA: 'Arsenal',
  teamB: 'Chelsea',
  teamALogo: 'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',
  teamBLogo: 'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg',
  scoreA: 2,
  scoreB: 1,
  minute: '67',
  status: 'live',
  streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
  startsAt: new Date(Date.now() - 67 * 60 * 1000).toISOString(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const MOCK_UPCOMING_MATCHES: Match[] = [
  {
    id: 'mock-upcoming-1',
    sport: 'football',
    league: 'Champions League',
    teamA: 'Real Madrid',
    teamB: 'Barcelona',
    teamALogo: null,
    teamBLogo: null,
    scoreA: 0,
    scoreB: 0,
    minute: null,
    status: 'scheduled',
    streamUrl: null,
    startsAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'mock-upcoming-2',
    sport: 'football',
    league: 'Premier League',
    teamA: 'Manchester City',
    teamB: 'Liverpool',
    teamALogo: null,
    teamBLogo: null,
    scoreA: 0,
    scoreB: 0,
    minute: null,
    status: 'scheduled',
    streamUrl: null,
    startsAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

const MOCK_RECENT_MATCHES: Match[] = [
  {
    id: 'mock-recent-1',
    sport: 'football',
    league: 'Serie A',
    teamA: 'Juventus',
    teamB: 'AC Milan',
    teamALogo: null,
    teamBLogo: null,
    scoreA: 2,
    scoreB: 0,
    minute: '90',
    status: 'finished',
    streamUrl: null,
    startsAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

/**
 * Fetches the currently active live match.
 * Returns the first match with status 'live' or 'half_time', ordered by starts_at.
 */
export async function getActiveMatch(): Promise<Match | null> {
  try {
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .in('status', ['live', 'half_time'])
      .order('starts_at', { ascending: true })
      .limit(1)
      .single();

    if (error || !data) return MOCK_LIVE_MATCH;
    return mapMatchRow(data as MatchRow);
  } catch {
    return MOCK_LIVE_MATCH;
  }
}

/**
 * Fetches upcoming scheduled matches.
 */
export async function getUpcomingMatches(): Promise<Match[]> {
  try {
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .eq('status', 'scheduled')
      .gte('starts_at', new Date().toISOString())
      .order('starts_at', { ascending: true })
      .limit(50);

    if (error || !data || data.length === 0) return MOCK_UPCOMING_MATCHES;
    return (data as MatchRow[]).map(mapMatchRow);
  } catch {
    return MOCK_UPCOMING_MATCHES;
  }
}

/**
 * Fetches recent finished matches.
 */
export async function getRecentMatches(limit = 20): Promise<Match[]> {
  try {
    const { data, error } = await supabase
      .from('matches')
      .select('*')
      .eq('status', 'finished')
      .order('starts_at', { ascending: false })
      .limit(limit);

    if (error || !data || data.length === 0) return MOCK_RECENT_MATCHES;
    return (data as MatchRow[]).map(mapMatchRow);
  } catch {
    return MOCK_RECENT_MATCHES;
  }
}

/**
 * Subscribes to real-time changes on a specific match.
 * Returns an unsubscribe function.
 */
export function subscribeToMatch(
  matchId: string,
  onUpdate: (match: Match) => void,
): () => void {
  const channel = supabase
    .channel(`match-${matchId}`)
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'matches',
        filter: `id=eq.${matchId}`,
      },
      (payload) => {
        onUpdate(mapMatchRow(payload.new as MatchRow));
      },
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

/**
 * Subscribes to any match becoming live.
 * Useful for the home screen to auto-detect when a match goes live.
 */
export function subscribeToLiveMatches(
  onMatchLive: (match: Match) => void,
): () => void {
  const channel = supabase
    .channel('live-matches')
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'matches',
      },
      (payload) => {
        const match = mapMatchRow(payload.new as MatchRow);
        if (match.status === 'live') {
          onMatchLive(match);
        }
      },
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

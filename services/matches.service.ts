import { supabase } from '@/services/supabase';
import type { Match, MatchRow, MatchStatus } from '@/types/match';
import { mapMatchRow } from '@/utils/mappers';

/**
 * Fetches the currently active live match.
 * Returns the first match with status 'live' or 'half_time', ordered by starts_at.
 */
export async function getActiveMatch(): Promise<Match | null> {
  const { data, error } = await supabase
    .from('matches')
    .select('*')
    .in('status', ['live', 'half_time'])
    .order('starts_at', { ascending: true })
    .limit(1)
    .single();

  if (error || !data) return null;
  return mapMatchRow(data as MatchRow);
}

/**
 * Fetches upcoming scheduled matches.
 */
export async function getUpcomingMatches(): Promise<Match[]> {
  const { data, error } = await supabase
    .from('matches')
    .select('*')
    .eq('status', 'scheduled')
    .gte('starts_at', new Date().toISOString())
    .order('starts_at', { ascending: true })
    .limit(50);

  if (error || !data) return [];
  return (data as MatchRow[]).map(mapMatchRow);
}

/**
 * Fetches recent finished matches.
 */
export async function getRecentMatches(limit = 20): Promise<Match[]> {
  const { data, error } = await supabase
    .from('matches')
    .select('*')
    .eq('status', 'finished')
    .order('starts_at', { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return (data as MatchRow[]).map(mapMatchRow);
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

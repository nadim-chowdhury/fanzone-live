/**
 * FanZone Live — Fixtures Hook
 *
 * Fetches upcoming and recent matches from Supabase.
 */

import { useState, useEffect, useCallback } from 'react';
import type { Match } from '@/types/match';
import { getUpcomingMatches, getRecentMatches } from '@/services/matches.service';

interface UseFixturesResult {
  upcoming: Match[];
  recent: Match[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useFixtures(): UseFixturesResult {
  const [upcoming, setUpcoming] = useState<Match[]>([]);
  const [recent, setRecent] = useState<Match[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFixtures = useCallback(async () => {
    try {
      setError(null);
      setIsLoading(true);

      const [upcomingData, recentData] = await Promise.all([
        getUpcomingMatches(),
        getRecentMatches(10),
      ]);

      setUpcoming(upcomingData);
      setRecent(recentData);
    } catch {
      setError('Failed to load fixtures');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFixtures();
  }, [fetchFixtures]);

  return { upcoming, recent, isLoading, error, refetch: fetchFixtures };
}

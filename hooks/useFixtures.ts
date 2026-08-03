/**
 * FanZone Live — Fixtures Hook
 *
 * Fetches upcoming and recent matches from Supabase.
 */

import { useState, useEffect, useCallback } from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Match } from '@/types/match';
import { getUpcomingMatches, getRecentMatches } from '@/services/matches.service';

const FIXTURES_CACHE_KEY = '@fanzone:cached_fixtures';

interface CachedFixtures {
  upcoming: Match[];
  recent: Match[];
  timestamp: number;
}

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

  // Load from local storage cache initially
  useEffect(() => {
    async function loadCache() {
      if (Platform.OS === 'web' && typeof window === 'undefined') return;
      try {
        const cached = await AsyncStorage.getItem(FIXTURES_CACHE_KEY);
        if (cached) {
          const parsed: CachedFixtures = JSON.parse(cached);
          if (parsed.upcoming && parsed.recent) {
            setUpcoming(parsed.upcoming);
            setRecent(parsed.recent);
            setIsLoading(false);
          }
        }
      } catch {
        // Ignore cache read error
      }
    }

    loadCache();
  }, []);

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

      // Persist to local storage cache
      const cachePayload: CachedFixtures = {
        upcoming: upcomingData,
        recent: recentData,
        timestamp: Date.now(),
      };
      AsyncStorage.setItem(FIXTURES_CACHE_KEY, JSON.stringify(cachePayload)).catch(() => {});
    } catch {
      // If network fails but we have cached data, don't show hard error
      if (upcoming.length === 0 && recent.length === 0) {
        setError('Failed to load fixtures');
      }
    } finally {
      setIsLoading(false);
    }
  }, [upcoming.length, recent.length]);

  useEffect(() => {
    fetchFixtures();
  }, [fetchFixtures]);

  return { upcoming, recent, isLoading, error, refetch: fetchFixtures };
}

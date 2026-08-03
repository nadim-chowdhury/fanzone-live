import { useState, useEffect, useCallback } from 'react';
import type { Match } from '@/types/match';
import { getActiveMatch, subscribeToMatch, subscribeToLiveMatches } from '@/services/matches.service';

interface UseLiveMatchResult {
  match: Match | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useLiveMatch(): UseLiveMatchResult {
  const [match, setMatch] = useState<Match | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMatch = useCallback(async () => {
    try {
      setError(null);
      setIsLoading(true);
      const activeMatch = await getActiveMatch();
      setMatch(activeMatch);
    } catch (err) {
      setError('Failed to load match data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMatch();
  }, [fetchMatch]);

  // Subscribe to updates for the current match
  useEffect(() => {
    if (!match) return;

    const unsubscribe = subscribeToMatch(match.id, (updatedMatch) => {
      setMatch(updatedMatch);
    });

    return unsubscribe;
  }, [match?.id]);

  // Subscribe to detect when any match goes live
  useEffect(() => {
    if (match) return; // Already have a live match

    const unsubscribe = subscribeToLiveMatches((liveMatch) => {
      setMatch(liveMatch);
    });

    return unsubscribe;
  }, [match]);

  return { match, isLoading, error, refetch: fetchMatch };
}

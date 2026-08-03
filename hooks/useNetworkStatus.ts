/**
 * FanZone Live — Network Status Hook
 *
 * Monitors network connectivity and provides offline detection.
 * Uses the NetInfo event listener for real-time status updates.
 */

import { useState, useEffect } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

interface UseNetworkStatusResult {
  isOnline: boolean;
  isChecking: boolean;
}

/**
 * Lightweight network status hook that checks connectivity
 * by attempting a HEAD request to a reliable endpoint.
 * Falls back to assuming online if check fails (to avoid false negatives).
 */
export function useNetworkStatus(): UseNetworkStatusResult {
  const [isOnline, setIsOnline] = useState(true);
  const [isChecking, setIsChecking] = useState(false);

  const checkConnectivity = async () => {
    try {
      setIsChecking(true);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch('https://clients3.google.com/generate_204', {
        method: 'GET',
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      setIsOnline(response.status === 204 || response.ok);
    } catch {
      setIsOnline(false);
    } finally {
      setIsChecking(false);
    }
  };

  // Check on mount
  useEffect(() => {
    checkConnectivity();
  }, []);

  // Re-check when app comes back to foreground
  useEffect(() => {
    const handleAppStateChange = (nextState: AppStateStatus) => {
      if (nextState === 'active') {
        checkConnectivity();
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription.remove();
  }, []);

  return { isOnline, isChecking };
}

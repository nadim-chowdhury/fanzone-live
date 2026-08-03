import { useState, useEffect } from 'react';
import { getOrCreateFanIdentity, checkFanStatus } from '@/services/fan-identity.service';

interface UseAnonymousFanResult {
  fanId: string;
  fanName: string;
  isLoading: boolean;
  isMuted: boolean;
  isBanned: boolean;
}

export function useAnonymousFan(): UseAnonymousFanResult {
  const [fanId, setFanId] = useState('');
  const [fanName, setFanName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isBanned, setIsBanned] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function initialize() {
      try {
        const identity = await getOrCreateFanIdentity();
        if (cancelled) return;

        setFanId(identity.id);
        setFanName(identity.displayName);

        // Check moderation status
        const status = await checkFanStatus(identity.id);
        if (cancelled) return;

        setIsMuted(status.isMuted);
        setIsBanned(status.isBanned);
      } catch {
        // Fallback identity — app should still work
        if (!cancelled) {
          setFanId('anonymous');
          setFanName('Fan');
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    initialize();
    return () => { cancelled = true; };
  }, []);

  return { fanId, fanName, isLoading, isMuted, isBanned };
}

import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import { supabase } from '@/services/supabase';
import { generateFanName } from '@/utils/fan-name';
import type { AnonymousFan, AnonymousFanRow } from '@/types/fan';
import { mapFanRow } from '@/utils/mappers';

const FAN_ID_KEY = '@fanzone:fan_id';
const FAN_NAME_KEY = '@fanzone:fan_name';

interface FanIdentity {
  id: string;
  displayName: string;
}

/**
 * Gets or creates the anonymous fan identity.
 * Persists across sessions via AsyncStorage.
 */
export async function getOrCreateFanIdentity(): Promise<FanIdentity> {
  if (Platform.OS === 'web' && typeof window === 'undefined') {
    return { id: 'ssr-fan', displayName: 'Fan' };
  }

  // Check local storage first
  const [storedId, storedName] = await Promise.all([
    AsyncStorage.getItem(FAN_ID_KEY),
    AsyncStorage.getItem(FAN_NAME_KEY),
  ]);

  if (storedId && storedName) {
    // Update last_seen_at in background (fire and forget)
    updateLastSeen(storedId);
    return { id: storedId, displayName: storedName };
  }

  // Generate new identity
  const id = Crypto.randomUUID();
  const displayName = generateFanName();

  // Persist locally
  await Promise.all([
    AsyncStorage.setItem(FAN_ID_KEY, id),
    AsyncStorage.setItem(FAN_NAME_KEY, displayName),
  ]);

  // Register in Supabase (fire and forget — don't block on this)
  registerFan(id, displayName);

  return { id, displayName };
}

/**
 * Checks if the current fan is muted or banned.
 */
export async function checkFanStatus(fanId: string): Promise<{
  isMuted: boolean;
  isBanned: boolean;
}> {
  const { data, error } = await supabase
    .from('anonymous_fans')
    .select('is_muted, is_banned, muted_until')
    .eq('id', fanId)
    .single();

  if (error || !data) {
    return { isMuted: false, isBanned: false };
  }

  // Check if mute has expired
  const isMuted = data.is_muted && 
    (!data.muted_until || new Date(data.muted_until) > new Date());

  return {
    isMuted: Boolean(isMuted),
    isBanned: Boolean(data.is_banned),
  };
}

async function registerFan(id: string, displayName: string): Promise<void> {
  await supabase.from('anonymous_fans').upsert({
    id,
    display_name: displayName,
    is_muted: false,
    is_banned: false,
    last_seen_at: new Date().toISOString(),
  });
}

async function updateLastSeen(fanId: string): Promise<void> {
  await supabase
    .from('anonymous_fans')
    .update({ last_seen_at: new Date().toISOString() })
    .eq('id', fanId);
}

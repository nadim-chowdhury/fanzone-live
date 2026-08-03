/**
 * FanZone Live — Supabase Client
 *
 * Initializes and exports the Supabase client used by all services.
 * Uses AsyncStorage for session persistence on mobile.
 */

import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppConfig } from '@/constants/config';

export const supabase = createClient(
  AppConfig.supabaseUrl,
  AppConfig.supabaseAnonKey,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
    realtime: {
      params: {
        eventsPerSecond: 10,
      },
    },
  },
);

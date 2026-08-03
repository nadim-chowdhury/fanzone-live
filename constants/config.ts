/**
 * FanZone Live — Application Configuration
 *
 * Central configuration for services, limits, and feature flags.
 * For production, sensitive values should come from environment variables.
 */

export const AppConfig = {
  appName: 'FanZone Live',

  // ─── Supabase ──────────────────────────────────────────
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL || 'YOUR_SUPABASE_URL',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY',

  // ─── Chat ──────────────────────────────────────────────
  chat: {
    maxMessageLength: 200,
    pageSize: 50,
    rateLimitMessages: 5,
    rateLimitWindowMs: 10_000, // 5 messages per 10 seconds
  },

  // ─── Ads (Adsterra) ───────────────────────────────────
  ads: {
    enabled: true,
    bannerPlacementId: process.env.EXPO_PUBLIC_ADSTERRA_BANNER_ID || '',
    interstitialPlacementId: process.env.EXPO_PUBLIC_ADSTERRA_INTERSTITIAL_ID || '',
    socialBarPlacementId: process.env.EXPO_PUBLIC_ADSTERRA_SOCIAL_BAR_ID || '',
    interstitialCooldownMs: 300_000, // 5 min between interstitials
    showAfterSessionMs: 60_000,      // Social bar after 60s
  },

  // ─── Feature Flags ────────────────────────────────────
  features: {
    chatEnabled: true,
    reactionsEnabled: true,
    fixturesEnabled: true,
    adsEnabled: true,
  },
} as const;

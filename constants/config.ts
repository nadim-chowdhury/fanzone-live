/**
 * FanZone Live — Application Configuration
 *
 * Central configuration for services, limits, and feature flags.
 * For production, sensitive values should come from environment variables.
 */

export const AppConfig = {
  appName: 'FanZone Live',

  // ─── Supabase ──────────────────────────────────────────
  // Replace with your actual Supabase project credentials
  supabaseUrl: 'YOUR_SUPABASE_URL',
  supabaseAnonKey: 'YOUR_SUPABASE_ANON_KEY',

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
    bannerPlacementId: '',
    interstitialPlacementId: '',
    socialBarPlacementId: '',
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

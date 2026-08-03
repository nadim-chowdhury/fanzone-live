/**
 * FanZone Live — Fan Types
 */

export interface AnonymousFan {
  id: string;
  displayName: string;
  isMuted: boolean;
  isBanned: boolean;
  mutedUntil: string | null;
  createdAt: string;
  lastSeenAt: string;
}

/** Maps Supabase snake_case rows */
export interface AnonymousFanRow {
  id: string;
  display_name: string;
  is_muted: boolean;
  is_banned: boolean;
  muted_until: string | null;
  created_at: string;
  last_seen_at: string;
}

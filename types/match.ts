/**
 * FanZone Live — Match Types
 */

export type SportCategory = 'football' | 'cricket' | 'basketball' | 'tennis' | 'other';

export type MatchStatus = 'scheduled' | 'live' | 'half_time' | 'finished' | 'cancelled';

export interface Match {
  id: string;
  sport: SportCategory;
  league: string | null;
  teamA: string;
  teamB: string;
  teamALogo: string | null;
  teamBLogo: string | null;
  scoreA: number;
  scoreB: number;
  minute: string | null;
  status: MatchStatus;
  streamUrl: string | null;
  startsAt: string;
  createdAt: string;
  updatedAt: string;
}

/** Maps Supabase snake_case rows to camelCase Match interface */
export interface MatchRow {
  id: string;
  sport: SportCategory;
  league: string | null;
  team_a: string;
  team_b: string;
  team_a_logo: string | null;
  team_b_logo: string | null;
  score_a: number;
  score_b: number;
  minute: string | null;
  status: MatchStatus;
  stream_url: string | null;
  starts_at: string;
  created_at: string;
  updated_at: string;
}

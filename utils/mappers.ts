/**
 * FanZone Live — Data Mappers
 *
 * Converts between Supabase snake_case rows and app camelCase interfaces.
 * Centralizes all data transformation in one place.
 */

import type { Match, MatchRow } from '@/types/match';
import type { ChatMessage, ChatMessageRow } from '@/types/chat';
import type { AnonymousFan, AnonymousFanRow } from '@/types/fan';

// ─── Match Mappers ─────────────────────────────────────────

export function mapMatchRow(row: MatchRow): Match {
  return {
    id: row.id,
    sport: row.sport,
    league: row.league,
    teamA: row.team_a,
    teamB: row.team_b,
    teamALogo: row.team_a_logo,
    teamBLogo: row.team_b_logo,
    scoreA: row.score_a,
    scoreB: row.score_b,
    minute: row.minute,
    status: row.status,
    streamUrl: row.stream_url,
    startsAt: row.starts_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ─── Chat Message Mappers ──────────────────────────────────

export function mapChatMessageRow(row: ChatMessageRow): ChatMessage {
  return {
    id: row.id,
    matchId: row.match_id,
    fanId: row.fan_id,
    fanName: row.fan_name,
    message: row.message,
    messageType: row.message_type,
    isDeleted: row.is_deleted,
    createdAt: row.created_at,
  };
}

// ─── Fan Mappers ───────────────────────────────────────────

export function mapFanRow(row: AnonymousFanRow): AnonymousFan {
  return {
    id: row.id,
    displayName: row.display_name,
    isMuted: row.is_muted,
    isBanned: row.is_banned,
    mutedUntil: row.muted_until,
    createdAt: row.created_at,
    lastSeenAt: row.last_seen_at,
  };
}

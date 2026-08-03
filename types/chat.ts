/**
 * FanZone Live — Chat Types
 */

export type MessageType = 'text' | 'reaction';

export interface ChatMessage {
  id: string;
  matchId: string;
  fanId: string;
  fanName: string;
  message: string;
  messageType: MessageType;
  isDeleted: boolean;
  createdAt: string;
}

/** Maps Supabase snake_case rows to camelCase ChatMessage interface */
export interface ChatMessageRow {
  id: string;
  match_id: string;
  fan_id: string;
  fan_name: string;
  message: string;
  message_type: MessageType;
  is_deleted: boolean;
  created_at: string;
}

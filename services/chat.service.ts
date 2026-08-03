import { supabase } from '@/services/supabase';
import type { ChatMessage, ChatMessageRow } from '@/types/chat';
import { mapChatMessageRow } from '@/utils/mappers';
import { AppConfig } from '@/constants/config';

const MOCK_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'mock-msg-1',
    matchId: 'mock-live-1',
    fanId: 'fan-1',
    fanName: '⚡ SpeedDemon92',
    message: 'What a goal by Saka! 🔥',
    messageType: 'text',
    isDeleted: false,
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: 'mock-msg-2',
    matchId: 'mock-live-1',
    fanId: 'fan-2',
    fanName: '⚽ GoalHunter15',
    message: 'Offside for sure! 🚩',
    messageType: 'text',
    isDeleted: false,
    createdAt: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
  },
  {
    id: 'mock-msg-3',
    matchId: 'mock-live-1',
    fanId: 'fan-3',
    fanName: '🔥 BlueLion_27',
    message: 'Hala Madrid!! 🔥',
    messageType: 'text',
    isDeleted: false,
    createdAt: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
  },
  {
    id: 'mock-msg-4',
    matchId: 'mock-live-1',
    fanId: 'fan-4',
    fanName: '🎯 StrikerAce',
    message: '⚽',
    messageType: 'reaction',
    isDeleted: false,
    createdAt: new Date(Date.now() - 30 * 1000).toISOString(),
  },
];

/**
 * Fetches the most recent chat messages for a match.
 */
export async function getChatMessages(
  matchId: string,
  limit = AppConfig.chat.pageSize,
): Promise<ChatMessage[]> {
  try {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('match_id', matchId)
      .eq('is_deleted', false)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !data || data.length === 0) return MOCK_CHAT_MESSAGES;
    return (data as ChatMessageRow[]).map(mapChatMessageRow).reverse();
  } catch {
    return MOCK_CHAT_MESSAGES;
  }
}

/**
 * Sends a chat message.
 */
export async function sendMessage(params: {
  matchId: string;
  fanId: string;
  fanName: string;
  message: string;
  messageType: 'text' | 'reaction';
}): Promise<ChatMessage | null> {
  const { data, error } = await supabase
    .from('chat_messages')
    .insert({
      match_id: params.matchId,
      fan_id: params.fanId,
      fan_name: params.fanName,
      message: params.message,
      message_type: params.messageType,
    })
    .select()
    .single();

  if (error || !data) return null;
  return mapChatMessageRow(data as ChatMessageRow);
}

/**
 * Subscribes to new chat messages for a match in real time.
 * Returns an unsubscribe function.
 */
export function subscribeToChatMessages(
  matchId: string,
  onNewMessage: (message: ChatMessage) => void,
): () => void {
  const channel = supabase
    .channel(`chat-${matchId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'chat_messages',
        filter: `match_id=eq.${matchId}`,
      },
      (payload) => {
        const message = mapChatMessageRow(payload.new as ChatMessageRow);
        if (!message.isDeleted) {
          onNewMessage(message);
        }
      },
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

import { supabase } from '@/services/supabase';
import type { ChatMessage, ChatMessageRow } from '@/types/chat';
import { mapChatMessageRow } from '@/utils/mappers';
import { AppConfig } from '@/constants/config';

/**
 * Fetches the most recent chat messages for a match.
 */
export async function getChatMessages(
  matchId: string,
  limit = AppConfig.chat.pageSize,
): Promise<ChatMessage[]> {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('match_id', matchId)
    .eq('is_deleted', false)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return (data as ChatMessageRow[]).map(mapChatMessageRow).reverse();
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

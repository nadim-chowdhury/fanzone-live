import { useState, useEffect, useCallback, useRef } from 'react';
import type { ChatMessage } from '@/types/chat';
import { getChatMessages, sendMessage, subscribeToChatMessages } from '@/services/chat.service';
import { sanitizeMessage, validateMessage } from '@/utils/validation';
import { AppConfig } from '@/constants/config';

interface UseChatResult {
  messages: ChatMessage[];
  isLoading: boolean;
  error: string | null;
  sendText: (text: string) => Promise<string | null>;
  sendReaction: (emoji: string) => Promise<string | null>;
  isSending: boolean;
  isRateLimited: boolean;
}

export function useChat(matchId: string | null, fanId: string, fanName: string): UseChatResult {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isRateLimited, setIsRateLimited] = useState(false);
  const messageTimestamps = useRef<number[]>([]);
  const knownMessageIds = useRef(new Set<string>());

  // Fetch initial messages
  useEffect(() => {
    if (!matchId) return;

    let cancelled = false;

    async function loadMessages() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getChatMessages(matchId!);
        if (!cancelled) {
          setMessages(data);
          knownMessageIds.current = new Set(data.map((m) => m.id));
        }
      } catch {
        if (!cancelled) setError('Failed to load chat');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadMessages();
    return () => { cancelled = true; };
  }, [matchId]);

  // Subscribe to real-time messages
  useEffect(() => {
    if (!matchId) return;

    const unsubscribe = subscribeToChatMessages(matchId, (newMessage) => {
      // Deduplicate — avoid showing messages we already have
      if (knownMessageIds.current.has(newMessage.id)) return;
      knownMessageIds.current.add(newMessage.id);
      setMessages((prev) => [...prev, newMessage]);
    });

    return unsubscribe;
  }, [matchId]);

  // Rate limiting check
  const checkRateLimit = useCallback((): boolean => {
    const now = Date.now();
    const windowStart = now - AppConfig.chat.rateLimitWindowMs;
    messageTimestamps.current = messageTimestamps.current.filter((t) => t > windowStart);

    if (messageTimestamps.current.length >= AppConfig.chat.rateLimitMessages) {
      setIsRateLimited(true);
      // Auto-clear rate limit after window expires
      const oldestInWindow = messageTimestamps.current[0];
      const clearIn = oldestInWindow + AppConfig.chat.rateLimitWindowMs - now;
      setTimeout(() => setIsRateLimited(false), clearIn);
      return true;
    }

    return false;
  }, []);

  const sendText = useCallback(async (text: string): Promise<string | null> => {
    if (!matchId) return 'No active match';

    const sanitized = sanitizeMessage(text);
    const validationError = validateMessage(sanitized);
    if (validationError) return validationError;
    if (checkRateLimit()) return 'Slow down! Too many messages.';

    // Create optimistic message
    const tempId = `temp-${Date.now()}-${Math.random()}`;
    const tempMessage: ChatMessage = {
      id: tempId,
      matchId,
      fanId,
      fanName,
      message: sanitized,
      messageType: 'text',
      isDeleted: false,
      createdAt: new Date().toISOString(),
    };

    knownMessageIds.current.add(tempId);
    setMessages((prev) => [...prev, tempMessage]);
    setIsSending(true);

    try {
      const result = await sendMessage({
        matchId,
        fanId,
        fanName,
        message: sanitized,
        messageType: 'text',
      });

      if (!result) {
        // Rollback on failure
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
        knownMessageIds.current.delete(tempId);
        return 'Failed to send message';
      }

      // Replace temp message with server response
      knownMessageIds.current.add(result.id);
      setMessages((prev) => prev.map((m) => (m.id === tempId ? result : m)));
      messageTimestamps.current.push(Date.now());
      return null; // null = success
    } catch {
      // Rollback on failure
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      knownMessageIds.current.delete(tempId);
      return 'Failed to send message';
    } finally {
      setIsSending(false);
    }
  }, [matchId, fanId, fanName, checkRateLimit]);

  const sendReaction = useCallback(async (emoji: string): Promise<string | null> => {
    if (!matchId) return 'No active match';
    if (checkRateLimit()) return 'Slow down!';

    // Create optimistic reaction message
    const tempId = `temp-${Date.now()}-${Math.random()}`;
    const tempMessage: ChatMessage = {
      id: tempId,
      matchId,
      fanId,
      fanName,
      message: emoji,
      messageType: 'reaction',
      isDeleted: false,
      createdAt: new Date().toISOString(),
    };

    knownMessageIds.current.add(tempId);
    setMessages((prev) => [...prev, tempMessage]);

    try {
      const result = await sendMessage({
        matchId,
        fanId,
        fanName,
        message: emoji,
        messageType: 'reaction',
      });

      if (!result) {
        // Rollback on failure
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
        knownMessageIds.current.delete(tempId);
        return 'Failed to send reaction';
      }

      // Replace temp message with server response
      knownMessageIds.current.add(result.id);
      setMessages((prev) => prev.map((m) => (m.id === tempId ? result : m)));
      messageTimestamps.current.push(Date.now());
      return null;
    } catch {
      // Rollback on failure
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      knownMessageIds.current.delete(tempId);
      return 'Failed to send reaction';
    }
  }, [matchId, fanId, fanName, checkRateLimit]);

  return { messages, isLoading, error, sendText, sendReaction, isSending, isRateLimited };
}

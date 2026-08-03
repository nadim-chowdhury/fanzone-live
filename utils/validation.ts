/**
 * FanZone Live — Validation Utilities
 *
 * Input validation and sanitization for chat messages.
 */

import { AppConfig } from '@/constants/config';

/** Basic blocked words list — extend via Supabase blocked_words table */
const LOCAL_BLOCKED_WORDS = [
  // Add initial blocked words here
  // The full list should be fetched from Supabase for remote updates
] as const;

/**
 * Validates a chat message before sending.
 * Returns null if valid, or an error string if invalid.
 */
export function validateMessage(message: string): string | null {
  const trimmed = message.trim();

  if (trimmed.length === 0) {
    return 'Message cannot be empty';
  }

  if (trimmed.length > AppConfig.chat.maxMessageLength) {
    return `Message must be ${AppConfig.chat.maxMessageLength} characters or less`;
  }

  if (containsBlockedWords(trimmed)) {
    return 'Message contains inappropriate content';
  }

  return null;
}

/**
 * Checks if a message contains any blocked words.
 */
export function containsBlockedWords(
  message: string,
  additionalWords: string[] = [],
): boolean {
  const lowerMessage = message.toLowerCase();
  const allBlocked = [...LOCAL_BLOCKED_WORDS, ...additionalWords];

  return allBlocked.some((word) => lowerMessage.includes(word.toLowerCase()));
}

/**
 * Sanitizes a message by trimming whitespace and removing
 * excessive line breaks.
 */
export function sanitizeMessage(message: string): string {
  return message
    .trim()
    .replace(/\n{3,}/g, '\n\n')     // Max 2 consecutive newlines
    .replace(/\s{2,}/g, ' ')         // Collapse multiple spaces
    .slice(0, AppConfig.chat.maxMessageLength);
}

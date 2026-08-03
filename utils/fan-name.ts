/**
 * FanZone Live — Fan Name Generator
 *
 * Generates fun, memorable anonymous display names for fans.
 * Format: {Adjective}{Noun}_{Number}
 */

const ADJECTIVES = [
  'Swift', 'Bold', 'Fierce', 'Lucky', 'Royal',
  'Epic', 'Rapid', 'Iron', 'Storm', 'Golden',
  'Blazing', 'Shadow', 'Cosmic', 'Thunder', 'Mighty',
  'Phantom', 'Crimson', 'Silver', 'Turbo', 'Neon',
] as const;

const NOUNS = [
  'Fan', 'Tiger', 'Eagle', 'Wolf', 'Lion',
  'Hawk', 'Fox', 'Striker', 'Keeper', 'Ace',
  'Ranger', 'Knight', 'Hunter', 'Legend', 'Phoenix',
  'Viper', 'Panther', 'Falcon', 'Spartan', 'Rebel',
] as const;

/**
 * Generates a random fan display name.
 * Example outputs: "SwiftTiger_42", "BoldEagle_87", "GoldenStriker_15"
 */
export function generateFanName(): string {
  const adjective = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  const number = Math.floor(Math.random() * 99) + 1;

  return `${adjective}${noun}_${number}`;
}

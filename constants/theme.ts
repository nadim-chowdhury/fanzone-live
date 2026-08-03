/**
 * FanZone Live — Design System Tokens
 *
 * Dark-first, sports-oriented design system.
 * All components should reference these tokens instead of hardcoding values.
 */

import { Platform } from 'react-native';

// ─── Colors ────────────────────────────────────────────────
export const AppColors = {
  // Backgrounds
  background:    '#0B0F17',
  surface:       '#151C28',
  surfaceLight:  '#1A2332',
  border:        '#1E2738',

  // Brand
  primary:       '#00F0FF',
  primaryMuted:  '#00F0FF1A',
  secondary:     '#FF2A6D',
  accent:        '#7C3AED',

  // Semantic
  live:          '#E11D48',
  success:       '#10B981',
  warning:       '#F59E0B',
  error:         '#EF4444',

  // Text
  text:          '#FFFFFF',
  textSecondary: '#94A3B8',
  textTertiary:  '#475569',

  // Overlays
  overlay:       '#0B0F17CC',
  glass:         '#FFFFFF0D',
} as const;

// ─── Spacing ───────────────────────────────────────────────
export const Spacing = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  xxl:  24,
  xxxl: 32,
} as const;

// ─── Border Radius ─────────────────────────────────────────
export const Radius = {
  sm:   8,
  md:   12,
  lg:   16,
  xl:   20,
  full: 9999,
} as const;

// ─── Typography ────────────────────────────────────────────
export const FontSize = {
  xs:    11,
  sm:    13,
  md:    15,
  lg:    17,
  xl:    20,
  xxl:   24,
  title: 28,
} as const;

export const FontFamily = {
  regular:  'Inter_400Regular',
  medium:   'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold:     'Inter_700Bold',
} as const;

// ─── Shadows (platform-specific) ──────────────────────────
export const Shadow = {
  sm: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.15,
      shadowRadius: 2,
    },
    android: { elevation: 2 },
    default: {},
  }),
  md: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
    },
    android: { elevation: 4 },
    default: {},
  }),
  lg: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.25,
      shadowRadius: 16,
    },
    android: { elevation: 8 },
    default: {},
  }),
} as const;

// ─── Animation Durations ───────────────────────────────────
export const Duration = {
  fast:   150,
  normal: 250,
  slow:   400,
} as const;

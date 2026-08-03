/**
 * FanZone Live — Fixture Types
 */

import type { SportCategory } from './match';

export interface Fixture {
  id: string;
  sport: SportCategory;
  league: string;
  teamA: string;
  teamB: string;
  teamALogo: string | null;
  teamBLogo: string | null;
  startsAt: string;
  venue: string | null;
}

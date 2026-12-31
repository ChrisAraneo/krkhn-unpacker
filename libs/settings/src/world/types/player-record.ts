import type { Prisoner } from './prisoner';

export interface PlayerRecord {
  active: number;
  name: string;
  viewX: number;
  viewY: number;
  minimapOn: number;
  human: number;
  intelligence: number;
  showEvents: number;
  christian: number;
  mainCastle: number;
  techLevel: number;
  techLevelSeen: number;
  battleActed: number;
  battleIdle: number;
  prisoners: readonly Prisoner[];
  battleScore: number;
  queenMood: number;
  queenPortrait: number;
  queenNextTurn: number;
}

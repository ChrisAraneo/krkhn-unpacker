import { createJoinedBytes, toBytesFromDoubleWord } from '@krkhn/common';
import type { GameOptions } from '../types/game-options';

export const REFERENCE_OPTIONS: GameOptions = Object.freeze({
  animations: 1,
  grid: 0,
  debugText: 0,
  fastMove: 0,
  music: 1,
  sfx: 1,
  scrollSpeed: 8,
  mouseSpeed: 8,
  brightness: 0,
});

export const REFERENCE_OPTIONS_BYTES: Uint8Array = createJoinedBytes([
  toBytesFromDoubleWord(1),
  toBytesFromDoubleWord(0),
  toBytesFromDoubleWord(0),
  toBytesFromDoubleWord(0),
  toBytesFromDoubleWord(1),
  toBytesFromDoubleWord(1),
  new Uint8Array([8, 8, 0]),
]);

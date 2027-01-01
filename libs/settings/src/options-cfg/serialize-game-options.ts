import { BYTE_MASK, createJoinedBytes, toBytesFromDoubleWord } from '@krkhn/common';
import type { GameOptions } from './types/game-options';

export const serializeGameOptions = (options: GameOptions): Uint8Array =>
  createJoinedBytes([
    toBytesFromDoubleWord(options.animations),
    toBytesFromDoubleWord(options.grid),
    toBytesFromDoubleWord(options.debugText),
    toBytesFromDoubleWord(options.fastMove),
    toBytesFromDoubleWord(options.music),
    toBytesFromDoubleWord(options.sfx),
    new Uint8Array([
      options.scrollSpeed & BYTE_MASK,
      options.mouseSpeed & BYTE_MASK,
      options.brightness & BYTE_MASK,
    ]),
  ]);

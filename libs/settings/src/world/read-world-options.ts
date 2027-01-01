import { readGameOptions } from '../options-cfg/read-game-options';
import { OPTIONS_OFFSET } from './consts';
import type { GameOptions } from '../options-cfg/types/game-options';

export const readWorldOptions = (world: Uint8Array): GameOptions =>
  readGameOptions(world, OPTIONS_OFFSET);

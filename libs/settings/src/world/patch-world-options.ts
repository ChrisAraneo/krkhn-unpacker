import { patchBytes } from '@krkhn/common';
import { serializeGameOptions } from '../options-cfg/serialize-game-options';
import { OPTIONS_OFFSET } from './consts';
import type { GameOptions } from '../options-cfg/types/game-options';

export const patchWorldOptions = (world: Uint8Array, options: GameOptions): Uint8Array =>
  patchBytes(world, OPTIONS_OFFSET, serializeGameOptions(options));

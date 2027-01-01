import { createJoinedBytes, createSizedBytes } from '@krkhn/common';
import { SAVE_NAME_SIZE, WORLD_SIZE } from './consts';
import type { SaveGame } from './types/save-game';

export const serializeSaveGame = (save: SaveGame): Uint8Array =>
  createJoinedBytes([
    createSizedBytes(save.name, SAVE_NAME_SIZE),
    createSizedBytes(save.world, WORLD_SIZE),
  ]);

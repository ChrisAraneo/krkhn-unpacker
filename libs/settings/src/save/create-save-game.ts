import { createSizedBytes, toBytesFromText } from '@krkhn/common';
import { SAVE_NAME_SIZE, WORLD_SIZE } from './consts';
import type { SaveGame } from './types/save-game';

export const createSaveGame = (name: string, world: Uint8Array): SaveGame => ({
  name: createSizedBytes(toBytesFromText(name), SAVE_NAME_SIZE),
  world: createSizedBytes(world, WORLD_SIZE),
});

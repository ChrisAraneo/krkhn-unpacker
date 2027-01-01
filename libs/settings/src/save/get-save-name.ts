import { sliceNulTerminated, toTextFromBytes } from '@krkhn/common';
import type { SaveGame } from './types/save-game';

export const getSaveName = (save: SaveGame): string =>
  toTextFromBytes(sliceNulTerminated(save.name));

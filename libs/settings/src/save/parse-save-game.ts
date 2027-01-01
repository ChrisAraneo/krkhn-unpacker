import { size } from 'lodash-es';
import { match } from 'ts-pattern';
import { sliceBytes } from '@krkhn/common';
import { SAVE_NAME_SIZE, SAVE_SIZE, WORLD_OFFSET, WORLD_SIZE } from './consts';
import type { SaveGame } from './types/save-game';

export const parseSaveGame = (data: Uint8Array): SaveGame | undefined =>
  match(size(data) === SAVE_SIZE)
    .with(true, (): SaveGame | undefined => ({
      name: sliceBytes(data, 0, SAVE_NAME_SIZE),
      world: sliceBytes(data, WORLD_OFFSET, WORLD_SIZE),
    }))
    .otherwise(() => undefined);

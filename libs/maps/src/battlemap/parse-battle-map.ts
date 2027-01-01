import { size } from 'lodash-es';
import { match } from 'ts-pattern';
import { createTileGrid } from '../grid/create-tile-grid';
import { BATTLE_MAP_CELL_COUNT, BATTLE_MAP_SIZE } from './consts';
import type { BattleMap } from './types/battle-map';

export const parseBattleMap = (data: Uint8Array): BattleMap | undefined =>
  match(size(data) === BATTLE_MAP_SIZE)
    .with(true, (): BattleMap | undefined => ({
      tiles: createTileGrid(data, 0, BATTLE_MAP_CELL_COUNT),
    }))
    .otherwise(() => undefined);

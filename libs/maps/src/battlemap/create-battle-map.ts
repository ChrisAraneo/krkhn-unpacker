import { createSizedGrid } from '../grid/create-sized-grid';
import { BATTLE_MAP_CELL_COUNT } from './consts';
import type { BattleMap } from './types/battle-map';
import type { TileGrid } from '../grid/types/tile-grid';

export const createBattleMap = (tiles: TileGrid): BattleMap => ({
  tiles: createSizedGrid(tiles, BATTLE_MAP_CELL_COUNT),
});

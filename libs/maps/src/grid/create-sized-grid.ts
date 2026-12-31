import { map, range } from 'lodash-es';
import { TILE_OUTSIDE } from './consts';
import type { TileGrid } from './types/tile-grid';

export const createSizedGrid = (grid: TileGrid, count: number): TileGrid =>
  map(range(count), (index) => grid[index] ?? TILE_OUTSIDE);

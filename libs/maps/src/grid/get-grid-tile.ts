import { TILE_OUTSIDE } from './consts';
import type { TileGrid } from './types/tile-grid';

export const getGridTile = (grid: TileGrid, stride: number, x: number, y: number): number =>
  grid[x * stride + y] ?? TILE_OUTSIDE;

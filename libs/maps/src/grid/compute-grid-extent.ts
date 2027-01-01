import { findIndex, range } from 'lodash-es';
import { match } from 'ts-pattern';
import { TILE_OUTSIDE } from './consts';
import { getGridTile } from './get-grid-tile';
import type { GridExtent } from './types/grid-extent';
import type { TileGrid } from './types/tile-grid';

const NOT_FOUND = -1;

const toExtent = (found: number, limit: number): number =>
  match(found)
    .with(NOT_FOUND, () => limit)
    .otherwise(() => found);

export const computeGridExtent = (grid: TileGrid, stride: number, limit: number): GridExtent => ({
  width: toExtent(
    findIndex(range(limit), (x) => getGridTile(grid, stride, x, 0) === TILE_OUTSIDE),
    limit,
  ),
  height: toExtent(
    findIndex(range(limit), (y) => getGridTile(grid, stride, 0, y) === TILE_OUTSIDE),
    limit,
  ),
});

import { includes, map, range } from 'lodash-es';
import { match } from 'ts-pattern';
import { TILE_OUTSIDE } from '../consts';
import type { TileGrid } from '../types/tile-grid';

export const REFERENCE_STRIDE = 4;

export const REFERENCE_LIMIT = 4;

export const REFERENCE_COUNT = 16;

export const createReferenceGrid = (outside: readonly number[]): TileGrid =>
  map(range(REFERENCE_COUNT), (index) =>
    match(includes(outside, index))
      .with(true, () => TILE_OUTSIDE)
      .otherwise(() => index),
  );

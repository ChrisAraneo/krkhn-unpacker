import { flatMap, range } from 'lodash-es';
import { match } from 'ts-pattern';
import { BYTE_BITS, BYTE_MASK } from '@krkhn/common';
import { TILE_OUTSIDE } from '../../grid/consts';
import { BATTLE_MAP_STRIDE } from '../consts';

export const REFERENCE_WIDTH = 16;

export const REFERENCE_HEIGHT = 7;

const toTile = (x: number, y: number): number =>
  match(x < REFERENCE_WIDTH && y < REFERENCE_HEIGHT)
    .with(true, () => x * BATTLE_MAP_STRIDE + y)
    .otherwise(() => TILE_OUTSIDE);

export const REFERENCE_BATTLE_MAP_BYTES: Uint8Array = new Uint8Array(
  flatMap(range(BATTLE_MAP_STRIDE), (x) =>
    flatMap(range(BATTLE_MAP_STRIDE), (y) => [
      toTile(x, y) & BYTE_MASK,
      (toTile(x, y) >>> BYTE_BITS) & BYTE_MASK,
    ]),
  ),
);

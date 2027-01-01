import { flatMap, range } from 'lodash-es';
import { match } from 'ts-pattern';
import { BYTE_BITS, BYTE_MASK, createJoinedBytes } from '@krkhn/common';
import { TILE_OUTSIDE } from '../../grid/consts';
import { MAIN_MAP_STRIDE, SEASON_AUTUMN } from '../consts';

export const REFERENCE_WIDTH = 3;

export const REFERENCE_HEIGHT = 4;

export const REFERENCE_PORT_TILE = 0x2cc;

export const REFERENCE_TRAP_CELL = { x: 1, y: 2 };

export const REFERENCE_ODD_TRAP_CELL = { x: 2, y: 3 };

export const REFERENCE_SEASON = SEASON_AUTUMN;

const isInside = (x: number, y: number): boolean => x < REFERENCE_WIDTH && y < REFERENCE_HEIGHT;

const toBaseTile = (x: number, y: number): number =>
  match(isInside(x, y))
    .with(true, () => 0x100 + x * 16 + y)
    .otherwise(() => TILE_OUTSIDE);

const toOverlayTile = (x: number, y: number): number =>
  match(x === 0 && y === 0)
    .with(true, () => REFERENCE_PORT_TILE)
    .otherwise(() => TILE_OUTSIDE);

const toRoadTile = (): number => TILE_OUTSIDE;

const isCell = (x: number, y: number, cell: { x: number; y: number }): boolean =>
  x === cell.x && y === cell.y;

const toTrapByte = (x: number, y: number): number =>
  match(isCell(x, y, REFERENCE_TRAP_CELL))
    .with(true, () => 1)
    .otherwise(() =>
      match(isCell(x, y, REFERENCE_ODD_TRAP_CELL))
        .with(true, () => 0xfe)
        .otherwise(() => 0),
    );

const toCells = <T>(toValue: (x: number, y: number) => T): T[] =>
  flatMap(range(MAIN_MAP_STRIDE), (x) => flatMap(range(MAIN_MAP_STRIDE), (y) => [toValue(x, y)]));

const toLayerBytes = (toTile: (x: number, y: number) => number): Uint8Array =>
  new Uint8Array(
    flatMap(toCells(toTile), (tile) => [tile & BYTE_MASK, (tile >>> BYTE_BITS) & BYTE_MASK]),
  );

export const REFERENCE_MAIN_MAP_BYTES: Uint8Array = createJoinedBytes([
  toLayerBytes(toBaseTile),
  toLayerBytes(toOverlayTile),
  toLayerBytes(toRoadTile),
  new Uint8Array(toCells(toTrapByte)),
  new Uint8Array([REFERENCE_SEASON]),
]);

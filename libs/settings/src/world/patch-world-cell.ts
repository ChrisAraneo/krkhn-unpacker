import { flatMap } from 'lodash-es';
import { BYTE_BITS, BYTE_MASK, patchBytes } from '@krkhn/common';
import { computeCellOffset } from './internal/compute-cell-offset';
import type { WorldCell } from './types/world-cell';

export const patchWorldCell = (
  world: Uint8Array,
  x: number,
  y: number,
  cell: WorldCell,
): Uint8Array =>
  patchBytes(
    world,
    computeCellOffset(x, y),
    new Uint8Array(
      flatMap(cell.layers, (tile) => [tile & BYTE_MASK, (tile >>> BYTE_BITS) & BYTE_MASK]),
    ),
  );

import { map, range } from 'lodash-es';
import { WORD_BYTES, getWord } from '@krkhn/common';
import { CELL_LAYER_COUNT } from './consts';
import { computeCellOffset } from './internal/compute-cell-offset';
import type { WorldCell } from './types/world-cell';

export const readWorldCell = (world: Uint8Array, x: number, y: number): WorldCell => ({
  layers: map(range(CELL_LAYER_COUNT), (layer) =>
    getWord(world, computeCellOffset(x, y) + layer * WORD_BYTES),
  ),
});

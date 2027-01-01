import { describe, expect, it } from 'vitest';

import { getDoubleWord, matchBytes } from '@krkhn/common';
import { patchWorldCell } from './patch-world-cell';
import { readWorldCell } from './read-world-cell';
import {
  REFERENCE_CELL_TIMERS,
  REFERENCE_CELL_X,
  REFERENCE_CELL_Y,
  createReferenceWorld,
} from './internal/reference-world.testutil';

const WORLD = createReferenceWorld();

const CELL_OFFSET = REFERENCE_CELL_X * 0x578 + REFERENCE_CELL_Y * 0x0e;

describe('patchWorldCell', () => {
  it('should not change the world when the cell is not changed', () => {
    expect(
      matchBytes(
        patchWorldCell(
          WORLD,
          REFERENCE_CELL_X,
          REFERENCE_CELL_Y,
          readWorldCell(WORLD, REFERENCE_CELL_X, REFERENCE_CELL_Y),
        ),
        WORLD,
      ),
    ).toBe(true);
  });

  it('should write the three layers of a cell', () => {
    expect(
      readWorldCell(
        patchWorldCell(WORLD, REFERENCE_CELL_X, REFERENCE_CELL_Y, { layers: [1, 2, 3] }),
        REFERENCE_CELL_X,
        REFERENCE_CELL_Y,
      ).layers,
    ).toEqual([1, 2, 3]);
  });

  it('should not change the animation timers of the cell', () => {
    expect([
      getDoubleWord(
        patchWorldCell(WORLD, REFERENCE_CELL_X, REFERENCE_CELL_Y, { layers: [1, 2, 3] }),
        CELL_OFFSET + 6,
      ),
      getDoubleWord(
        patchWorldCell(WORLD, REFERENCE_CELL_X, REFERENCE_CELL_Y, { layers: [1, 2, 3] }),
        CELL_OFFSET + 10,
      ),
    ]).toEqual([REFERENCE_CELL_TIMERS[0], REFERENCE_CELL_TIMERS[1]]);
  });

  it('should not change the world when the cell has no layers', () => {
    expect(
      matchBytes(patchWorldCell(WORLD, REFERENCE_CELL_X, REFERENCE_CELL_Y, { layers: [] }), WORLD),
    ).toBe(true);
  });
});

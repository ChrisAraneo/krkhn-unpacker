import { map } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toBytesFromText } from '@krkhn/common';
import { createPackedPlacements } from './create-packed-placements';

const PARTS = [
  {
    entry: { path: 'A.TXT', offset: 72, size: 3, slotsOffset: 20, slotIndex: 0 },
    bytes: toBytesFromText('abcd'),
  },
  {
    entry: { path: 'D/B.TXT', offset: 105, size: 2, slotsOffset: 79, slotIndex: 0 },
    bytes: toBytesFromText('xy'),
  },
];

describe('createPackedPlacements', () => {
  it('should place the first file at the data start', () => {
    expect(createPackedPlacements(PARTS, 102).placements[0]?.offset).toBe(102);
  });

  it('should place each file after the previous file', () => {
    expect(map(createPackedPlacements(PARTS, 102).placements, (placed) => placed.offset)).toEqual([
      102, 106,
    ]);
  });

  it('should set the cursor to the end of the last file', () => {
    expect(createPackedPlacements(PARTS, 102).cursor).toBe(108);
  });

  it('should set the cursor to the data start when there are no parts', () => {
    expect(createPackedPlacements([], 102)).toEqual({ placements: [], cursor: 102 });
  });
});

import { map } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toBytesFromText } from '@krkhn/common';
import { createKeptPlacements } from './create-kept-placements';

const PARTS = [
  {
    entry: { path: 'A.TXT', offset: 72, size: 3, slotsOffset: 20, slotIndex: 0 },
    bytes: toBytesFromText('ABC'),
  },
  {
    entry: { path: 'D/B.TXT', offset: 105, size: 2, slotsOffset: 79, slotIndex: 0 },
    bytes: toBytesFromText('xy'),
  },
];

describe('createKeptPlacements', () => {
  it('should keep the original file offsets', () => {
    expect(map(createKeptPlacements(PARTS), (placed) => placed.offset)).toEqual([72, 105]);
  });

  it('should return the same bytes reference', () => {
    expect(createKeptPlacements(PARTS)[0]?.bytes).toBe(PARTS[0]?.bytes);
  });

  it('should return the entry of each part', () => {
    expect(createKeptPlacements(PARTS)[1]?.entry.path).toBe('D/B.TXT');
  });

  it('should return an empty array when there are no parts', () => {
    expect(createKeptPlacements([])).toEqual([]);
  });
});

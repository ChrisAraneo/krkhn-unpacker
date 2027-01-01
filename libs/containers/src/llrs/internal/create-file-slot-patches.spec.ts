import { describe, expect, it } from 'vitest';

import { toBytesFromText } from '@krkhn/common';
import { createFileSlotPatches } from './create-file-slot-patches';

const PLACEMENTS = [
  {
    entry: { path: 'A.TXT', offset: 72, size: 3, slotsOffset: 20, slotIndex: 0 },
    bytes: toBytesFromText('abcdef'),
    offset: 102,
  },
];

describe('createFileSlotPatches', () => {
  it('should return the slot position, the offset and the size of a file', () => {
    expect(createFileSlotPatches(PLACEMENTS)[0]).toEqual({
      slotsOffset: 20,
      slotIndex: 0,
      offset: 102,
      size: 6,
    });
  });

  it('should use the size of the new bytes', () => {
    expect(createFileSlotPatches(PLACEMENTS)[0]?.size).toBe(6);
  });

  it('should return an empty array when there are no placements', () => {
    expect(createFileSlotPatches([])).toEqual([]);
  });
});

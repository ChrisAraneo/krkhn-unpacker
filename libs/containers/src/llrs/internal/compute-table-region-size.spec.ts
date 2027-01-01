import { describe, expect, it } from 'vitest';

import { computeTableRegionSize } from './compute-table-region-size';

describe('computeTableRegionSize', () => {
  it('should return only the size of the slots for the root table', () => {
    expect(
      computeTableRegionSize({
        prefix: '',
        regionOffset: 20,
        slotsOffset: 20,
        slotCount: 2,
        bytes: new Uint8Array(),
      }),
    ).toBe(52);
  });

  it('should add four bytes for the used count of a subdirectory table', () => {
    expect(
      computeTableRegionSize({
        prefix: 'D/',
        regionOffset: 75,
        slotsOffset: 79,
        slotCount: 1,
        bytes: new Uint8Array(),
      }),
    ).toBe(30);
  });

  it('should return 4 for a subdirectory table with no slots', () => {
    expect(
      computeTableRegionSize({
        prefix: 'D/',
        regionOffset: 75,
        slotsOffset: 79,
        slotCount: 0,
        bytes: new Uint8Array(),
      }),
    ).toBe(4);
  });
});

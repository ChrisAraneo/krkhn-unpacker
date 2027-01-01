import { describe, expect, it } from 'vitest';

import { computeKeptTotal } from './compute-kept-total';

const createPart = (offset: number, count: number) => ({
  entry: { path: 'A.TXT', offset, size: count, slotsOffset: 20, slotIndex: 0 },
  bytes: new Uint8Array(count),
});

describe('computeKeptTotal', () => {
  it('should return the file size when every part fits', () => {
    expect(computeKeptTotal([createPart(72, 3)], 107)).toBe(107);
  });

  it('should return a larger size when a part goes past the end of the file', () => {
    expect(computeKeptTotal([createPart(100, 20)], 107)).toBe(120);
  });

  it('should use the part with the highest end offset', () => {
    expect(computeKeptTotal([createPart(100, 20), createPart(10, 2)], 107)).toBe(120);
  });

  it('should return the file size when there are no parts', () => {
    expect(computeKeptTotal([], 107)).toBe(107);
  });
});

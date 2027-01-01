import { describe, expect, it } from 'vitest';

import { computeCellOffset } from './compute-cell-offset';

describe('computeCellOffset', () => {
  it('should return 0 for the first cell', () => {
    expect(computeCellOffset(0, 0)).toBe(0);
  });

  it('should add 0x578 for the next column', () => {
    expect(computeCellOffset(1, 0)).toBe(0x578);
  });

  it('should add 0x0e for the next row', () => {
    expect(computeCellOffset(0, 1)).toBe(0x0e);
  });

  it('should return the offset of the last cell', () => {
    expect(computeCellOffset(99, 99)).toBe(0x222d2);
  });
});

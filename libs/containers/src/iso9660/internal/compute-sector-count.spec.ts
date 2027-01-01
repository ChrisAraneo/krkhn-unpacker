import { describe, expect, it } from 'vitest';

import { computeSectorCount } from './compute-sector-count';

describe('computeSectorCount', () => {
  it('should return 1 when the size is less than one sector', () => {
    expect(computeSectorCount(3)).toBe(1);
  });

  it('should return 1 when the size is exactly one sector', () => {
    expect(computeSectorCount(2048)).toBe(1);
  });

  it('should round up when the size is one byte more than a sector', () => {
    expect(computeSectorCount(2049)).toBe(2);
  });

  it('should return 0 when the size is 0', () => {
    expect(computeSectorCount(0)).toBe(0);
  });
});

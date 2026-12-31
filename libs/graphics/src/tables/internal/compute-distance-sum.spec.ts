import { describe, expect, it } from 'vitest';

import { computeDistanceSum } from './compute-distance-sum';

describe('computeDistanceSum', () => {
  it('should return the sum plus the largest difference', () => {
    expect(computeDistanceSum(1, 2, 3)).toBe(9);
  });

  it('should return more for one large difference than for three small ones', () => {
    expect(computeDistanceSum(9, 0, 0) > computeDistanceSum(3, 3, 3)).toBe(true);
  });

  it('should return 0 when all differences are 0', () => {
    expect(computeDistanceSum(0, 0, 0)).toBe(0);
  });

  it('should add the largest difference only once when all differences are equal', () => {
    expect(computeDistanceSum(4, 4, 4)).toBe(16);
  });
});

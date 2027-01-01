import { describe, expect, it } from 'vitest';

import { findNearestMagnitude } from './find-nearest-magnitude';

describe('findNearestMagnitude', () => {
  it('should return the index of an exact match', () => {
    expect(findNearestMagnitude(20)).toBe(4);
  });

  it('should return 0 when the target is 0', () => {
    expect(findNearestMagnitude(0)).toBe(0);
  });

  it('should return the index of the closest magnitude', () => {
    expect([findNearestMagnitude(7), findNearestMagnitude(8)]).toEqual([1, 2]);
  });

  it('should return the last index for the largest magnitude', () => {
    expect(findNearestMagnitude(31326)).toBe(127);
  });

  it('should return the last index when the target is too large', () => {
    expect(findNearestMagnitude(99999)).toBe(127);
  });

  it('should return 0 when the target is negative', () => {
    expect(findNearestMagnitude(-100)).toBe(0);
  });
});

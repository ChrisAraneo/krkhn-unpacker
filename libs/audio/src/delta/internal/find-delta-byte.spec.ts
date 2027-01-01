import { describe, expect, it } from 'vitest';

import { findDeltaByte } from './find-delta-byte';
import { computeNextState } from './compute-next-state';

describe('findDeltaByte', () => {
  it('should return 0 when the sample is equal to the state', () => {
    expect(findDeltaByte(0, 0)).toBe(0);
  });

  it('should return a byte from the first half when the sample is higher than the state', () => {
    expect(findDeltaByte(0, 5)).toBe(1);
  });

  it('should return 128 when the sample is one lower than the state', () => {
    expect(findDeltaByte(0, -1)).toBe(128);
  });

  it('should return a byte from the second half when the sample is lower than the state', () => {
    expect(findDeltaByte(0, -6)).toBe(129);
  });

  it('should compare the sample with the leaked state', () => {
    expect(findDeltaByte(1024, 1023)).toBe(0);
  });

  it('should return a byte that decodes to the sample', () => {
    expect(computeNextState(0, findDeltaByte(0, 15))).toBe(15);
  });

  it('should return 127 when the sample is too high', () => {
    expect(findDeltaByte(0, 32767)).toBe(127);
  });
});

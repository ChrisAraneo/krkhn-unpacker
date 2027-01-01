import { every, size, slice } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createDeltaMagnitudes } from './create-delta-magnitudes';

const MAGNITUDES: readonly number[] = createDeltaMagnitudes();

describe('createDeltaMagnitudes', () => {
  it('should return 128 magnitudes', () => {
    expect(size(MAGNITUDES)).toBe(128);
  });

  it('should start with the documented values', () => {
    expect(slice(MAGNITUDES, 0, 8)).toEqual([0, 5, 10, 15, 20, 26, 32, 38]);
  });

  it('should end with the documented values', () => {
    expect(slice(MAGNITUDES, 125, 128)).toEqual([28613, 29939, 31326]);
  });

  it('should return a largest magnitude that is less than 32768', () => {
    expect((MAGNITUDES[127] ?? 0) < 32768).toBe(true);
  });

  it('should return the magnitudes in ascending order', () => {
    expect(every(slice(MAGNITUDES, 1), (value, index) => value > (MAGNITUDES[index] ?? 0))).toBe(
      true,
    );
  });

  it('should have a larger step at the end than at the start', () => {
    expect([
      (MAGNITUDES[1] ?? 0) - (MAGNITUDES[0] ?? 0),
      (MAGNITUDES[127] ?? 0) - (MAGNITUDES[126] ?? 0),
    ]).toEqual([5, 1387]);
  });
});

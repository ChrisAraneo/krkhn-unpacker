import { every, map, range } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toScreenValue } from './to-screen-value';

describe('toScreenValue', () => {
  it('should convert 0 to 0', () => {
    expect(toScreenValue(0)).toBe(0);
  });

  it('should convert 63 to 255', () => {
    expect(toScreenValue(63)).toBe(255);
  });

  it('should copy the two high bits to the two low bits', () => {
    expect(map([1, 16, 32, 62], (value) => toScreenValue(value))).toEqual([4, 65, 130, 251]);
  });

  it('should return at most 255 for every value from 0 to 63', () => {
    expect(every(range(64), (value) => toScreenValue(value) <= 255)).toBe(true);
  });
});

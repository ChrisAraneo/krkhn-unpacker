import { every, map, range } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toRegisterValue } from './to-register-value';
import { toScreenValue } from './to-screen-value';

describe('toRegisterValue', () => {
  it('should convert 255 to 63', () => {
    expect(toRegisterValue(255)).toBe(63);
  });

  it('should convert 0 to 0', () => {
    expect(toRegisterValue(0)).toBe(0);
  });

  it('should reverse toScreenValue for every value from 0 to 63', () => {
    expect(every(range(64), (value) => toRegisterValue(toScreenValue(value)) === value)).toBe(true);
  });

  it('should round down to the lower register value', () => {
    expect(map([3, 4, 129], (value) => toRegisterValue(value))).toEqual([0, 1, 32]);
  });
});

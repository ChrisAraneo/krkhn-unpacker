import { describe, expect, it } from 'vitest';

import { computeTableOffset } from './compute-table-offset';

describe('computeTableOffset', () => {
  it('should return 0 for black', () => {
    expect(computeTableOffset({ red: 0, green: 0, blue: 0 })).toBe(0);
  });

  it('should return 32767 for white', () => {
    expect(computeTableOffset({ red: 255, green: 255, blue: 255 })).toBe(32767);
  });

  it('should ignore the low three bits of each component', () => {
    expect(computeTableOffset({ red: 7, green: 7, blue: 7 })).toBe(0);
  });

  it('should return 16644 for the color 128, 64, 32', () => {
    expect(computeTableOffset({ red: 128, green: 64, blue: 32 })).toBe(16644);
  });
});

import { describe, expect, it } from 'vitest';

import { computeColorDistance } from './compute-color-distance';

describe('computeColorDistance', () => {
  it('should return 0 when the colors are equal', () => {
    expect(computeColorDistance({ red: 7, green: 8, blue: 9 }, { red: 7, green: 8, blue: 9 })).toBe(
      0,
    );
  });

  it('should use the absolute difference of each component', () => {
    expect(computeColorDistance({ red: 0, green: 0, blue: 0 }, { red: 1, green: 2, blue: 3 })).toBe(
      9,
    );
  });

  it('should return the same distance when the colors are swapped', () => {
    expect(computeColorDistance({ red: 1, green: 2, blue: 3 }, { red: 0, green: 0, blue: 0 })).toBe(
      9,
    );
  });

  it('should return 1020 for black and white', () => {
    expect(
      computeColorDistance({ red: 0, green: 0, blue: 0 }, { red: 255, green: 255, blue: 255 }),
    ).toBe(1020);
  });
});

import { describe, expect, it } from 'vitest';

import { computePlayerOffset } from './compute-player-offset';

describe('computePlayerOffset', () => {
  it('should return the offset of the first player', () => {
    expect(computePlayerOffset(0)).toBe(0x222f8);
  });

  it('should add one record size for the next player', () => {
    expect(computePlayerOffset(1)).toBe(0x222f8 + 0x58f);
  });

  it('should return the end of the last record for index 5', () => {
    expect(computePlayerOffset(5)).toBe(0x23ec3);
  });
});

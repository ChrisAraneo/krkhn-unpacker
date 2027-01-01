import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { DELTA_TABLE } from './delta-table';

describe('DELTA_TABLE', () => {
  it('should contain 256 values', () => {
    expect(size(DELTA_TABLE)).toBe(256);
  });

  it('should contain values from 0 to 31326 in the first half', () => {
    expect([DELTA_TABLE[0], DELTA_TABLE[1], DELTA_TABLE[127]]).toEqual([0, 5, 31326]);
  });

  it('should contain values from -1 to -31327 in the second half', () => {
    expect([DELTA_TABLE[128], DELTA_TABLE[129], DELTA_TABLE[255]]).toEqual([-1, -6, -31327]);
  });

  it('should be frozen', () => {
    expect(Object.isFrozen(DELTA_TABLE)).toBe(true);
  });
});

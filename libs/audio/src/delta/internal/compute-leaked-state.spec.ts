import { describe, expect, it } from 'vitest';

import { computeLeakedState } from './compute-leaked-state';

describe('computeLeakedState', () => {
  it('should return 0 when the state is 0', () => {
    expect(computeLeakedState(0)).toBe(0);
  });

  it('should decrease a positive state from 1024 to 1023', () => {
    expect(computeLeakedState(1024)).toBe(1023);
  });

  it('should increase a negative state from -1024 to -1023', () => {
    expect(computeLeakedState(-1024)).toBe(-1023);
  });

  it('should round down', () => {
    expect([computeLeakedState(1), computeLeakedState(-1)]).toEqual([0, -1]);
  });

  it('should decrease the maximum state from 32767 to 32735', () => {
    expect(computeLeakedState(32767)).toBe(32735);
  });
});

import { describe, expect, it } from 'vitest';

import { computeNextState } from './compute-next-state';

describe('computeNextState', () => {
  it('should add the delta value when the state is 0', () => {
    expect(computeNextState(0, 1)).toBe(5);
  });

  it('should reduce the state before it adds the delta value', () => {
    expect(computeNextState(1024, 0)).toBe(1023);
  });

  it('should decrease the state when the delta value is negative', () => {
    expect(computeNextState(1024, 128)).toBe(1022);
  });

  it('should return 0 when the state and the byte are 0', () => {
    expect(computeNextState(0, 0)).toBe(0);
  });
});

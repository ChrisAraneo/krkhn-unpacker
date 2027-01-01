import { describe, expect, it } from 'vitest';

import { toCloserIndex } from './to-closer-index';

describe('toCloserIndex', () => {
  it('should return the lower index when the target is closer to it', () => {
    expect(toCloserIndex(7, 2)).toBe(1);
  });

  it('should return the upper index when the target is closer to it', () => {
    expect(toCloserIndex(8, 2)).toBe(2);
  });

  it('should return the lower index when both distances are equal', () => {
    expect(toCloserIndex(23, 5)).toBe(4);
  });

  it('should return the index of an exact match', () => {
    expect(toCloserIndex(20, 4)).toBe(4);
  });
});

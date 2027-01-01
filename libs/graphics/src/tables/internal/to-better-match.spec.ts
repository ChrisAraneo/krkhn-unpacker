import { describe, expect, it } from 'vitest';

import { toBetterMatch } from './to-better-match';

const BEST = { index: 3, distance: 10 };

describe('toBetterMatch', () => {
  it('should return the new color when it is closer', () => {
    expect(toBetterMatch(BEST, 9, 7)).toEqual({ index: 7, distance: 9 });
  });

  it('should return the best match unchanged when the new color is farther away', () => {
    expect(toBetterMatch(BEST, 11, 7)).toBe(BEST);
  });

  it('should return the new color when both distances are equal', () => {
    expect(toBetterMatch(BEST, 10, 7)).toEqual({ index: 7, distance: 10 });
  });
});

import { describe, expect, it } from 'vitest';

import { matchBytes } from './match-bytes';

describe('matchBytes', () => {
  it('should return true when both arrays are equal', () => {
    expect(matchBytes(new Uint8Array([1, 2]), new Uint8Array([1, 2]))).toBe(true);
  });

  it('should return false when one byte is different', () => {
    expect(matchBytes(new Uint8Array([1, 2]), new Uint8Array([1, 3]))).toBe(false);
  });

  it('should return false when the arrays have different lengths', () => {
    expect(matchBytes(new Uint8Array([1]), new Uint8Array([1, 2]))).toBe(false);
  });

  it('should return true when both inputs are empty arrays', () => {
    expect(matchBytes(new Uint8Array([]), new Uint8Array([]))).toBe(true);
  });
});

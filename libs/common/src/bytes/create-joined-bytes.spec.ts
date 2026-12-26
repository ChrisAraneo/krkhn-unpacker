import { describe, expect, it } from 'vitest';

import { createJoinedBytes } from './create-joined-bytes';

describe('createJoinedBytes', () => {
  it('should return one array with all input arrays joined in order', () => {
    expect([...createJoinedBytes([new Uint8Array([1, 2]), new Uint8Array([3])])]).toEqual([
      1, 2, 3,
    ]);
  });

  it('should return an empty array when the input is an empty array', () => {
    expect([...createJoinedBytes([])]).toEqual([]);
  });

  it('should skip an empty array in the input', () => {
    expect([...createJoinedBytes([new Uint8Array([]), new Uint8Array([5])])]).toEqual([5]);
  });

  it('should return an array equal to the subarray, not the full array', () => {
    expect([...createJoinedBytes([new Uint8Array([1, 2, 3, 4]).subarray(1, 3)])]).toEqual([2, 3]);
  });
});

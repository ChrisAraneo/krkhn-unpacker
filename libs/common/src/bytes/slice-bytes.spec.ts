import { describe, expect, it } from 'vitest';

import { sliceBytes } from './slice-bytes';

const BYTES = new Uint8Array([1, 2, 3, 4, 5]);

describe('sliceBytes', () => {
  it('should return a subarray that starts at the given offset', () => {
    expect([...sliceBytes(BYTES, 1, 3)]).toEqual([2, 3, 4]);
  });

  it('should return an empty array when the count is 0', () => {
    expect([...sliceBytes(BYTES, 1, 0)]).toEqual([]);
  });

  it('should stop at the end of the array when the count is too big', () => {
    expect([...sliceBytes(BYTES, 3, 9)]).toEqual([4, 5]);
  });

  it('should not mutate the input array', () => {
    const original = new Uint8Array([1, 2, 3]);

    sliceBytes(original, 0, 2);

    expect([...original]).toEqual([1, 2, 3]);
  });
});

import { describe, expect, it } from 'vitest';

import { cloneBytes } from './clone-bytes';

describe('cloneBytes', () => {
  it('should return an array equal to the input array', () => {
    expect([...cloneBytes(new Uint8Array([7, 8, 9]))]).toEqual([7, 8, 9]);
  });

  it('should not mutate the original array when the copy is changed', () => {
    const original = new Uint8Array([1, 2, 3]);
    const copy = cloneBytes(original);

    copy.set([9], 0);

    expect([...original]).toEqual([1, 2, 3]);
  });

  it('should return an empty array when the input is an empty array', () => {
    expect([...cloneBytes(new Uint8Array([]))]).toEqual([]);
  });
});

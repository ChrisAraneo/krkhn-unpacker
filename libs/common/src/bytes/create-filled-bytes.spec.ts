import { describe, expect, it } from 'vitest';

import { createFilledBytes } from './create-filled-bytes';

describe('createFilledBytes', () => {
  it('should return an array of the given length filled with the value', () => {
    expect([...createFilledBytes(3, 0xff)]).toEqual([0xff, 0xff, 0xff]);
  });

  it('should return an empty array when the count is 0', () => {
    expect([...createFilledBytes(0, 1)]).toEqual([]);
  });
});

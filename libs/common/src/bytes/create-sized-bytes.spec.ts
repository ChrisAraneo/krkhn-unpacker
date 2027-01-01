import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createSizedBytes } from './create-sized-bytes';

describe('createSizedBytes', () => {
  it('should return equal bytes when the length is already correct', () => {
    expect(createSizedBytes(new Uint8Array([1, 2, 3]), 3)).toEqual(new Uint8Array([1, 2, 3]));
  });

  it('should add zeros at the end when the input is too short', () => {
    expect(createSizedBytes(new Uint8Array([1, 2]), 4)).toEqual(new Uint8Array([1, 2, 0, 0]));
  });

  it('should cut the end when the input is too long', () => {
    expect(createSizedBytes(new Uint8Array([1, 2, 3, 4]), 2)).toEqual(new Uint8Array([1, 2]));
  });

  it('should return an empty byte array when the count is 0', () => {
    expect(size(createSizedBytes(new Uint8Array([1, 2]), 0))).toBe(0);
  });

  it('should return only zeros when the input is empty', () => {
    expect(createSizedBytes(new Uint8Array([]), 3)).toEqual(new Uint8Array([0, 0, 0]));
  });

  it('should not change the input', () => {
    const data = new Uint8Array([1, 2]);

    expect([createSizedBytes(data, 4), data]).toEqual([
      new Uint8Array([1, 2, 0, 0]),
      new Uint8Array([1, 2]),
    ]);
  });
});

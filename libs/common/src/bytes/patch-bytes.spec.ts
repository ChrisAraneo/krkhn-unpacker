import { describe, expect, it } from 'vitest';

import { patchBytes } from './patch-bytes';

const createBytes = (): Uint8Array => new Uint8Array([1, 2, 3, 4]);

describe('patchBytes', () => {
  it('should write the patch at the offset', () => {
    expect([...patchBytes(createBytes(), 1, new Uint8Array([9, 9]))]).toEqual([1, 9, 9, 4]);
  });

  it('should return equal bytes when the patch is empty', () => {
    expect([...patchBytes(createBytes(), 2, new Uint8Array([]))]).toEqual([1, 2, 3, 4]);
  });

  it('should not change the input', () => {
    const original = createBytes();

    patchBytes(original, 0, new Uint8Array([7]));

    expect([...original]).toEqual([1, 2, 3, 4]);
  });
});

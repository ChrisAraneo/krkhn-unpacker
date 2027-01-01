import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { createMaskRow } from './create-mask-row';

describe('createMaskRow', () => {
  it('should convert 1 to 255 and keep 0 as 0', () => {
    expect(
      matchBytes(createMaskRow(new Uint8Array([1, 0, 1, 1])), new Uint8Array([255, 0, 255, 255])),
    ).toBe(true);
  });

  it('should return only zeros when the mask has only zeros', () => {
    expect(matchBytes(createMaskRow(new Uint8Array([0, 0])), new Uint8Array([0, 0]))).toBe(true);
  });

  it('should convert any nonzero value to 255', () => {
    expect(matchBytes(createMaskRow(new Uint8Array([7])), new Uint8Array([255]))).toBe(true);
  });
});

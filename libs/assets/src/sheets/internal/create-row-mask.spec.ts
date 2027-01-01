import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { createMaskRow } from './create-mask-row';
import { createRowMask } from './create-row-mask';

describe('createRowMask', () => {
  it('should convert nonzero pixels to 255 and keep 0 as 0', () => {
    expect(
      matchBytes(createRowMask(new Uint8Array([1, 0, 200, 0])), new Uint8Array([255, 0, 255, 0])),
    ).toBe(true);
  });

  it('should return only zeros when the row has only zeros', () => {
    expect(matchBytes(createRowMask(new Uint8Array([0, 0])), new Uint8Array([0, 0]))).toBe(true);
  });

  it('should not change a row created by createMaskRow', () => {
    expect(
      matchBytes(
        createRowMask(createMaskRow(new Uint8Array([1, 0, 1]))),
        new Uint8Array([255, 0, 255]),
      ),
    ).toBe(true);
  });
});

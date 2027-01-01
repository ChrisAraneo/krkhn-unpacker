import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { createUnpackedPixels } from './create-unpacked-pixels';

describe('createUnpackedPixels', () => {
  it('should return the same pixels when the bit depth is 8', () => {
    expect(
      matchBytes(
        createUnpackedPixels(new Uint8Array([1, 2, 3, 4]), 2, 2, 8),
        new Uint8Array([1, 2, 3, 4]),
      ),
    ).toBe(true);
  });

  it('should read two pixels from each byte when the bit depth is 4', () => {
    expect(
      matchBytes(
        createUnpackedPixels(new Uint8Array([0x12, 0x34]), 2, 2, 4),
        new Uint8Array([1, 2, 3, 4]),
      ),
    ).toBe(true);
  });

  it('should read four pixels from each byte when the bit depth is 2', () => {
    expect(
      matchBytes(
        createUnpackedPixels(new Uint8Array([0b00011011]), 4, 1, 2),
        new Uint8Array([0, 1, 2, 3]),
      ),
    ).toBe(true);
  });

  it('should read eight pixels from each byte when the bit depth is 1', () => {
    expect(
      matchBytes(
        createUnpackedPixels(new Uint8Array([0b10010110]), 8, 1, 1),
        new Uint8Array([1, 0, 0, 1, 0, 1, 1, 0]),
      ),
    ).toBe(true);
  });

  it('should start each row on a new byte', () => {
    expect(
      matchBytes(
        createUnpackedPixels(new Uint8Array([0x10, 0x20, 0x30, 0x40]), 3, 2, 4),
        new Uint8Array([1, 0, 2, 3, 0, 4]),
      ),
    ).toBe(true);
  });
});

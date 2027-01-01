import { describe, expect, it } from 'vitest';

import { createFilledBytes } from '@krkhn/common';
import { hasPaletteSize } from './has-palette-size';
import { createReferencePaletteBytes } from './reference-palette.testutil';

describe('hasPaletteSize', () => {
  it('should return true for a palette file', () => {
    expect(hasPaletteSize(createReferencePaletteBytes())).toBe(true);
  });

  it('should return true when the file is larger than a palette', () => {
    expect(hasPaletteSize(createFilledBytes(1024, 0))).toBe(true);
  });

  it('should return false when the file is one byte too short', () => {
    expect(hasPaletteSize(createFilledBytes(775, 0))).toBe(false);
  });

  it('should return false when the byte array is empty', () => {
    expect(hasPaletteSize(new Uint8Array([]))).toBe(false);
  });
});

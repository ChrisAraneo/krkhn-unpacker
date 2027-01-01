import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { createPaletteBytes } from './create-palette-bytes';
import { createReferenceColors } from './internal/reference-palette.testutil';

describe('createPaletteBytes', () => {
  it('should return three bytes for each color', () => {
    expect(size(createPaletteBytes(createReferenceColors()))).toBe(768);
  });

  it('should write the bytes in the order red, green, blue', () => {
    expect(
      matchBytes(
        createPaletteBytes([{ red: 0x0f, green: 0x0a, blue: 0x05 }]),
        new Uint8Array([0x0f, 0x0a, 0x05]),
      ),
    ).toBe(true);
  });

  it('should return an empty byte array when there are no colors', () => {
    expect(size(createPaletteBytes([]))).toBe(0);
  });
});

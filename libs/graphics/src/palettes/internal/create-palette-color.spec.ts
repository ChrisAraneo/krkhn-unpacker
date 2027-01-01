import { describe, expect, it } from 'vitest';

import { createPaletteColor } from './create-palette-color';

const BYTES = new Uint8Array([0x0f, 0x0a, 0x05, 0x19, 0x0f, 0x05]);

describe('createPaletteColor', () => {
  it('should read the red, green and blue bytes in order', () => {
    expect(createPaletteColor(BYTES, 0)).toEqual({ red: 0x0f, green: 0x0a, blue: 0x05 });
  });

  it('should read a color at a later offset', () => {
    expect(createPaletteColor(BYTES, 3)).toEqual({ red: 0x19, green: 0x0f, blue: 0x05 });
  });

  it('should return black when the offset is past the end', () => {
    expect(createPaletteColor(BYTES, 6)).toEqual({ red: 0, green: 0, blue: 0 });
  });
});

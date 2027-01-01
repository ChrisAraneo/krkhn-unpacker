import { getByte } from '@krkhn/common';
import { PALETTE_BLUE_OFFSET, PALETTE_GREEN_OFFSET, PALETTE_RED_OFFSET } from '../consts';
import type { PaletteColor } from '../types/palette-color';

export const createPaletteColor = (data: Uint8Array, offset: number): PaletteColor => ({
  red: getByte(data, offset + PALETTE_RED_OFFSET),
  green: getByte(data, offset + PALETTE_GREEN_OFFSET),
  blue: getByte(data, offset + PALETTE_BLUE_OFFSET),
});

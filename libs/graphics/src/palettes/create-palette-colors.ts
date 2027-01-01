import { map, range } from 'lodash-es';
import { PALETTE_COLOR_COUNT, PALETTE_COLOR_SIZE } from './consts';
import { createPaletteColor } from './internal/create-palette-color';
import type { PaletteColor } from './types/palette-color';

export const createPaletteColors = (data: Uint8Array, offset: number): PaletteColor[] =>
  map(range(PALETTE_COLOR_COUNT), (index) =>
    createPaletteColor(data, offset + index * PALETTE_COLOR_SIZE),
  );

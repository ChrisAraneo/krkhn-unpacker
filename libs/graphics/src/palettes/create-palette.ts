import { map } from 'lodash-es';
import { createJoinedBytes, toBytesFromDoubleWord } from '@krkhn/common';
import { PALETTE_MAGIC_FIELD, PALETTE_SIZE_FIELD } from './consts';
import type { Palette } from './types/palette';
import type { PaletteColor } from './types/palette-color';

export const createPalette = (colors: readonly PaletteColor[]): Palette => ({
  header: createJoinedBytes([
    toBytesFromDoubleWord(PALETTE_SIZE_FIELD),
    toBytesFromDoubleWord(PALETTE_MAGIC_FIELD),
  ]),
  colors: map(colors, (color) => ({ ...color })),
});

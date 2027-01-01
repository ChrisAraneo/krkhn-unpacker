import { reduce } from 'lodash-es';
import { WORD_MASK } from '@krkhn/common';
import { createPaletteBytes } from '../create-palette-bytes';
import type { PaletteColor } from '../types/palette-color';

export const computePaletteSum = (colors: readonly PaletteColor[]): number =>
  reduce(createPaletteBytes(colors), (total: number, byte) => total + byte, 0) & WORD_MASK;

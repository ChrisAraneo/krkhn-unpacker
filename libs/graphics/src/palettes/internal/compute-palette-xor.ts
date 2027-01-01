import { reduce } from 'lodash-es';
import { createPaletteBytes } from '../create-palette-bytes';
import type { PaletteColor } from '../types/palette-color';

export const computePaletteXor = (colors: readonly PaletteColor[]): number =>
  reduce(createPaletteBytes(colors), (total: number, byte) => total ^ byte, 0);

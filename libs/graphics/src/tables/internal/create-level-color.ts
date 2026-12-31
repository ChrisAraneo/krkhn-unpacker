import { GREEN_SHIFT, LEVEL_MASK, LEVEL_STEP, RED_SHIFT } from '../consts';
import type { PaletteColor } from '../../palettes/types/palette-color';

export const createLevelColor = (index: number): PaletteColor => ({
  red: ((index >> RED_SHIFT) & LEVEL_MASK) * LEVEL_STEP,
  green: ((index >> GREEN_SHIFT) & LEVEL_MASK) * LEVEL_STEP,
  blue: (index & LEVEL_MASK) * LEVEL_STEP,
});

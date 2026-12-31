import {
  LOOKUP_BLUE_SHIFT,
  LOOKUP_GREEN_MASK,
  LOOKUP_GREEN_SHIFT,
  LOOKUP_RED_MASK,
  LOOKUP_RED_SHIFT,
} from '../consts';
import type { PaletteColor } from '../../palettes/types/palette-color';

export const computeTableOffset = (color: PaletteColor): number =>
  ((color.red & LOOKUP_RED_MASK) << LOOKUP_RED_SHIFT) +
  ((color.green & LOOKUP_GREEN_MASK) << LOOKUP_GREEN_SHIFT) +
  (color.blue >> LOOKUP_BLUE_SHIFT);

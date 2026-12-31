import { computeDistanceSum } from './compute-distance-sum';
import type { PaletteColor } from '../../palettes/types/palette-color';

const toAbsolute = (value: number): number => (value ^ (value >> 31)) - (value >> 31);

export const computeColorDistance = (left: PaletteColor, right: PaletteColor): number =>
  computeDistanceSum(
    toAbsolute(left.red - right.red),
    toAbsolute(left.green - right.green),
    toAbsolute(left.blue - right.blue),
  );

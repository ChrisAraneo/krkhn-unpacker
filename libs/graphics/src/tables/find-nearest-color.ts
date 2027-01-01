import { reduce } from 'lodash-es';
import { COLOR_DISTANCE_LIMIT } from './consts';
import { computeColorDistance } from './internal/compute-color-distance';
import { toBetterMatch } from './internal/to-better-match';
import type { ColorMatch } from './internal/types/color-match';
import type { PaletteColor } from '../palettes/types/palette-color';

export const findNearestColor = (colors: readonly PaletteColor[], color: PaletteColor): number =>
  reduce(
    colors,
    (best: ColorMatch, candidate, index) =>
      toBetterMatch(best, computeColorDistance(candidate, color), index),
    { index: 0, distance: COLOR_DISTANCE_LIMIT },
  ).index;

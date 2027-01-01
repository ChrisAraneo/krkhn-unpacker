import { map, range } from 'lodash-es';
import { COLOR_TABLE_SIZE } from '../consts';
import { createLevelColor } from './create-level-color';
import { findNearestColor } from '../find-nearest-color';
import type { PaletteColor } from '../../palettes/types/palette-color';

export const createTableEntries = (colors: readonly PaletteColor[]): Uint8Array =>
  new Uint8Array(
    map(range(COLOR_TABLE_SIZE), (index) => findNearestColor(colors, createLevelColor(index))),
  );

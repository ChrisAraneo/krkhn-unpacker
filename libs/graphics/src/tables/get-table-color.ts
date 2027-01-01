import { getByte } from '@krkhn/common';
import { computeTableOffset } from './internal/compute-table-offset';
import type { ColorTable } from './types/color-table';
import type { PaletteColor } from '../palettes/types/palette-color';

export const getTableColor = (table: ColorTable, color: PaletteColor): number =>
  getByte(table.entries, computeTableOffset(color));

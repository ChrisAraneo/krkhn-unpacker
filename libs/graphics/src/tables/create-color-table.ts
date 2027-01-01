import { createTableEntries } from './internal/create-table-entries';
import type { ColorTable } from './types/color-table';
import type { Palette } from '../palettes/types/palette';

export const createColorTable = (palette: Palette): ColorTable => ({
  entries: createTableEntries(palette.colors),
});

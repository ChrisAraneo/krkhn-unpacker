import { map, range } from 'lodash-es';
import { COLOR_TABLE_SIZE } from '../consts';
import type { ColorTable } from '../types/color-table';
import type { Palette } from '../../palettes/types/palette';

export const REFERENCE_COLORS = [
  { red: 0, green: 0, blue: 0 },
  { red: 255, green: 255, blue: 255 },
  { red: 255, green: 0, blue: 0 },
];

export const createReferencePalette = (): Palette => ({
  header: new Uint8Array(8),
  colors: REFERENCE_COLORS,
});

export const createReferenceTableBytes = (): Uint8Array =>
  new Uint8Array(map(range(COLOR_TABLE_SIZE), (index) => index % 256));

export const EMPTY_TABLE: ColorTable = { entries: new Uint8Array([]) };

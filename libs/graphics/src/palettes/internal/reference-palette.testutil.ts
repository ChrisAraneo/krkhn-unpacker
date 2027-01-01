import { map, range, size } from 'lodash-es';
import { createJoinedBytes, toBytesFromDoubleWord } from '@krkhn/common';
import {
  PALETTE_COLOR_COUNT,
  PALETTE_DATA_SIZE,
  PALETTE_HEADER_SIZE,
  PALETTE_MAGIC_FIELD,
  PALETTE_SIZE_FIELD,
} from '../consts';
import type { Palette } from '../types/palette';
import type { PaletteColor } from '../types/palette-color';

export const REFERENCE_PALETTE_HASH = '007e80';

export const createReferenceColors = (): PaletteColor[] =>
  map(range(PALETTE_COLOR_COUNT), (index) => ({
    red: (index * 3) % PALETTE_COLOR_COUNT,
    green: (index * 3 + 1) % PALETTE_COLOR_COUNT,
    blue: (index * 3 + 2) % PALETTE_COLOR_COUNT,
  }));

export const createReferencePaletteBytes = (): Uint8Array =>
  createJoinedBytes([
    toBytesFromDoubleWord(PALETTE_SIZE_FIELD),
    toBytesFromDoubleWord(PALETTE_MAGIC_FIELD),
    new Uint8Array(map(range(PALETTE_DATA_SIZE), (index) => index % PALETTE_COLOR_COUNT)),
  ]);

export const createWhitePaletteBytes = (): Uint8Array =>
  new Uint8Array(map(range(size(createReferencePaletteBytes())), () => 0xff));

export const EMPTY_PALETTE: Palette = { header: new Uint8Array(PALETTE_HEADER_SIZE), colors: [] };

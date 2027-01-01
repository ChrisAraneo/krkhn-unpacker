import { map, range } from 'lodash-es';
import { patchAllBytes, toBytesFromWord } from '@krkhn/common';
import {
  PICTURE_COLOR_COUNT,
  PICTURE_DEFAULT_DPI,
  PICTURE_DEPTH,
  PICTURE_DEPTH_OFFSET,
  PICTURE_DPI_OFFSET,
  PICTURE_ENCODING_OFFSET,
  PICTURE_ENCODING_RLE,
  PICTURE_HEADER_SIZE,
  PICTURE_MAGIC,
  PICTURE_MAGIC_OFFSET,
  PICTURE_MAX_X_OFFSET,
  PICTURE_MAX_Y_OFFSET,
  PICTURE_MIN_X_OFFSET,
  PICTURE_MIN_Y_OFFSET,
  PICTURE_PALETTE_INFO,
  PICTURE_PALETTE_INFO_OFFSET,
  PICTURE_PLANES,
  PICTURE_PLANES_OFFSET,
  PICTURE_STRIDE_OFFSET,
  PICTURE_VERSION,
  PICTURE_VERSION_OFFSET,
} from './consts';
import type { PaletteColor } from '../palettes/types/palette-color';
import type { Picture } from './types/picture';

const EVEN = 2;

const BLACK = { red: 0, green: 0, blue: 0 };

const toStride = (width: number): number => width + (width % EVEN);

const toHeader = (width: number, height: number): Uint8Array =>
  patchAllBytes(new Uint8Array(PICTURE_HEADER_SIZE), [
    { at: PICTURE_MAGIC_OFFSET, bytes: new Uint8Array([PICTURE_MAGIC]) },
    { at: PICTURE_VERSION_OFFSET, bytes: new Uint8Array([PICTURE_VERSION]) },
    { at: PICTURE_ENCODING_OFFSET, bytes: new Uint8Array([PICTURE_ENCODING_RLE]) },
    { at: PICTURE_DEPTH_OFFSET, bytes: new Uint8Array([PICTURE_DEPTH]) },
    { at: PICTURE_MIN_X_OFFSET, bytes: toBytesFromWord(0) },
    { at: PICTURE_MIN_Y_OFFSET, bytes: toBytesFromWord(0) },
    { at: PICTURE_MAX_X_OFFSET, bytes: toBytesFromWord(width - 1) },
    { at: PICTURE_MAX_Y_OFFSET, bytes: toBytesFromWord(height - 1) },
    { at: PICTURE_DPI_OFFSET, bytes: toBytesFromWord(PICTURE_DEFAULT_DPI) },
    { at: PICTURE_DPI_OFFSET + 2, bytes: toBytesFromWord(PICTURE_DEFAULT_DPI) },
    { at: PICTURE_PLANES_OFFSET, bytes: new Uint8Array([PICTURE_PLANES]) },
    { at: PICTURE_STRIDE_OFFSET, bytes: toBytesFromWord(toStride(width)) },
    { at: PICTURE_PALETTE_INFO_OFFSET, bytes: toBytesFromWord(PICTURE_PALETTE_INFO) },
  ]);

export const createPicture = (
  pixels: Uint8Array,
  width: number,
  height: number,
  colors: readonly PaletteColor[],
): Picture => ({
  header: toHeader(width, height),
  width,
  height,
  pixels,
  colors: map(range(PICTURE_COLOR_COUNT), (index) => ({ ...(colors[index] ?? BLACK) })),
});

import { createJoinedBytes } from '@krkhn/common';
import { createPaletteBytes } from './create-palette-bytes';
import type { Palette } from './types/palette';

export const serializePalette = (palette: Palette): Uint8Array =>
  createJoinedBytes([palette.header, createPaletteBytes(palette.colors)]);

import { map } from 'lodash-es';
import { createJoinedBytes } from '@krkhn/common';
import type { PaletteColor } from './types/palette-color';

export const createPaletteBytes = (colors: readonly PaletteColor[]): Uint8Array =>
  createJoinedBytes(map(colors, (color) => new Uint8Array([color.red, color.green, color.blue])));

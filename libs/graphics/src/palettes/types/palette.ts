import type { PaletteColor } from './palette-color';

export interface Palette {
  header: Uint8Array;
  colors: PaletteColor[];
}

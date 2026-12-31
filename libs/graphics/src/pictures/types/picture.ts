import type { PaletteColor } from '../../palettes/types/palette-color';

export interface Picture {
  header: Uint8Array;
  width: number;
  height: number;
  pixels: Uint8Array;
  colors: PaletteColor[];
}

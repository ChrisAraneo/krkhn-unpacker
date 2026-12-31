import type { SheetFrame } from '../../../sheets/types/sheet-frame';

export interface SpriteDocument {
  kind: string;
  count: number;
  width: number;
  height: number;
  palette: string | undefined;
  frames: readonly SheetFrame[];
}

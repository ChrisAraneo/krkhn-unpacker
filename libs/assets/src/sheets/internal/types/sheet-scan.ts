import type { SheetFrame } from '../../types/sheet-frame';

export interface SheetScan {
  x: number;
  y: number;
  rowHeight: number;
  frames: readonly SheetFrame[];
}

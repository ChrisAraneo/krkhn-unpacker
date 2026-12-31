import type { SheetFrame } from './sheet-frame';

export interface SheetLayout {
  width: number;
  height: number;
  frames: readonly SheetFrame[];
}

import { CELLS_OFFSET, CELL_SIZE, CELL_STRIDE } from '../consts';

export const computeCellOffset = (x: number, y: number): number =>
  CELLS_OFFSET + x * CELL_STRIDE + y * CELL_SIZE;

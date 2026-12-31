import { LEAK_SHIFT } from '../consts';

export const computeLeakedState = (state: number): number =>
  ((state << LEAK_SHIFT) - state) >> LEAK_SHIFT;

import { computeLeakedState } from './compute-leaked-state';
import { getDeltaValue } from '../get-delta-value';

export const computeNextState = (state: number, byte: number): number =>
  computeLeakedState(state) + getDeltaValue(byte);

import { SIX_BIT_SHIFT, SIX_BIT_SPREAD } from './consts';

export const toScreenValue = (value: number): number =>
  (value << SIX_BIT_SHIFT) | (value >> SIX_BIT_SPREAD);

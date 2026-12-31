import { SIX_BIT_SHIFT } from './consts';

export const toRegisterValue = (value: number): number => value >> SIX_BIT_SHIFT;

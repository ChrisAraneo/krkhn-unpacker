import { DELTA_TABLE } from './delta-table';

export const getDeltaValue = (byte: number): number => DELTA_TABLE[byte] ?? 0;

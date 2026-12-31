import { match } from 'ts-pattern';
import { MAZOVIA_HIGH, MAZOVIA_HIGH_BASE } from '../consts';

export const toMazoviaCharacter = (byte: number): string =>
  match(byte < MAZOVIA_HIGH_BASE)
    .with(true, () => String.fromCharCode(byte))
    .otherwise(() => MAZOVIA_HIGH[byte - MAZOVIA_HIGH_BASE] ?? '');

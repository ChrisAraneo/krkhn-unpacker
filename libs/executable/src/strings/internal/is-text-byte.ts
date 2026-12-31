import { match } from 'ts-pattern';
import {
  MAZOVIA_HIGH_BASE,
  MAZOVIA_LOW_FIRST,
  MAZOVIA_LOW_LAST,
  MAZOVIA_NEW_LINE,
} from '../../mazovia/consts';
import { DELETE_BYTE } from '../consts';

export const isTextByte = (byte: number): boolean =>
  match(byte)
    .with(MAZOVIA_NEW_LINE, () => true)
    .with(DELETE_BYTE, () => false)
    .otherwise(
      () => (byte >= MAZOVIA_LOW_FIRST && byte <= MAZOVIA_LOW_LAST) || byte >= MAZOVIA_HIGH_BASE,
    );

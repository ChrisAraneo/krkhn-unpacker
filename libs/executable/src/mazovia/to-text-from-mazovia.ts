import { join, map } from 'lodash-es';
import { toMazoviaCharacter } from './internal/to-mazovia-character';

export const toTextFromMazovia = (data: Uint8Array): string =>
  join(
    map(data, (byte) => toMazoviaCharacter(byte)),
    '',
  );

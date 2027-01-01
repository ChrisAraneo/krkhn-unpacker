import { filter, map, split } from 'lodash-es';
import { pipe } from 'remeda';
import { MAZOVIA_CODES } from './internal/mazovia-codes';
import { toPlainLines } from './internal/to-plain-lines';

export const toMazoviaFromText = (text: string): Uint8Array =>
  pipe(toPlainLines(text), (plain) =>
    pipe(
      filter(split(plain, ''), (character) => MAZOVIA_CODES.has(character)),
      (characters) =>
        new Uint8Array(map(characters, (character) => MAZOVIA_CODES.get(character) ?? 0)),
    ),
  );

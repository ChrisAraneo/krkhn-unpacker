import { filter, split, uniq } from 'lodash-es';
import { MAZOVIA_CODES } from './internal/mazovia-codes';
import { toPlainLines } from './internal/to-plain-lines';

export const findUnwritableCharacters = (text: string): string[] =>
  uniq(filter(split(toPlainLines(text), ''), (character) => !MAZOVIA_CODES.has(character)));

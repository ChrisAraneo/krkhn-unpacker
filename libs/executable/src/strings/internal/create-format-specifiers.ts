import { drop, findIndex, includes, join, map, split, take, toLower } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { MAZOVIA_PER_CENT } from '../../mazovia/consts';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

const NOT_FOUND = -1;

const toSpecifier = (piece: string): string =>
  pipe(split(piece, ''), (characters) =>
    pipe(
      findIndex(characters, (character) => includes(LETTERS, toLower(character))),
      (index) =>
        match(index)
          .with(NOT_FOUND, () => piece)
          .otherwise(() => join(take(characters, index + 1), '')),
    ),
  );

export const createFormatSpecifiers = (text: string): readonly string[] =>
  map(drop(split(text, MAZOVIA_PER_CENT)), (piece) => toSpecifier(piece));

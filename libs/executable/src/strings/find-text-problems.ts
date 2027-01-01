import { isEmpty, isEqual, join } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { findUnwritableCharacters } from '../mazovia/find-unwritable-characters';
import { createFormatSpecifiers } from './internal/create-format-specifiers';
import type { TextProblem } from './types/text-problem';

const SEPARATOR = ' ';

const toUnwritableProblems = (edited: string): readonly TextProblem[] =>
  pipe(findUnwritableCharacters(edited), (characters) =>
    match(isEmpty(characters))
      .with(true, (): readonly TextProblem[] => [])
      .otherwise((): readonly TextProblem[] => [
        { kind: 'unwritable', detail: join(characters, SEPARATOR) },
      ]),
  );

const toFormatProblems = (original: string, edited: string): readonly TextProblem[] =>
  match(isEqual(createFormatSpecifiers(original), createFormatSpecifiers(edited)))
    .with(true, (): readonly TextProblem[] => [])
    .otherwise((): readonly TextProblem[] => [
      {
        kind: 'format',
        detail: join(createFormatSpecifiers(original), SEPARATOR),
      },
    ]);

export const findTextProblems = (original: string, edited: string): readonly TextProblem[] => [
  ...toUnwritableProblems(edited),
  ...toFormatProblems(original, edited),
];

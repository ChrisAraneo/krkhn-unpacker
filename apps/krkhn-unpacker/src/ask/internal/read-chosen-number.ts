import { findIndex, includes, isEmpty, toLower, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { formatMessage } from '@krkhn/messages';
import { TRIES } from '../consts';
import type { LogLinesEffect } from '../../run/types/log-lines-effect';
import type { MessageCatalogue } from '@krkhn/messages';
import type { ReadReplyEffect } from '../../run/types/read-reply-effect';

const toLines = (
  question: readonly string[],
  fallback: number,
  catalogue: MessageCatalogue,
): readonly string[] => [
  '',
  ...question,
  formatMessage(catalogue.question.keep, { value: `[${fallback}]` }),
];

const toChosen = (typed: string, options: readonly (readonly string[])[]): number | undefined =>
  pipe(
    findIndex(options, (words) => includes(words, toLower(typed))),
    (found) =>
      match(found < 0)
        .with(true, (): number | undefined => undefined)
        .otherwise(() => found + 1),
  );

const ask = (
  question: readonly string[],
  options: readonly (readonly string[])[],
  fallback: number,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
  left: number,
): number =>
  pipe(log(toLines(question, fallback, catalogue)), () =>
    pipe(trim(read()), (typed) =>
      match(isEmpty(typed))
        .with(true, () => fallback)
        .otherwise(() =>
          match(toChosen(typed, options))
            .with(undefined, () =>
              match(left <= 1)
                .with(true, () => fallback)
                .otherwise(() =>
                  pipe(log([catalogue.question.answerUnknown]), () =>
                    ask(question, options, fallback, catalogue, log, read, left - 1),
                  ),
                ),
            )
            .otherwise((found) => found),
        ),
    ),
  );

export const readChosenNumber = (
  question: readonly string[],
  options: readonly (readonly string[])[],
  fallback: number,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
): number => ask(question, options, fallback, catalogue, log, read, TRIES);

import { isEmpty, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { formatMessage, readYesNo } from '@krkhn/messages';
import { TRIES } from './consts';
import type { LogLinesEffect } from '../run/types/log-lines-effect';
import type { MessageCatalogue } from '@krkhn/messages';
import type { ReadReplyEffect } from '../run/types/read-reply-effect';

const toWord = (value: boolean, catalogue: MessageCatalogue): string =>
  match(value)
    .with(true, () => catalogue.question.yes)
    .otherwise(() => catalogue.question.no);

const toLines = (
  question: readonly string[],
  fallback: boolean,
  catalogue: MessageCatalogue,
): readonly string[] => [
  '',
  ...question,
  `  (${catalogue.question.yesNo})`,
  formatMessage(catalogue.question.keep, { value: `[${toWord(fallback, catalogue)}]` }),
];

const ask = (
  question: readonly string[],
  fallback: boolean,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
  left: number,
): boolean =>
  pipe(log(toLines(question, fallback, catalogue)), () =>
    pipe(trim(read()), (typed) =>
      match(isEmpty(typed))
        .with(true, () => fallback)
        .otherwise(() =>
          match(readYesNo(typed))
            .with(undefined, () =>
              match(left <= 1)
                .with(true, () => fallback)
                .otherwise(() =>
                  pipe(log([catalogue.question.answerUnknown]), () =>
                    ask(question, fallback, catalogue, log, read, left - 1),
                  ),
                ),
            )
            .otherwise((found) => found),
        ),
    ),
  );

export const readYesNoAnswer = (
  question: readonly string[],
  fallback: boolean,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
): boolean => ask(question, fallback, catalogue, log, read, TRIES);

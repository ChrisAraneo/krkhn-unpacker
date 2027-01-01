import { isEmpty, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { formatMessage } from '@krkhn/messages';
import { TRIES } from './consts';
import type { LogLinesEffect } from '../run/types/log-lines-effect';
import type { MessageCatalogue } from '@krkhn/messages';
import type { ReadReplyEffect } from '../run/types/read-reply-effect';

const toLines = (
  question: readonly string[],
  fallback: string,
  catalogue: MessageCatalogue,
): readonly string[] =>
  match(isEmpty(fallback))
    .with(true, () => ['', ...question])
    .otherwise(() => [
      '',
      ...question,
      formatMessage(catalogue.question.keep, { value: `[${fallback}]` }),
    ]);

const ask = (
  question: readonly string[],
  fallback: string,
  complaint: string,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
  left: number,
): string =>
  pipe(log(toLines(question, fallback, catalogue)), () =>
    pipe(trim(read()), (answer) =>
      match(isEmpty(answer))
        .with(false, () => answer)
        .otherwise(() =>
          match(!isEmpty(fallback) || left <= 1)
            .with(true, () => fallback)
            .otherwise(() =>
              pipe(log([complaint]), () =>
                ask(question, fallback, complaint, catalogue, log, read, left - 1),
              ),
            ),
        ),
    ),
  );

export const readLineAnswer = (
  question: readonly string[],
  fallback: string,
  complaint: string,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
): string => ask(question, fallback, complaint, catalogue, log, read, TRIES);

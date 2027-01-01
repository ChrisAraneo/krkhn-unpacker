import { isEmpty, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import {
  ENGLISH_CATALOGUE,
  LANGUAGE_ENGLISH,
  POLISH_CATALOGUE,
  createLanguagePrompt,
  formatMessage,
  readCatalogue,
  readLanguage,
} from '@krkhn/messages';
import type { Language } from '@krkhn/messages';
import type { LogLinesEffect } from '../types/log-lines-effect';
import type { ReadReplyEffect } from '../types/read-reply-effect';

const TRIES = 3;

const COMPLAINT: readonly string[] = [
  ENGLISH_CATALOGUE.problem.languageUnknown,
  POLISH_CATALOGUE.problem.languageUnknown,
];

const toKeepLines = (fallback: Language | undefined): readonly string[] =>
  match(fallback)
    .with(undefined, (): readonly string[] => [])
    .otherwise((found) =>
      pipe(readCatalogue(found), (catalogue) => [
        formatMessage(catalogue.question.keep, {
          value: `[${catalogue.question.languageName}]`,
        }),
      ]),
    );

const ask = (
  fallback: Language | undefined,
  log: LogLinesEffect,
  read: ReadReplyEffect,
  left: number,
): Language =>
  pipe(log([...createLanguagePrompt(), ...toKeepLines(fallback)]), () =>
    pipe(trim(read()), (typed) =>
      match(isEmpty(typed) && fallback !== undefined)
        .with(true, () => fallback ?? LANGUAGE_ENGLISH)
        .otherwise(() =>
          match(readLanguage(typed))
            .with(undefined, () =>
              match(left > 1)
                .with(true, () => pipe(log(COMPLAINT), () => ask(fallback, log, read, left - 1)))
                .otherwise(() => fallback ?? LANGUAGE_ENGLISH),
            )
            .otherwise((found) => found),
        ),
    ),
  );

export const readChosenLanguage = (
  fallback: Language | undefined,
  log: LogLinesEffect,
  read: ReadReplyEffect,
): Language => ask(fallback, log, read, TRIES);

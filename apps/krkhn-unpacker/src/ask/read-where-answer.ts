import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { ANSWER_FIRST, ANSWER_SECOND } from '../choices/consts';
import { ANSWER_FOLDER, ANSWER_IN_PLACE } from './consts';
import { readChosenNumber } from './internal/read-chosen-number';
import type { LogLinesEffect } from '../run/types/log-lines-effect';
import type { MessageCatalogue } from '@krkhn/messages';
import type { ReadReplyEffect } from '../run/types/read-reply-effect';

const OPTIONS: readonly (readonly string[])[] = [
  [ANSWER_FIRST, ANSWER_FOLDER],
  [ANSWER_SECOND, ANSWER_IN_PLACE],
];

const toNumber = (fallback: boolean): number =>
  match(fallback)
    .with(true, () => 2)
    .otherwise(() => 1);

export const readWhereAnswer = (
  fallback: boolean,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
): boolean =>
  pipe(
    readChosenNumber(
      [catalogue.question.where, catalogue.question.whereFolder, catalogue.question.whereInPlace],
      OPTIONS,
      toNumber(fallback),
      catalogue,
      log,
      read,
    ),
    (chosen) => chosen === 2,
  );

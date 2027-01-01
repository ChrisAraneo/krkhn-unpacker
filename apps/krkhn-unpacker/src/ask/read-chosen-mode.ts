import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { ANSWER_FIRST, ANSWER_SECOND, MODE_PACK, MODE_UNPACK } from '../choices/consts';
import { readChosenNumber } from './internal/read-chosen-number';
import type { LogLinesEffect } from '../run/types/log-lines-effect';
import type { MessageCatalogue } from '@krkhn/messages';
import type { ReadReplyEffect } from '../run/types/read-reply-effect';

const OPTIONS: readonly (readonly string[])[] = [
  [ANSWER_FIRST, MODE_UNPACK],
  [ANSWER_SECOND, MODE_PACK],
];

const toNumber = (fallback: string): number =>
  match(fallback)
    .with(MODE_PACK, () => 2)
    .otherwise(() => 1);

export const readChosenMode = (
  fallback: string,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
): string =>
  pipe(
    readChosenNumber(
      [catalogue.question.mode, catalogue.question.modeUnpack, catalogue.question.modePack],
      OPTIONS,
      toNumber(fallback),
      catalogue,
      log,
      read,
    ),
    (chosen) =>
      match(chosen)
        .with(1, () => MODE_UNPACK)
        .otherwise(() => MODE_PACK),
  );

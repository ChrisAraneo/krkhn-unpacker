import { replace, trim } from 'lodash-es';
import { pipe } from 'remeda';
import { readLineAnswer } from './read-line-answer';
import { EXECUTABLE_PATTERN } from './consts';
import type { LogLinesEffect } from '../run/types/log-lines-effect';
import type { MessageCatalogue } from '@krkhn/messages';
import type { ReadReplyEffect } from '../run/types/read-reply-effect';

const toName = (given: string): string => trim(replace(trim(given), EXECUTABLE_PATTERN, ''));

export const readNameAnswer = (
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
): string =>
  pipe(
    readLineAnswer(
      [catalogue.question.gameName, catalogue.question.gameNameHint],
      '',
      catalogue.question.gameNameNeeded,
      catalogue,
      log,
      read,
    ),
    (given) => toName(given),
  );

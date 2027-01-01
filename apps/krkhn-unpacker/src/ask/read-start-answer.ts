import { pipe } from 'remeda';
import { createPlanLines } from './internal/create-plan-lines';
import { readYesNoAnswer } from './read-yes-no-answer';
import type { LogLinesEffect } from '../run/types/log-lines-effect';
import type { MessageCatalogue } from '@krkhn/messages';
import type { ReadReplyEffect } from '../run/types/read-reply-effect';
import type { RunChoices } from '../choices/types/run-choices';

export const readStartAnswer = (
  choices: RunChoices,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
): boolean =>
  pipe(log(createPlanLines(choices, catalogue)), () =>
    readYesNoAnswer([catalogue.question.start], true, catalogue, log, read),
  );

import { pipe } from 'remeda';
import { createAcceptancePrompt, readAcceptance } from '@krkhn/messages';
import type { LogLinesEffect } from '../types/log-lines-effect';
import type { ReadReplyEffect } from '../types/read-reply-effect';

export const readAccepted = (log: LogLinesEffect, read: ReadReplyEffect): boolean =>
  pipe(createAcceptancePrompt(), (prompt) => pipe(log(prompt), () => readAcceptance(read())));

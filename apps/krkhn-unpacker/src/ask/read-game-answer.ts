import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { formatMessage } from '@krkhn/messages';
import { findGamePaths } from '../files/find-game-paths';
import { TRIES } from './consts';
import { readLineAnswer } from './read-line-answer';
import type { LogLinesEffect } from '../run/types/log-lines-effect';
import type { MessageCatalogue } from '@krkhn/messages';
import type { ReadReplyEffect } from '../run/types/read-reply-effect';

const isGame = (given: string, name: string): boolean =>
  pipe(
    findGamePaths(given, name),
    (paths) => paths.install !== undefined || paths.image !== undefined,
  );

const ask = (
  fallback: string,
  name: string,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
  left: number,
): string =>
  pipe(
    readLineAnswer(
      [catalogue.question.game, catalogue.question.gameHint],
      fallback,
      catalogue.question.pathNeeded,
      catalogue,
      log,
      read,
    ),
    (given) =>
      match(isGame(given, name) || left <= 1)
        .with(true, () => given)
        .otherwise(() =>
          pipe(log([formatMessage(catalogue.question.gameUnknown, { name, path: given })]), () =>
            ask(fallback, name, catalogue, log, read, left - 1),
          ),
        ),
  );

export const readGameAnswer = (
  fallback: string,
  name: string,
  catalogue: MessageCatalogue,
  log: LogLinesEffect,
  read: ReadReplyEffect,
): string => ask(fallback, name, catalogue, log, read, TRIES);

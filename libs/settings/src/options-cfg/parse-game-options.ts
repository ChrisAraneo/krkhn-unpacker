import { size } from 'lodash-es';
import { match } from 'ts-pattern';
import { OPTIONS_SIZE } from './consts';
import { readGameOptions } from './read-game-options';
import type { GameOptions } from './types/game-options';

export const parseGameOptions = (data: Uint8Array): GameOptions | undefined =>
  match(size(data) === OPTIONS_SIZE)
    .with(true, (): GameOptions | undefined => readGameOptions(data, 0))
    .otherwise(() => undefined);

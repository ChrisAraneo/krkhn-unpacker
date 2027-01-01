import { pipe } from 'remeda';
import { readGameOptions } from './read-game-options';
import { serializeGameOptions } from './serialize-game-options';
import type { GameOptions } from './types/game-options';

export const createGameOptions = (options: GameOptions): GameOptions =>
  pipe(serializeGameOptions(options), (data) => readGameOptions(data, 0));

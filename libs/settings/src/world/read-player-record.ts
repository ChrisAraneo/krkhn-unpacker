import { map, range } from 'lodash-es';
import { pipe } from 'remeda';
import {
  getByte,
  getSignedByte,
  getSignedDoubleWord,
  getSignedWord,
  getWord,
  sliceBytes,
  sliceNulTerminated,
  toTextFromBytes,
} from '@krkhn/common';
import {
  PLAYER_ACTIVE_OFFSET,
  PLAYER_BATTLE_ACTED_OFFSET,
  PLAYER_BATTLE_IDLE_OFFSET,
  PLAYER_BATTLE_SCORE_OFFSET,
  PLAYER_CHRISTIAN_OFFSET,
  PLAYER_HUMAN_OFFSET,
  PLAYER_INTELLIGENCE_OFFSET,
  PLAYER_MAIN_CASTLE_OFFSET,
  PLAYER_MINIMAP_OFFSET,
  PLAYER_NAME_OFFSET,
  PLAYER_NAME_SIZE,
  PLAYER_PRISONERS_OFFSET,
  PLAYER_QUEEN_MOOD_OFFSET,
  PLAYER_QUEEN_NEXT_TURN_OFFSET,
  PLAYER_QUEEN_PORTRAIT_OFFSET,
  PLAYER_SHOW_EVENTS_OFFSET,
  PLAYER_TECH_LEVEL_OFFSET,
  PLAYER_TECH_SEEN_OFFSET,
  PLAYER_VIEW_X_OFFSET,
  PLAYER_VIEW_Y_OFFSET,
  PRISONER_COUNT,
  PRISONER_SIZE,
} from './consts';
import { computePlayerOffset } from './internal/compute-player-offset';
import { readPrisoner } from './internal/read-prisoner';
import type { PlayerRecord } from './types/player-record';

export const readPlayerRecord = (world: Uint8Array, player: number): PlayerRecord =>
  pipe(computePlayerOffset(player), (at) => ({
    active: getSignedDoubleWord(world, at + PLAYER_ACTIVE_OFFSET),
    name: toTextFromBytes(
      sliceNulTerminated(sliceBytes(world, at + PLAYER_NAME_OFFSET, PLAYER_NAME_SIZE)),
    ),
    viewX: getSignedDoubleWord(world, at + PLAYER_VIEW_X_OFFSET),
    viewY: getSignedDoubleWord(world, at + PLAYER_VIEW_Y_OFFSET),
    minimapOn: getSignedDoubleWord(world, at + PLAYER_MINIMAP_OFFSET),
    human: getSignedDoubleWord(world, at + PLAYER_HUMAN_OFFSET),
    intelligence: getSignedDoubleWord(world, at + PLAYER_INTELLIGENCE_OFFSET),
    showEvents: getSignedDoubleWord(world, at + PLAYER_SHOW_EVENTS_OFFSET),
    christian: getSignedDoubleWord(world, at + PLAYER_CHRISTIAN_OFFSET),
    mainCastle: getSignedDoubleWord(world, at + PLAYER_MAIN_CASTLE_OFFSET),
    techLevel: getByte(world, at + PLAYER_TECH_LEVEL_OFFSET),
    techLevelSeen: getByte(world, at + PLAYER_TECH_SEEN_OFFSET),
    battleActed: getSignedDoubleWord(world, at + PLAYER_BATTLE_ACTED_OFFSET),
    battleIdle: getSignedDoubleWord(world, at + PLAYER_BATTLE_IDLE_OFFSET),
    prisoners: map(range(PRISONER_COUNT), (index) =>
      readPrisoner(world, at + PLAYER_PRISONERS_OFFSET + index * PRISONER_SIZE),
    ),
    battleScore: getSignedWord(world, at + PLAYER_BATTLE_SCORE_OFFSET),
    queenMood: getSignedByte(world, at + PLAYER_QUEEN_MOOD_OFFSET),
    queenPortrait: getByte(world, at + PLAYER_QUEEN_PORTRAIT_OFFSET),
    queenNextTurn: getWord(world, at + PLAYER_QUEEN_NEXT_TURN_OFFSET),
  }));

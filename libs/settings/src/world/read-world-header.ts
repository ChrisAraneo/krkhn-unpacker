import { getByte, getSignedDoubleWord, getWord } from '@krkhn/common';
import {
  HEIGHT_OFFSET,
  MISSION_FLAG_OFFSET,
  MISSION_OFFSET,
  SEASON_OFFSET,
  TURN_OFFSET,
  VIEW_X_OFFSET,
  VIEW_Y_OFFSET,
  WIDTH_OFFSET,
} from './consts';
import type { WorldHeader } from './types/world-header';

export const readWorldHeader = (world: Uint8Array): WorldHeader => ({
  width: getSignedDoubleWord(world, WIDTH_OFFSET),
  height: getSignedDoubleWord(world, HEIGHT_OFFSET),
  viewX: getSignedDoubleWord(world, VIEW_X_OFFSET),
  viewY: getSignedDoubleWord(world, VIEW_Y_OFFSET),
  season: getByte(world, SEASON_OFFSET),
  mission: getSignedDoubleWord(world, MISSION_OFFSET),
  missionFlag: getByte(world, MISSION_FLAG_OFFSET),
  turn: getWord(world, TURN_OFFSET),
});

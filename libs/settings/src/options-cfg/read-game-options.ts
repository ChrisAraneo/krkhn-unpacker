import { getByte, getSignedByte, getSignedDoubleWord } from '@krkhn/common';
import {
  ANIMATIONS_OFFSET,
  BRIGHTNESS_OFFSET,
  DEBUG_TEXT_OFFSET,
  FAST_MOVE_OFFSET,
  GRID_OFFSET,
  MOUSE_SPEED_OFFSET,
  MUSIC_OFFSET,
  SCROLL_SPEED_OFFSET,
  SFX_OFFSET,
} from './consts';
import type { GameOptions } from './types/game-options';

export const readGameOptions = (data: Uint8Array, offset: number): GameOptions => ({
  animations: getSignedDoubleWord(data, offset + ANIMATIONS_OFFSET),
  grid: getSignedDoubleWord(data, offset + GRID_OFFSET),
  debugText: getSignedDoubleWord(data, offset + DEBUG_TEXT_OFFSET),
  fastMove: getSignedDoubleWord(data, offset + FAST_MOVE_OFFSET),
  music: getSignedDoubleWord(data, offset + MUSIC_OFFSET),
  sfx: getSignedDoubleWord(data, offset + SFX_OFFSET),
  scrollSpeed: getByte(data, offset + SCROLL_SPEED_OFFSET),
  mouseSpeed: getByte(data, offset + MOUSE_SPEED_OFFSET),
  brightness: getSignedByte(data, offset + BRIGHTNESS_OFFSET),
});

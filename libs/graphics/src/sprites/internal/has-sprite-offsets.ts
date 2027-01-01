import { size } from 'lodash-es';
import { getDoubleWord } from '@krkhn/common';
import { SPRITE_TABLE_SIZE } from '../consts';

export const hasSpriteOffsets = (data: Uint8Array): boolean =>
  size(data) > SPRITE_TABLE_SIZE && getDoubleWord(data, 0) === SPRITE_TABLE_SIZE;

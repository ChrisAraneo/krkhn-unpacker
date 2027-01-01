import { map, range } from 'lodash-es';
import { getDoubleWord } from '@krkhn/common';
import { SPRITE_OFFSET_COUNT, SPRITE_OFFSET_SIZE } from '../consts';

export const createOffsetList = (data: Uint8Array): number[] =>
  map(range(SPRITE_OFFSET_COUNT), (index) => getDoubleWord(data, index * SPRITE_OFFSET_SIZE));

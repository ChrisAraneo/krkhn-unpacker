import { getWord } from '@krkhn/common';
import { PICTURE_MAX_Y_OFFSET } from '../consts';

export const computePictureHeight = (data: Uint8Array): number =>
  getWord(data, PICTURE_MAX_Y_OFFSET) + 1;

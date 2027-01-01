import { getWord } from '@krkhn/common';
import { PICTURE_MAX_X_OFFSET } from '../consts';

export const computePictureWidth = (data: Uint8Array): number =>
  getWord(data, PICTURE_MAX_X_OFFSET) + 1;

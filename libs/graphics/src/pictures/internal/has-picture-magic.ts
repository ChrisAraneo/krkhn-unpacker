import { size } from 'lodash-es';
import { getByte } from '@krkhn/common';
import {
  PICTURE_HEADER_SIZE,
  PICTURE_MAGIC,
  PICTURE_MAGIC_OFFSET,
  PICTURE_PALETTE_SIZE,
} from '../consts';

export const hasPictureMagic = (data: Uint8Array): boolean =>
  getByte(data, PICTURE_MAGIC_OFFSET) === PICTURE_MAGIC &&
  size(data) > PICTURE_HEADER_SIZE + PICTURE_PALETTE_SIZE;

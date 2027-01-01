import { size } from 'lodash-es';
import { sliceBytes, toTextFromBytes } from '@krkhn/common';
import {
  DATA_MAGIC,
  DATA_MAGIC_OFFSET,
  FORMAT_MAGIC,
  FORMAT_MAGIC_OFFSET,
  HEADER_SIZE,
  MAGIC_SIZE,
  RIFF_MAGIC,
  RIFF_MAGIC_OFFSET,
  WAVE_MAGIC,
  WAVE_MAGIC_OFFSET,
} from '../consts';

const toMagic = (data: Uint8Array, offset: number): string =>
  toTextFromBytes(sliceBytes(data, offset, MAGIC_SIZE));

export const hasWavMagic = (data: Uint8Array): boolean =>
  size(data) >= HEADER_SIZE &&
  toMagic(data, RIFF_MAGIC_OFFSET) === RIFF_MAGIC &&
  toMagic(data, WAVE_MAGIC_OFFSET) === WAVE_MAGIC &&
  toMagic(data, FORMAT_MAGIC_OFFSET) === FORMAT_MAGIC &&
  toMagic(data, DATA_MAGIC_OFFSET) === DATA_MAGIC;

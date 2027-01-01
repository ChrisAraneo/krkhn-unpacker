import { min, size } from 'lodash-es';
import { getDoubleWord } from '@krkhn/common';
import { DATA_SIZE_OFFSET, HEADER_SIZE } from '../consts';

export const computeSampleCount = (data: Uint8Array): number =>
  min([getDoubleWord(data, DATA_SIZE_OFFSET), size(data) - HEADER_SIZE]) ?? 0;

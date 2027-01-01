import { map, range, size } from 'lodash-es';
import { sliceBytes } from '@krkhn/common';
import { SECTOR_SIZE } from '../consts';

export const createBlockList = (data: Uint8Array): Uint8Array[] =>
  map(range(0, size(data), SECTOR_SIZE), (at) => sliceBytes(data, at, SECTOR_SIZE));

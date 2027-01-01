import { size } from 'lodash-es';
import { getByte } from '@krkhn/common';
import {
  RECORD_FLAGS_OFFSET,
  RECORD_FLAG_MULTI_EXTENT,
  RECORD_LENGTH_OFFSET,
  RECORD_MINIMUM_SIZE,
  RECORD_NAME_LENGTH_OFFSET,
  RECORD_NAME_OFFSET,
} from '../consts';

export const hasRecordShape = (data: Uint8Array, offset: number): boolean =>
  getByte(data, offset + RECORD_LENGTH_OFFSET) >= RECORD_MINIMUM_SIZE &&
  offset + getByte(data, offset + RECORD_LENGTH_OFFSET) <= size(data) &&
  RECORD_NAME_OFFSET + getByte(data, offset + RECORD_NAME_LENGTH_OFFSET) <=
    getByte(data, offset + RECORD_LENGTH_OFFSET) &&
  (getByte(data, offset + RECORD_FLAGS_OFFSET) & RECORD_FLAG_MULTI_EXTENT) === 0;

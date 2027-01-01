import { getByte, getDoubleWord, sliceBytes } from '@krkhn/common';
import {
  RECORD_ATTRIBUTE_LENGTH_OFFSET,
  RECORD_EXTENT_OFFSET,
  RECORD_FLAGS_OFFSET,
  RECORD_FLAG_DIRECTORY,
  RECORD_NAME_LENGTH_OFFSET,
  RECORD_NAME_OFFSET,
  RECORD_SIZE_OFFSET,
} from '../consts';
import { toRecordName } from './to-record-name';
import type { CdRecord } from '../types/cd-record';

export const createCdRecord = (data: Uint8Array, offset: number): CdRecord => ({
  name: toRecordName(
    sliceBytes(
      data,
      offset + RECORD_NAME_OFFSET,
      getByte(data, offset + RECORD_NAME_LENGTH_OFFSET),
    ),
  ),
  isDirectory: (getByte(data, offset + RECORD_FLAGS_OFFSET) & RECORD_FLAG_DIRECTORY) !== 0,
  extent:
    getDoubleWord(data, offset + RECORD_EXTENT_OFFSET) +
    getByte(data, offset + RECORD_ATTRIBUTE_LENGTH_OFFSET),
  size: getDoubleWord(data, offset + RECORD_SIZE_OFFSET),
});

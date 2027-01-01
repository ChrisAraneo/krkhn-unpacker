import { ARCHIVE_MAGIC, MAGIC_OFFSET, MAGIC_SIZE } from '../consts';
import { sliceBytes, toTextFromBytes } from '@krkhn/common';

export const hasArchiveMagic = (data: Uint8Array): boolean =>
  toTextFromBytes(sliceBytes(data, MAGIC_OFFSET, MAGIC_SIZE)) === ARCHIVE_MAGIC;

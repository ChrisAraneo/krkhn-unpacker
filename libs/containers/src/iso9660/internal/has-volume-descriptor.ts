import { getByte, sliceBytes, toTextFromBytes } from '@krkhn/common';
import {
  DESCRIPTOR_MAGIC,
  DESCRIPTOR_MAGIC_OFFSET,
  DESCRIPTOR_MAGIC_SIZE,
  DESCRIPTOR_TYPE_OFFSET,
  DESCRIPTOR_TYPE_PRIMARY,
} from '../consts';

export const hasVolumeDescriptor = (sector: Uint8Array): boolean =>
  getByte(sector, DESCRIPTOR_TYPE_OFFSET) === DESCRIPTOR_TYPE_PRIMARY &&
  toTextFromBytes(sliceBytes(sector, DESCRIPTOR_MAGIC_OFFSET, DESCRIPTOR_MAGIC_SIZE)) ===
    DESCRIPTOR_MAGIC;

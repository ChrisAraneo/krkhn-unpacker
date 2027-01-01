import { sliceBytes } from '@krkhn/common';
import { SLOT_SIZE } from '../consts';
import type { ArchiveTable } from '../types/archive-table';

export const createArchiveTable = (
  data: Uint8Array,
  regionOffset: number,
  slotsOffset: number,
  slotCount: number,
  prefix: string,
): ArchiveTable => ({
  prefix,
  regionOffset,
  slotsOffset,
  slotCount,
  bytes: sliceBytes(data, slotsOffset, slotCount * SLOT_SIZE),
});

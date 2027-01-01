import { map, range } from 'lodash-es';
import { SLOT_SIZE } from '../consts';
import { parseArchiveSlot } from './parse-archive-slot';
import type { ArchiveSlot } from '../types/archive-slot';

export const parseTableSlots = (
  data: Uint8Array,
  slotsOffset: number,
  slotCount: number,
): ArchiveSlot[] =>
  map(range(slotCount), (index) => parseArchiveSlot(data, slotsOffset + index * SLOT_SIZE));

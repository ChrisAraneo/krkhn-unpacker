import { SLOT_SIZE } from '../consts';
import type { ArchiveTable } from '../types/archive-table';

export const computeTableRegionSize = (table: ArchiveTable): number =>
  table.slotsOffset - table.regionOffset + table.slotCount * SLOT_SIZE;

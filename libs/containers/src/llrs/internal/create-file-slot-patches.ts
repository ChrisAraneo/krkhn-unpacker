import { map, size } from 'lodash-es';
import type { ArchivePlacement } from './types/archive-placement';
import type { ArchiveSlotPatch } from './types/archive-slot-patch';

export const createFileSlotPatches = (
  placements: readonly ArchivePlacement[],
): ArchiveSlotPatch[] =>
  map(placements, (placed): ArchiveSlotPatch => ({
    slotsOffset: placed.entry.slotsOffset,
    slotIndex: placed.entry.slotIndex,
    offset: placed.offset,
    size: size(placed.bytes),
  }));

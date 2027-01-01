import { filter, reduce } from 'lodash-es';
import { patchSlotOffset } from './patch-slot-offset';
import { patchSlotSize } from './patch-slot-size';
import type { ArchiveSlotPatch } from './types/archive-slot-patch';

export const patchSlotFields = (
  bytes: Uint8Array,
  slotsOffset: number,
  patches: readonly ArchiveSlotPatch[],
): Uint8Array =>
  reduce(
    filter(patches, (patch) => patch.slotsOffset === slotsOffset),
    (patched: Uint8Array, patch) => patchSlotSize(patchSlotOffset(patched, patch), patch),
    bytes,
  );

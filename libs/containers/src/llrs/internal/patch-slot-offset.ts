import { patchBytes, toBytesFromDoubleWord } from '@krkhn/common';
import { SLOT_OFFSET_OFFSET, SLOT_SIZE } from '../consts';
import type { ArchiveSlotPatch } from './types/archive-slot-patch';

export const patchSlotOffset = (bytes: Uint8Array, patch: ArchiveSlotPatch): Uint8Array =>
  patchBytes(
    bytes,
    patch.slotIndex * SLOT_SIZE + SLOT_OFFSET_OFFSET,
    toBytesFromDoubleWord(patch.offset),
  );

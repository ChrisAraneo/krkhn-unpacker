import { match } from 'ts-pattern';
import { patchBytes, toBytesFromDoubleWord } from '@krkhn/common';
import { SLOT_SIZE, SLOT_SIZE_OFFSET, SLOT_SIZE_UNCHANGED } from '../consts';
import type { ArchiveSlotPatch } from './types/archive-slot-patch';

export const patchSlotSize = (bytes: Uint8Array, patch: ArchiveSlotPatch): Uint8Array =>
  match(patch.size)
    .with(SLOT_SIZE_UNCHANGED, () => bytes)
    .otherwise((count) =>
      patchBytes(
        bytes,
        patch.slotIndex * SLOT_SIZE + SLOT_SIZE_OFFSET,
        toBytesFromDoubleWord(count),
      ),
    );

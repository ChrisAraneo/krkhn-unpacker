import { toUpper, trimEnd } from 'lodash-es';
import { getDoubleWord, sliceBytes, sliceNulTerminated, toTextFromBytes } from '@krkhn/common';
import { SLOT_KIND_OFFSET, SLOT_NAME_SIZE, SLOT_OFFSET_OFFSET, SLOT_SIZE_OFFSET } from '../consts';
import type { ArchiveSlot } from '../types/archive-slot';

export const parseArchiveSlot = (data: Uint8Array, offset: number): ArchiveSlot => ({
  name: toUpper(
    trimEnd(toTextFromBytes(sliceNulTerminated(sliceBytes(data, offset, SLOT_NAME_SIZE)))),
  ),
  kind: getDoubleWord(data, offset + SLOT_KIND_OFFSET),
  offset: getDoubleWord(data, offset + SLOT_OFFSET_OFFSET),
  size: getDoubleWord(data, offset + SLOT_SIZE_OFFSET),
});

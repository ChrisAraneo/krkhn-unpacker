import { reduce } from 'lodash-es';
import { runEffect } from '@krkhn/common';
import type { ArchivePlacement } from './types/archive-placement';

export const patchBufferPlacements = (
  buffer: Uint8Array,
  placements: readonly ArchivePlacement[],
): Uint8Array =>
  reduce(
    placements,
    (out: Uint8Array, placed) => runEffect(out, () => out.set(placed.bytes, placed.offset)),
    buffer,
  );

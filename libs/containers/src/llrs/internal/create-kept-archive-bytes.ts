import { cloneBytes } from '@krkhn/common';
import { patchBufferPlacements } from './patch-buffer-placements';
import type { ArchivePatches } from './types/archive-patches';

export const createKeptArchiveBytes = ({ archive, placements }: ArchivePatches): Uint8Array =>
  patchBufferPlacements(cloneBytes(archive.data), placements);

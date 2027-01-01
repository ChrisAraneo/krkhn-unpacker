import { createPackedPlacements } from './create-packed-placements';
import type { PackedCursor } from './types/packed-cursor';
import type { PackedPlan } from './types/packed-plan';

export const computePackedCursor = ({
  archive,
  parts,
  packed,
  layout,
}: PackedPlan): PackedCursor => ({
  archive,
  packed,
  layout,
  placed: createPackedPlacements(parts, layout.dataStart),
});

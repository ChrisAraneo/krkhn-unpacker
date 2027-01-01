import { pipe } from 'remeda';
import { computePackedCursor } from './compute-packed-cursor';
import { computeTableLayout } from './compute-table-layout';
import { createPackedPlacementRecord } from './create-packed-placement-record';
import type { ArchivePlacements } from './types/archive-placements';
import type { ArchivePlan } from './types/archive-plan';

export const createPackedArchivePlacements = ({
  archive,
  parts,
  packed,
}: ArchivePlan): ArchivePlacements =>
  pipe(
    { archive, parts, packed, layout: computeTableLayout(archive.tables) },
    computePackedCursor,
    createPackedPlacementRecord,
  );

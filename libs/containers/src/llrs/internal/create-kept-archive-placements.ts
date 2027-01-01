import { size } from 'lodash-es';
import { computeKeptTotal } from './compute-kept-total';
import { createKeptPlacements } from './create-kept-placements';
import type { ArchivePlacements } from './types/archive-placements';
import type { ArchivePlan } from './types/archive-plan';

export const createKeptArchivePlacements = ({
  archive,
  parts,
  packed,
}: ArchivePlan): ArchivePlacements => ({
  archive,
  placements: createKeptPlacements(parts),
  moves: {},
  total: computeKeptTotal(parts, size(archive.data)),
  packed,
});

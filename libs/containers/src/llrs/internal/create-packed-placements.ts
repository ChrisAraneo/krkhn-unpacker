import { reduce, size } from 'lodash-es';
import type { ArchivePart } from './types/archive-part';
import type { PlacementCursor } from './types/placement-cursor';

export const createPackedPlacements = (
  parts: readonly ArchivePart[],
  dataStart: number,
): PlacementCursor =>
  reduce(
    parts,
    (placed: PlacementCursor, part): PlacementCursor => ({
      placements: [
        ...placed.placements,
        { entry: part.entry, bytes: part.bytes, offset: placed.cursor },
      ],
      cursor: placed.cursor + size(part.bytes),
    }),
    { placements: [], cursor: dataStart },
  );

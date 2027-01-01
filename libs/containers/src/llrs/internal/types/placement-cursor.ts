import type { ArchivePlacement } from './archive-placement';

export interface PlacementCursor {
  placements: ArchivePlacement[];
  cursor: number;
}

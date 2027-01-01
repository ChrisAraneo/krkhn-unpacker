import type { ArchivePlacements } from './types/archive-placements';
import type { PackedCursor } from './types/packed-cursor';

export const createPackedPlacementRecord = ({
  archive,
  packed,
  layout,
  placed,
}: PackedCursor): ArchivePlacements => ({
  archive,
  placements: placed.placements,
  moves: layout.moves,
  total: placed.cursor,
  packed,
});

import type { Archive } from '../../types/archive';
import type { ArchivePlacement } from './archive-placement';
import type { ArchiveSlotPatch } from './archive-slot-patch';
import type { TableMoves } from './table-moves';

export interface ArchivePatches {
  archive: Archive;
  placements: ArchivePlacement[];
  moves: TableMoves;
  patches: ArchiveSlotPatch[];
  total: number;
  packed: boolean;
}

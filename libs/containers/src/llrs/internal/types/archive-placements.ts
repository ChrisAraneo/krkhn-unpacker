import type { Archive } from '../../types/archive';
import type { ArchivePlacement } from './archive-placement';
import type { TableMoves } from './table-moves';

export interface ArchivePlacements {
  archive: Archive;
  placements: ArchivePlacement[];
  moves: TableMoves;
  total: number;
  packed: boolean;
}

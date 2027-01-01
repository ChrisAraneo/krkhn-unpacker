import type { Archive } from '../../types/archive';
import type { PlacementCursor } from './placement-cursor';
import type { TableLayout } from './table-layout';

export interface PackedCursor {
  archive: Archive;
  packed: boolean;
  layout: TableLayout;
  placed: PlacementCursor;
}

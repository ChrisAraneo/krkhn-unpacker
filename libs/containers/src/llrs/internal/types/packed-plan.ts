import type { Archive } from '../../types/archive';
import type { ArchivePart } from './archive-part';
import type { TableLayout } from './table-layout';

export interface PackedPlan {
  archive: Archive;
  parts: ArchivePart[];
  packed: boolean;
  layout: TableLayout;
}

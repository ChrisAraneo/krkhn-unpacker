import type { ArchiveEntry } from '../../types/archive-entry';
import type { ArchiveTable } from '../../types/archive-table';

export interface ArchiveContent {
  name: string;
  data: Uint8Array;
  version: number;
  slotCount: number;
  usedCount: number;
  tables: ArchiveTable[];
  entries: ArchiveEntry[];
}

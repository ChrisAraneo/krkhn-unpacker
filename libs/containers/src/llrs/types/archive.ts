import type { ArchiveEntry } from './archive-entry';
import type { ArchiveTable } from './archive-table';

export interface Archive {
  name: string;
  version: number;
  slotCount: number;
  usedCount: number;
  tables: ArchiveTable[];
  entries: ArchiveEntry[];
  data: Uint8Array;
}

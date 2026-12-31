import type { ArchiveTable } from '../../types/archive-table';

export interface ArchiveTables {
  name: string;
  data: Uint8Array;
  version: number;
  slotCount: number;
  usedCount: number;
  tables: ArchiveTable[];
}

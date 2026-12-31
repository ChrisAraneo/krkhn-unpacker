import type { ArchiveEntry } from '../../types/archive-entry';

export interface ArchivePlacement {
  entry: ArchiveEntry;
  bytes: Uint8Array;
  offset: number;
}

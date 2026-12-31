import type { ArchiveEntry } from '../../types/archive-entry';

export interface ArchivePart {
  entry: ArchiveEntry;
  bytes: Uint8Array;
}

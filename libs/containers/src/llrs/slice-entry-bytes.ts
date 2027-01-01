import { sliceBytes } from '@krkhn/common';
import type { Archive } from './types/archive';
import type { ArchiveEntry } from './types/archive-entry';

export const sliceEntryBytes = (archive: Archive, entry: ArchiveEntry): Uint8Array =>
  sliceBytes(archive.data, entry.offset, entry.size);

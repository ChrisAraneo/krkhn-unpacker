import type { Archive } from '../../types/archive';
import type { ArchivePart } from './archive-part';

export interface ArchiveParts {
  archive: Archive;
  parts: ArchivePart[];
}

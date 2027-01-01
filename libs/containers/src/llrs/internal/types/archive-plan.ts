import type { Archive } from '../../types/archive';
import type { ArchivePart } from './archive-part';

export interface ArchivePlan {
  archive: Archive;
  parts: ArchivePart[];
  packed: boolean;
}

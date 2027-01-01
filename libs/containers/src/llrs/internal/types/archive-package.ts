import type { Archive } from '../../types/archive';
import type { ArchiveContents } from '../../types/archive-contents';

export interface ArchivePackage {
  archive: Archive;
  contents: ArchiveContents;
}

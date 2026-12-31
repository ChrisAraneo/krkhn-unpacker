import type { ArchiveSource } from './archive-source';
import type { LooseSource } from './loose-source';

export interface GameSource {
  loose: readonly LooseSource[];
  archives: readonly ArchiveSource[];
}

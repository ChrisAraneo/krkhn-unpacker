import type { ArchiveNote } from '../../../layout/types/archive-note';
import type { AssetNote } from '../../../layout/types/asset-note';
import type { OutputFile } from '../../../layout/types/output-file';

export interface UnpackWalk {
  files: readonly OutputFile[];
  archives: readonly ArchiveNote[];
  loose: readonly AssetNote[];
  texts: number;
  pools: number;
}

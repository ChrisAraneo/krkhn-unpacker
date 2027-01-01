import type { ArchiveNote } from './archive-note';
import type { AssetNote } from './asset-note';

export interface TreeManifest {
  tool: string;
  tree: number;
  spriteFrames: boolean;
  videoFrames: boolean;
  originals: boolean;
  palette: string | undefined;
  archives: readonly ArchiveNote[];
  loose: readonly AssetNote[];
  texts: number;
  pools: number;
}

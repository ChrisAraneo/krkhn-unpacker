import type { AssetNote } from './asset-note';

export interface ArchiveNote {
  name: string;
  target: string;
  version: number;
  slots: number;
  used: number;
  tables: number;
  assets: readonly AssetNote[];
}

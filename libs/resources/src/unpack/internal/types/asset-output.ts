import type { AssetNote } from '../../../layout/types/asset-note';
import type { OutputFile } from '../../../layout/types/output-file';

export interface AssetOutput {
  files: readonly OutputFile[];
  note: AssetNote;
}

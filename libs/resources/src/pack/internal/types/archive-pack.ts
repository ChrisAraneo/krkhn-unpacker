import type { OutputFile } from '../../../layout/types/output-file';
import type { PackProblem } from '../../../layout/types/pack-problem';

export interface ArchivePack {
  files: readonly OutputFile[];
  changed: readonly string[];
  problems: readonly PackProblem[];
}

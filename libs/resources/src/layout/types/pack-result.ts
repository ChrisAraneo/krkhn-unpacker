import type { OutputFile } from './output-file';
import type { PackProblem } from './pack-problem';

export interface PackResult {
  files: readonly OutputFile[];
  changed: readonly string[];
  problems: readonly PackProblem[];
}

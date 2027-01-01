import type { ArchiveNote } from '../../../layout/types/archive-note';
import type { OutputFile } from '../../../layout/types/output-file';

export interface ArchiveOutput {
  files: readonly OutputFile[];
  note: ArchiveNote;
}

import type { FixupRecord } from '../../fixups/types/fixup-record';

export interface TextPointer {
  at: number;
  record: FixupRecord;
  textAt: number;
  size: number;
}

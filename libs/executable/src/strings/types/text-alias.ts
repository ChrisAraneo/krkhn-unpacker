import type { FixupRecord } from '../../fixups/types/fixup-record';

export interface TextAlias {
  at: number;
  record: FixupRecord;
  textAt: number;
  within: number;
}

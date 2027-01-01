import type { PackProblem } from '../../../layout/types/pack-problem';

export interface TextsPack {
  bytes: Uint8Array;
  changed: readonly string[];
  problems: readonly PackProblem[];
}

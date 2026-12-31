import type { OffsetEntry } from './offset-entry';

export interface LayoutScan {
  at: number;
  parts: readonly Uint8Array[];
  offsets: readonly OffsetEntry[];
  places: ReadonlyMap<string, number>;
}

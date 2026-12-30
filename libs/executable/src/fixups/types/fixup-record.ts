export interface FixupRecord {
  at: number;
  type: number;
  flags: number;
  object: number;
  sources: readonly number[];
  targetAt: number | undefined;
  target: number | undefined;
  end: number;
}

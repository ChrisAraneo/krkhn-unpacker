export interface RuleBase {
  data: Uint8Array;
  version: string;
  functions: readonly string[];
  symbols: readonly string[];
  floats: readonly number[];
  integers: readonly number[];
  bitmaps: readonly Uint8Array[];
  expressionCount: number;
}

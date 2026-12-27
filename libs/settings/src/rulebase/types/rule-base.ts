/**
 * The listing of a CLIPS `bsave` image: the atom tables at the front of it,
 * which between them name every function the rules call, every symbol, string
 * and global they mention, and every number they hold.  `data` is the image
 * itself, which is what gets written back -- nothing here is rebuilt.
 */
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

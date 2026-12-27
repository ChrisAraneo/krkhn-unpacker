/**
 * The three tile layers of a terrain cell.  The two dwords that follow them in
 * the file are animation timers the game zeroes when it loads a save, so they
 * are not part of what a cell means; they are carried through as the bytes they
 * are rather than read or written here.
 */
export interface WorldCell {
  layers: readonly number[];
}

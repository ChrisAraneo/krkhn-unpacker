/**
 * `OPTIONS.CFG`, and the per-game copy of it that sits inside a save: a raw
 * 27-byte structure of little-endian integers with no padding.  The first six
 * fields are `int` flags, the two speeds single unsigned bytes and the
 * brightness a signed one.
 */
export interface GameOptions {
  animations: number;
  grid: number;
  debugText: number;
  fastMove: number;
  music: number;
  sfx: number;
  scrollSpeed: number;
  mouseSpeed: number;
  brightness: number;
}

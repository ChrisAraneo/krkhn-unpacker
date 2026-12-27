/**
 * A save as the `.DAT` holds it: the 16 raw header bytes and the world object
 * byte for byte.  The facts the AI works from are not in here at all -- they
 * live in the `.FAC` beside it, which is plain text.
 */
export interface SaveGame {
  name: Uint8Array;
  world: Uint8Array;
}

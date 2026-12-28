/**
 * The header of an `.IS` file.  The bytes are kept as they were read so that a
 * header can be written back exactly as it came, free text and all: the player
 * reads only the flags, the counts and the sizes, and there is no checksum.
 *
 * `height` is the number of rows *as stored*; with the line-doubling flag the
 * player writes them to every other row of the screen, so the picture is twice
 * as tall as the rows it holds.
 */
export interface InfoStreamHeader {
  header: Uint8Array;
  text: string;
  flags: number;
  frames: number;
  width: number;
  height: number;
  delay: number;
}

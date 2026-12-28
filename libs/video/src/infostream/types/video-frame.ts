/**
 * One decoded frame.  `pixels` is the whole picture at that moment, not what
 * the frame changed: the codec writes against the frame before it, leaving
 * untouched columns and whole block rows alone, so the picture carries over.
 *
 * `ticks` is how long the frame stays on screen, in the player's 70ths of a
 * second, and `delay` the count the frames after it take unless they say
 * otherwise.
 */
export interface VideoFrame {
  pixels: Uint8Array;
  palette: Uint8Array;
  delay: number;
  ticks: number;
  changed: boolean;
  end: number;
}

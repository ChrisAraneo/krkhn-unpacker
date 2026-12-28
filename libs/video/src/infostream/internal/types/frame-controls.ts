/**
 * What the control bytes at the start of a frame said, and where they stopped.
 * `picture` says whether picture data begins at `at`: a frame that ends with
 * the end opcode leaves the picture as it was.
 */
export interface FrameControls {
  palette: Uint8Array | undefined;
  delay: number;
  ticks: number;
  at: number;
  picture: boolean;
}

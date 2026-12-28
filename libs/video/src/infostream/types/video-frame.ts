export interface VideoFrame {
  pixels: Uint8Array;
  palette: Uint8Array;
  delay: number;
  ticks: number;
  changed: boolean;
  end: number;
}

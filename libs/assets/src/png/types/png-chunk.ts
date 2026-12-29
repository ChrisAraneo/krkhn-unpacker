export interface PngChunk {
  type: string;
  at: number;
  data: Uint8Array;
}

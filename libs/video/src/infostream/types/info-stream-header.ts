export interface InfoStreamHeader {
  header: Uint8Array;
  text: string;
  flags: number;
  frames: number;
  width: number;
  height: number;
  delay: number;
}

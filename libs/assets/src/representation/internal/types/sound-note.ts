export interface SoundNote {
  tag: number;
  channels: number;
  sampleRate: number;
  samples: number;
  header: Uint8Array;
  tail: Uint8Array;
}

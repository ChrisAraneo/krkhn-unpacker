import type { WavFormat } from './wav-format';

export interface WavSound {
  header: Uint8Array;
  format: WavFormat;
  samples: Uint8Array;
  tail: Uint8Array;
}

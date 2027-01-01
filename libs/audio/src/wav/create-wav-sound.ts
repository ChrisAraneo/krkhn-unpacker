import { createWavHeader } from './internal/create-wav-header';
import type { WavFormat } from './types/wav-format';
import type { WavSound } from './types/wav-sound';

export const createWavSound = (format: WavFormat, samples: Uint8Array): WavSound => ({
  header: createWavHeader(format, samples),
  format,
  samples,
  tail: new Uint8Array([]),
});

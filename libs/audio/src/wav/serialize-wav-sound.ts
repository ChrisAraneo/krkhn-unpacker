import { createJoinedBytes } from '@krkhn/common';
import type { WavSound } from './types/wav-sound';

export const serializeWavSound = (sound: WavSound): Uint8Array =>
  createJoinedBytes([sound.header, sound.samples, sound.tail]);

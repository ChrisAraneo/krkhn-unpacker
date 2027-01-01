import { size } from 'lodash-es';
import {
  createJoinedBytes,
  toBytesFromDoubleWord,
  toBytesFromText,
  toBytesFromWord,
} from '@krkhn/common';
import {
  DATA_MAGIC,
  FORMAT_MAGIC,
  FORMAT_SIZE,
  RIFF_MAGIC,
  RIFF_SIZE_OVERHEAD,
  WAVE_MAGIC,
} from '../consts';
import type { WavFormat } from '../types/wav-format';

export const createWavHeader = (format: WavFormat, samples: Uint8Array): Uint8Array =>
  createJoinedBytes([
    toBytesFromText(RIFF_MAGIC),
    toBytesFromDoubleWord(RIFF_SIZE_OVERHEAD + size(samples)),
    toBytesFromText(WAVE_MAGIC),
    toBytesFromText(FORMAT_MAGIC),
    toBytesFromDoubleWord(FORMAT_SIZE),
    toBytesFromWord(format.tag),
    toBytesFromWord(format.channels),
    toBytesFromDoubleWord(format.sampleRate),
    toBytesFromDoubleWord(format.byteRate),
    toBytesFromWord(format.blockAlign),
    toBytesFromWord(format.bitsPerSample),
    toBytesFromText(DATA_MAGIC),
    toBytesFromDoubleWord(size(samples)),
  ]);

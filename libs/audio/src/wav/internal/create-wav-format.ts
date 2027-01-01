import { getDoubleWord, getWord } from '@krkhn/common';
import {
  FORMAT_BLOCK_ALIGN_OFFSET,
  FORMAT_BYTE_RATE_OFFSET,
  FORMAT_CHANNELS_OFFSET,
  FORMAT_DEPTH_OFFSET,
  FORMAT_RATE_OFFSET,
  FORMAT_TAG_OFFSET,
} from '../consts';
import type { WavFormat } from '../types/wav-format';

export const createWavFormat = (data: Uint8Array): WavFormat => ({
  tag: getWord(data, FORMAT_TAG_OFFSET),
  channels: getWord(data, FORMAT_CHANNELS_OFFSET),
  sampleRate: getDoubleWord(data, FORMAT_RATE_OFFSET),
  byteRate: getDoubleWord(data, FORMAT_BYTE_RATE_OFFSET),
  blockAlign: getWord(data, FORMAT_BLOCK_ALIGN_OFFSET),
  bitsPerSample: getWord(data, FORMAT_DEPTH_OFFSET),
});

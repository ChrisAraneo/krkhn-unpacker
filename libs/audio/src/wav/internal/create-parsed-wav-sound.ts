import { size } from 'lodash-es';
import { pipe } from 'remeda';
import { sliceBytes } from '@krkhn/common';
import { HEADER_SIZE } from '../consts';
import { computeSampleCount } from './compute-sample-count';
import { createWavFormat } from './create-wav-format';
import type { WavSound } from '../types/wav-sound';

export const createParsedWavSound = (data: Uint8Array): WavSound =>
  pipe(computeSampleCount(data), (count) => ({
    header: sliceBytes(data, 0, HEADER_SIZE),
    format: createWavFormat(data),
    samples: sliceBytes(data, HEADER_SIZE, count),
    tail: sliceBytes(data, HEADER_SIZE + count, size(data) - HEADER_SIZE - count),
  }));

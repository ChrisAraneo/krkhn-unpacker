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

export const REFERENCE_FORMAT: WavFormat = Object.freeze({
  tag: 1,
  channels: 1,
  sampleRate: 11025,
  byteRate: 11025,
  blockAlign: 1,
  bitsPerSample: 8,
});

export const REFERENCE_SAMPLES: readonly number[] = Object.freeze([0x80, 0x90, 0x70, 0x80]);

export const REFERENCE_TAIL: readonly number[] = Object.freeze([
  0x4c, 0x49, 0x53, 0x54, 0x04, 0x00, 0x00, 0x00, 0x49, 0x4e, 0x46, 0x4f,
]);

const createHeaderBytes = (format: WavFormat, riffSize: number, dataSize: number): Uint8Array =>
  createJoinedBytes([
    toBytesFromText(RIFF_MAGIC),
    toBytesFromDoubleWord(riffSize),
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
    toBytesFromDoubleWord(dataSize),
  ]);

export const createReferenceWavBytes = (): Uint8Array =>
  createJoinedBytes([
    createHeaderBytes(
      REFERENCE_FORMAT,
      RIFF_SIZE_OVERHEAD + size(REFERENCE_SAMPLES),
      size(REFERENCE_SAMPLES),
    ),
    new Uint8Array(REFERENCE_SAMPLES),
  ]);

export const createTailedWavBytes = (): Uint8Array =>
  createJoinedBytes([
    createHeaderBytes(
      REFERENCE_FORMAT,
      RIFF_SIZE_OVERHEAD + size(REFERENCE_SAMPLES) + size(REFERENCE_TAIL),
      size(REFERENCE_SAMPLES),
    ),
    new Uint8Array(REFERENCE_SAMPLES),
    new Uint8Array(REFERENCE_TAIL),
  ]);

export const createOverlongWavBytes = (): Uint8Array =>
  createJoinedBytes([
    createHeaderBytes(REFERENCE_FORMAT, RIFF_SIZE_OVERHEAD + 64, 64),
    new Uint8Array(REFERENCE_SAMPLES),
  ]);

export const createHeaderlessWavBytes = (): Uint8Array =>
  createJoinedBytes([toBytesFromText('RIFF'), toBytesFromDoubleWord(4), toBytesFromText('AVI ')]);

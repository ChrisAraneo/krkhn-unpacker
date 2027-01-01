import { NUL_BYTE, createFilledBytes } from '@krkhn/common';
import { HEADER_SIZE, PALETTE_SIZE } from './consts';
import type { InfoStream } from './types/info-stream';
import type { VideoFrame } from './types/video-frame';

export const createFirstFrame = (stream: InfoStream): VideoFrame => ({
  pixels: createFilledBytes(stream.header.width * stream.header.height, NUL_BYTE),
  palette: createFilledBytes(PALETTE_SIZE, NUL_BYTE),
  delay: stream.header.delay,
  ticks: stream.header.delay,
  changed: false,
  end: HEADER_SIZE,
});

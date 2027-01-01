import { patchAllBytes, toBytesFromWord } from '@krkhn/common';
import { DELAY_OFFSET, FLAGS_OFFSET, FRAMES_OFFSET, HEIGHT_OFFSET, WIDTH_OFFSET } from './consts';
import type { InfoStreamHeader } from './types/info-stream-header';

export const serializeInfoStreamHeader = (header: InfoStreamHeader): Uint8Array =>
  patchAllBytes(header.header, [
    { at: FLAGS_OFFSET, bytes: new Uint8Array([header.flags]) },
    { at: FRAMES_OFFSET, bytes: toBytesFromWord(header.frames) },
    { at: WIDTH_OFFSET, bytes: toBytesFromWord(header.width) },
    { at: HEIGHT_OFFSET, bytes: toBytesFromWord(header.height) },
    { at: DELAY_OFFSET, bytes: toBytesFromWord(header.delay) },
  ]);

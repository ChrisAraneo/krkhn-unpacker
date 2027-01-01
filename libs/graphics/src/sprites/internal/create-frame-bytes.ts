import { createJoinedBytes, toBytesFromWord } from '@krkhn/common';
import { serializeSpritePixels } from './serialize-sprite-pixels';
import type { SpriteFrame } from '../types/sprite-frame';

const RESERVED = 0;

export const createFrameBytes = (frame: SpriteFrame): Uint8Array =>
  createJoinedBytes([
    toBytesFromWord(frame.width),
    toBytesFromWord(frame.height),
    toBytesFromWord(frame.method),
    toBytesFromWord(frame.implode),
    toBytesFromWord(RESERVED),
    serializeSpritePixels(frame),
  ]);

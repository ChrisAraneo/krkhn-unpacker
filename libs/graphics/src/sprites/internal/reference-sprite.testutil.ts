import {
  createFilledBytes,
  createJoinedBytes,
  toBytesFromDoubleWord,
  toBytesFromWord,
} from '@krkhn/common';
import { SPRITE_TABLE_SIZE } from '../consts';
import type { SpriteFrame } from '../types/sprite-frame';
import type { SpriteSet } from '../types/sprite-set';

export const FRAME_ZERO_OFFSET = SPRITE_TABLE_SIZE;
export const FRAME_ONE_OFFSET = SPRITE_TABLE_SIZE + 15;
export const FRAME_TWO_OFFSET = SPRITE_TABLE_SIZE + 30;
export const BACK_REFERENCE_DISTANCE = 16;

const createFrameHeaderBytes = (
  width: number,
  height: number,
  method: number,
  implode: number,
): Uint8Array =>
  createJoinedBytes([
    toBytesFromWord(width),
    toBytesFromWord(height),
    toBytesFromWord(method),
    toBytesFromWord(implode),
    toBytesFromWord(0),
  ]);

export const createReferenceSetBytes = (): Uint8Array =>
  createJoinedBytes([
    toBytesFromDoubleWord(FRAME_ZERO_OFFSET),
    toBytesFromDoubleWord(FRAME_ONE_OFFSET),
    toBytesFromDoubleWord(FRAME_TWO_OFFSET),
    createFilledBytes(SPRITE_TABLE_SIZE - 12, 0),
    createFrameHeaderBytes(3, 2, 0, 0),
    new Uint8Array([0x02, 0x05, 0x06, 0x81, 0x83]),
    createFrameHeaderBytes(2, 1, 0, 1),
    new Uint8Array([0x00, BACK_REFERENCE_DISTANCE, 0x00, 0x00, 0x00]),
    createFrameHeaderBytes(4, 1, 1, 0),
    new Uint8Array([0x04]),
  ]);

export const REFERENCE_FRAMES: SpriteFrame[] = [
  {
    width: 3,
    height: 2,
    method: 0,
    implode: 0,
    pixels: new Uint8Array([5, 6, 0, 0, 0, 0]),
    mask: new Uint8Array([1, 1, 0, 0, 0, 0]),
  },
  {
    width: 2,
    height: 1,
    method: 0,
    implode: 1,
    pixels: new Uint8Array([5, 6]),
    mask: new Uint8Array([1, 1]),
  },
  {
    width: 4,
    height: 1,
    method: 1,
    implode: 0,
    pixels: new Uint8Array([0, 0, 0, 0]),
    mask: new Uint8Array([1, 1, 1, 1]),
  },
];

export const EMPTY_SET: SpriteSet = { offsets: [], frames: [], data: new Uint8Array([]) };

export const EMPTY_FRAME: SpriteFrame = {
  width: 0,
  height: 0,
  method: 0,
  implode: 0,
  pixels: new Uint8Array([]),
  mask: new Uint8Array([]),
};

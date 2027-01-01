import { getWord } from '@krkhn/common';
import {
  FRAME_HEIGHT_OFFSET,
  FRAME_IMPLODE_OFFSET,
  FRAME_METHOD_OFFSET,
  FRAME_WIDTH_OFFSET,
} from '../consts';
import type { FrameHeader } from './types/frame-header';

export const createFrameHeader = (data: Uint8Array, offset: number): FrameHeader => ({
  width: getWord(data, offset + FRAME_WIDTH_OFFSET),
  height: getWord(data, offset + FRAME_HEIGHT_OFFSET),
  method: getWord(data, offset + FRAME_METHOD_OFFSET),
  implode: getWord(data, offset + FRAME_IMPLODE_OFFSET),
});

import { pipe } from 'remeda';
import { FRAME_HEADER_SIZE } from '../consts';
import { createFrameHeader } from './create-frame-header';
import { parseSpritePixels } from './parse-sprite-pixels';
import { toSpriteFrame } from './to-sprite-frame';
import type { SpriteFrame } from '../types/sprite-frame';

export const createFrameRecord = (data: Uint8Array, offset: number): SpriteFrame =>
  pipe(createFrameHeader(data, offset), (header) =>
    toSpriteFrame(
      header,
      parseSpritePixels(
        data,
        offset + FRAME_HEADER_SIZE,
        header.width,
        header.height,
        header.method,
      ),
    ),
  );

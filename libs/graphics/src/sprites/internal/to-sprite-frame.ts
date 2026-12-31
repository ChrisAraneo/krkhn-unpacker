import type { FrameHeader } from './types/frame-header';
import type { SpritePixels } from './types/sprite-pixels';
import type { SpriteFrame } from '../types/sprite-frame';

export const toSpriteFrame = (header: FrameHeader, decoded: SpritePixels): SpriteFrame => ({
  width: header.width,
  height: header.height,
  method: header.method,
  implode: header.implode,
  pixels: decoded.pixels,
  mask: decoded.mask,
});

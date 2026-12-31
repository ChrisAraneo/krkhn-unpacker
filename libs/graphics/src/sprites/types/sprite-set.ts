import type { SpriteFrame } from './sprite-frame';

export interface SpriteSet {
  offsets: number[];
  frames: SpriteFrame[];
  data: Uint8Array;
}

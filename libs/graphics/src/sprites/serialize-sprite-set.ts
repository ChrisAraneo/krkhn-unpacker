import { map } from 'lodash-es';
import { pipe } from 'remeda';
import { createJoinedBytes } from '@krkhn/common';
import { createFrameBytes } from './internal/create-frame-bytes';
import { createOffsetBytes } from './internal/create-offset-bytes';
import type { SpriteFrame } from './types/sprite-frame';

export const serializeSpriteSet = (frames: readonly SpriteFrame[]): Uint8Array =>
  pipe(map(frames, createFrameBytes), (parts) =>
    createJoinedBytes([createOffsetBytes(parts), ...parts]),
  );

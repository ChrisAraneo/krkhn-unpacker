import { findIndex, slice, size } from 'lodash-es';
import { match } from 'ts-pattern';
import { SPRITE_SIZE_ENTRY } from '../consts';

const NOT_FOUND = -1;
const FIRST_FRAME = 1;

export const countSpriteFrames = (offsets: readonly number[]): number =>
  match(findIndex(slice(offsets, FIRST_FRAME, SPRITE_SIZE_ENTRY), (offset) => offset === 0))
    .with(NOT_FOUND, () => size(slice(offsets, FIRST_FRAME, SPRITE_SIZE_ENTRY)) + FIRST_FRAME)
    .otherwise((found) => found + FIRST_FRAME);

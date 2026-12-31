import { size } from 'lodash-es';
import {
  BACK_REFERENCE_CONTROL,
  BACK_REFERENCE_SIZE,
  METHOD_MASK,
  PIXEL_DRAWN,
  SKIP_FLAG,
  SKIP_LENGTH_MASK,
} from '../consts';
import type { SpritePixels } from './types/sprite-pixels';

export const parseSpritePixels = (
  data: Uint8Array,
  offset: number,
  width: number,
  height: number,
  method: number,
): SpritePixels => {
  const pixels = new Uint8Array(width * height);
  const mask = new Uint8Array(width * height);
  const end = size(data);
  let at = offset;
  let row = 0;

  while (row < height) {
    let produced = 0;

    while (produced < width && at < end) {
      const control = data[at] ?? 0;

      at += 1;

      if ((control & SKIP_FLAG) !== 0) {
        produced += control & SKIP_LENGTH_MASK;
      } else if (method === METHOD_MASK) {
        mask.fill(PIXEL_DRAWN, row * width + produced, row * width + produced + control);
        produced += control;
      } else if (control === BACK_REFERENCE_CONTROL) {
        const source =
          at -
          ((data[at] ?? 0) |
            ((data[at + 1] ?? 0) << 8) |
            ((data[at + 2] ?? 0) << 16) |
            ((data[at + 3] ?? 0) << 24) |
            0);
        const runLength = data[source] ?? 0;
        let step = 0;

        while (step < runLength) {
          pixels[row * width + produced + step] = data[source + 1 + step] ?? 0;
          mask[row * width + produced + step] = PIXEL_DRAWN;
          step += 1;
        }

        at += BACK_REFERENCE_SIZE;
        produced += runLength;
      } else {
        let step = 0;

        while (step < control) {
          pixels[row * width + produced + step] = data[at + step] ?? 0;
          mask[row * width + produced + step] = PIXEL_DRAWN;
          step += 1;
        }

        at += control;
        produced += control;
      }
    }

    row += 1;
  }

  return { pixels, mask, end: at };
};

import { METHOD_MASK, RUN_MAXIMUM, SKIP_FLAG } from '../consts';
import type { SpriteFrame } from '../types/sprite-frame';

const WORST_CASE_FACTOR = 2;
const ROW_OVERHEAD = 2;

export const serializeSpritePixels = (frame: SpriteFrame): Uint8Array => {
  const out = new Uint8Array(
    (frame.width + ROW_OVERHEAD) * frame.height * WORST_CASE_FACTOR + ROW_OVERHEAD,
  );
  let written = 0;
  let row = 0;

  while (row < frame.height) {
    let at = 0;

    while (at < frame.width) {
      const drawn = frame.mask[row * frame.width + at] ?? 0;
      let runLength = 1;

      while (
        runLength < RUN_MAXIMUM &&
        at + runLength < frame.width &&
        (frame.mask[row * frame.width + at + runLength] ?? 0) === drawn
      ) {
        runLength += 1;
      }

      if (drawn === 0) {
        out[written] = SKIP_FLAG | runLength;
        written += 1;
      } else if (frame.method === METHOD_MASK) {
        out[written] = runLength;
        written += 1;
      } else {
        out[written] = runLength;
        written += 1;

        let step = 0;

        while (step < runLength) {
          out[written + step] = frame.pixels[row * frame.width + at + step] ?? 0;
          step += 1;
        }

        written += runLength;
      }

      at += runLength;
    }

    row += 1;
  }

  return out.subarray(0, written);
};

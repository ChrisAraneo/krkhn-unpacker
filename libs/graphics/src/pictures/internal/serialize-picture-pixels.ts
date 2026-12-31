import { PICTURE_RUN_MASK, PICTURE_RUN_MAXIMUM } from '../consts';

const WORST_CASE_FACTOR = 2;

export const serializePicturePixels = (
  pixels: Uint8Array,
  width: number,
  height: number,
): Uint8Array => {
  const out = new Uint8Array(width * height * WORST_CASE_FACTOR + WORST_CASE_FACTOR);
  let written = 0;
  let row = 0;

  while (row < height) {
    let at = 0;

    while (at < width) {
      const value = pixels[row * width + at] ?? 0;
      let runLength = 1;

      while (
        runLength < PICTURE_RUN_MAXIMUM &&
        at + runLength < width &&
        (pixels[row * width + at + runLength] ?? 0) === value
      ) {
        runLength += 1;
      }

      if (runLength > 1 || value >= PICTURE_RUN_MASK) {
        out[written] = PICTURE_RUN_MASK | runLength;
        out[written + 1] = value;
        written += 2;
      } else {
        out[written] = value;
        written += 1;
      }

      at += runLength;
    }

    row += 1;
  }

  return out.subarray(0, written);
};

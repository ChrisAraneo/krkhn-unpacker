import { min, size } from 'lodash-es';
import { PICTURE_RUN_LENGTH_MASK, PICTURE_RUN_MASK } from '../consts';

export const parsePicturePixels = (data: Uint8Array, offset: number, count: number): Uint8Array => {
  const out = new Uint8Array(count);
  const end = size(data);
  let at = offset;
  let written = 0;

  while (written < count && at < end) {
    const control = data[at] ?? 0;

    at += 1;

    if ((control & PICTURE_RUN_MASK) === PICTURE_RUN_MASK) {
      const runLength = control & PICTURE_RUN_LENGTH_MASK;

      out.fill(data[at] ?? 0, written, min([written + runLength, count]));
      at += 1;
      written += runLength;
    } else {
      out[written] = control;
      written += 1;
    }
  }

  return out;
};

import { size } from 'lodash-es';
import { cloneBytes } from '@krkhn/common';
import {
  BLOCK_HEIGHT,
  COUNT_MASK_NEW,
  COUNT_MASK_OLD,
  OP_FILL,
  OP_FILL_OLD,
  OP_FOUR_COLORS,
  OP_FOUR_COLORS_OLD,
  OP_MASK_NEW,
  OP_MASK_OLD,
  OP_RAW,
  OP_RAW_OLD,
  OP_ROW_SKIP_OLD,
  OP_SIXTEEN_COLORS,
  OP_SIXTEEN_COLORS_OLD,
  OP_SKIP,
  OP_SKIP_OLD,
  OP_TWO_COLORS,
  OP_TWO_COLORS_OLD,
  ROW_SKIP_NEW,
  WIDE_COUNT_NEW,
  WIDE_COUNT_OLD,
} from '../consts';
import type { PicturePixels } from './types/picture-pixels';

const BYTE_BITS = 8;

const ROW_SKIP = -1;

const toNewOp = (op: number): number => {
  if (op === OP_FILL_OLD) {
    return OP_FILL;
  }
  if (op === OP_TWO_COLORS_OLD) {
    return OP_TWO_COLORS;
  }
  if (op === OP_FOUR_COLORS_OLD) {
    return OP_FOUR_COLORS;
  }
  if (op === OP_SIXTEEN_COLORS_OLD) {
    return OP_SIXTEEN_COLORS;
  }
  if (op === OP_RAW_OLD) {
    return OP_RAW;
  }
  if (op === OP_SKIP_OLD) {
    return OP_SKIP;
  }
  return ROW_SKIP;
};

const putColumn = (
  pixels: Uint8Array,
  at: number,
  width: number,
  first: number,
  second: number,
  third: number,
  fourth: number,
): void => {
  pixels[at] = first;
  pixels[at + width] = second;
  pixels[at + 2 * width] = third;
  pixels[at + 3 * width] = fourth;
};

// style: measured
export const createPicturePixels = (
  data: Uint8Array,
  offset: number,
  previous: Uint8Array,
  width: number,
  height: number,
  newOps: boolean,
): PicturePixels => {
  const pixels = cloneBytes(previous);
  const end = size(data);
  let at = offset;
  let rowsLeft = Math.trunc(height / BLOCK_HEIGHT);
  let blockRow = 0;

  while (rowsLeft > 0 && at < end) {
    const row = blockRow * BLOCK_HEIGHT * width;
    let column = 0;
    let left = width;
    let advance = 1;

    while (left > 0 && at < end) {
      const control = data[at] ?? 0;

      at += 1;

      let count = 0;
      let op = 0;

      if (newOps) {
        if (control === ROW_SKIP_NEW) {
          advance = data[at] ?? 0;
          at += 1;
          break;
        }

        count = control & COUNT_MASK_NEW;

        if ((control & WIDE_COUNT_NEW) !== 0) {
          count = (count << BYTE_BITS) | (data[at] ?? 0);
          at += 1;
        }

        count += 1;
        op = control & OP_MASK_NEW;
      } else {
        count = control & COUNT_MASK_OLD;

        if ((control & WIDE_COUNT_OLD) !== 0) {
          count = (count << BYTE_BITS) | (data[at] ?? 0);
          at += 1;
        }

        op = toNewOp(control & OP_MASK_OLD);

        if ((control & OP_MASK_OLD) === OP_ROW_SKIP_OLD) {
          advance = count;
          break;
        }
      }

      if (count <= 0 || op === ROW_SKIP) {
        break;
      }

      if (op === OP_FILL) {
        const colour = data[at] ?? 0;

        at += 1;

        let step = 0;

        while (step < BLOCK_HEIGHT) {
          pixels.fill(colour, row + step * width + column, row + step * width + column + count);
          step += 1;
        }
      } else if (op === OP_TWO_COLORS) {
        const first = data[at] ?? 0;
        const second = data[at + 1] ?? 0;

        at += 2;

        const pick = [first, second];

        let step = 0;

        while (step < count) {
          const byte = data[at] ?? 0;

          at += 1;

          putColumn(
            pixels,
            row + column + step,
            width,
            pick[(byte >> 7) & 1] ?? 0,
            pick[(byte >> 6) & 1] ?? 0,
            pick[(byte >> 5) & 1] ?? 0,
            pick[(byte >> 4) & 1] ?? 0,
          );

          if (step + 1 < count) {
            putColumn(
              pixels,
              row + column + step + 1,
              width,
              pick[(byte >> 3) & 1] ?? 0,
              pick[(byte >> 2) & 1] ?? 0,
              pick[(byte >> 1) & 1] ?? 0,
              pick[byte & 1] ?? 0,
            );
          }

          step += 2;
        }
      } else if (op === OP_FOUR_COLORS) {
        const pick = data.subarray(at, at + 4);

        at += 4;

        let step = 0;

        while (step < count) {
          const byte = data[at + step] ?? 0;

          putColumn(
            pixels,
            row + column + step,
            width,
            pick[byte >> 6] ?? 0,
            pick[(byte >> 4) & 3] ?? 0,
            pick[(byte >> 2) & 3] ?? 0,
            pick[byte & 3] ?? 0,
          );

          step += 1;
        }

        at += count;
      } else if (op === OP_SIXTEEN_COLORS) {
        const pick = data.subarray(at, at + 16);

        at += 16;

        let step = 0;

        while (step < count) {
          const first = data[at + 2 * step] ?? 0;
          const second = data[at + 2 * step + 1] ?? 0;

          putColumn(
            pixels,
            row + column + step,
            width,
            pick[first >> 4] ?? 0,
            pick[first & 15] ?? 0,
            pick[second >> 4] ?? 0,
            pick[second & 15] ?? 0,
          );

          step += 1;
        }

        at += 2 * count;
      } else if (op === OP_RAW) {
        let step = 0;

        while (step < BLOCK_HEIGHT) {
          pixels.set(data.subarray(at, at + count), row + step * width + column);
          at += count;
          step += 1;
        }
      }

      column += count;
      left -= count;
    }

    blockRow += advance;
    rowsLeft -= advance;
  }

  return { pixels, end: at };
};

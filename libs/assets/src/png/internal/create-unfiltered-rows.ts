import { size } from 'lodash-es';
import { BYTE_MASK } from '@krkhn/common';
import { FILTER_AVERAGE, FILTER_PAETH, FILTER_SUB, FILTER_UP } from '../consts';

const toPaeth = (left: number, up: number, corner: number): number => {
  const guess = left + up - corner;
  const toLeft = Math.abs(guess - left);
  const toUp = Math.abs(guess - up);
  const toCorner = Math.abs(guess - corner);

  return toLeft <= toUp && toLeft <= toCorner ? left : toUp <= toCorner ? up : corner;
};

const toPrediction = (filter: number, left: number, up: number, corner: number): number => {
  if (filter === FILTER_SUB) {
    return left;
  }

  if (filter === FILTER_UP) {
    return up;
  }

  if (filter === FILTER_AVERAGE) {
    return (left + up) >> 1;
  }

  if (filter === FILTER_PAETH) {
    return toPaeth(left, up, corner);
  }

  return 0;
};

// style: measured
export const createUnfilteredRows = (
  stream: Uint8Array,
  bytesPerRow: number,
  height: number,
): Uint8Array | undefined => {
  if (size(stream) < (bytesPerRow + 1) * height) {
    return undefined;
  }

  const rows = new Uint8Array(bytesPerRow * height);
  let row = 0;

  while (row < height) {
    const filter = stream[row * (bytesPerRow + 1)] ?? 0;
    const from = row * (bytesPerRow + 1) + 1;
    const into = row * bytesPerRow;
    const above = into - bytesPerRow;
    let at = 0;

    while (at < bytesPerRow) {
      const left = at > 0 ? (rows[into + at - 1] ?? 0) : 0;
      const up = row > 0 ? (rows[above + at] ?? 0) : 0;
      const corner = row > 0 && at > 0 ? (rows[above + at - 1] ?? 0) : 0;

      rows[into + at] =
        ((stream[from + at] ?? 0) + toPrediction(filter, left, up, corner)) & BYTE_MASK;
      at += 1;
    }

    row += 1;
  }

  return rows;
};

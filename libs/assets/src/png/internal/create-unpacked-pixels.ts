import { ceil, flatMap, map, range } from 'lodash-es';
import { match } from 'ts-pattern';
import { BIT_DEPTH_8, BYTE_BITS } from '../consts';
import { getByte } from '@krkhn/common';

const toBitsMask = (bitDepth: number): number => (1 << bitDepth) - 1;

const toRowPixels = (
  rows: Uint8Array,
  row: number,
  width: number,
  bytesPerRow: number,
  bitDepth: number,
): readonly number[] =>
  map(
    range(width),
    (column) =>
      (getByte(rows, row * bytesPerRow + Math.trunc((column * bitDepth) / BYTE_BITS)) >>
        (BYTE_BITS - bitDepth - ((column * bitDepth) % BYTE_BITS))) &
      toBitsMask(bitDepth),
  );

export const createUnpackedPixels = (
  rows: Uint8Array,
  width: number,
  height: number,
  bitDepth: number,
): Uint8Array =>
  match(bitDepth === BIT_DEPTH_8)
    .with(true, () => rows)
    .otherwise(
      () =>
        new Uint8Array(
          flatMap(range(height), (row) =>
            toRowPixels(rows, row, width, ceil((width * bitDepth) / BYTE_BITS), bitDepth),
          ),
        ),
    );

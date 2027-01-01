import { map, range } from 'lodash-es';
import { createFilledBytes, createJoinedBytes, patchBytes, toBytesFromWord } from '@krkhn/common';
import {
  PICTURE_DEPTH,
  PICTURE_ENCODING_RLE,
  PICTURE_HEADER_SIZE,
  PICTURE_MAGIC,
  PICTURE_PALETTE_MARKER,
  PICTURE_PLANES,
  PICTURE_PLANES_OFFSET,
  PICTURE_STRIDE_OFFSET,
  PICTURE_VERSION,
} from '../consts';
import type { Picture } from '../types/picture';

export const REFERENCE_WIDTH = 4;
export const REFERENCE_HEIGHT = 3;

export const REFERENCE_PIXELS = new Uint8Array([7, 7, 7, 7, 1, 2, 3, 4, 200, 5, 5, 5]);

export const REFERENCE_STREAM = new Uint8Array([
  0xc4, 0x07, 0x01, 0x02, 0x03, 0x04, 0xc1, 0xc8, 0xc3, 0x05,
]);

export const createReferenceColors = () =>
  map(range(256), (index) => ({ red: index, green: 255 - index, blue: (index * 2) % 256 }));

export const createReferenceColorBytes = (): Uint8Array =>
  createJoinedBytes(
    map(createReferenceColors(), (color) => new Uint8Array([color.red, color.green, color.blue])),
  );

export const createReferenceHeader = (width: number, height: number): Uint8Array =>
  createJoinedBytes([
    new Uint8Array([PICTURE_MAGIC, PICTURE_VERSION, PICTURE_ENCODING_RLE, PICTURE_DEPTH]),
    toBytesFromWord(0),
    toBytesFromWord(0),
    toBytesFromWord(width - 1),
    toBytesFromWord(height - 1),
    createFilledBytes(PICTURE_HEADER_SIZE - 12, 0),
  ]);

export const createReferencePictureBytes = (): Uint8Array =>
  createJoinedBytes([
    patchBytes(
      patchBytes(
        createReferenceHeader(REFERENCE_WIDTH, REFERENCE_HEIGHT),
        PICTURE_PLANES_OFFSET,
        new Uint8Array([PICTURE_PLANES]),
      ),
      PICTURE_STRIDE_OFFSET,
      toBytesFromWord(REFERENCE_WIDTH),
    ),
    REFERENCE_STREAM,
    new Uint8Array([PICTURE_PALETTE_MARKER]),
    createReferenceColorBytes(),
  ]);

export const EMPTY_PICTURE: Picture = {
  header: new Uint8Array(PICTURE_HEADER_SIZE),
  width: 0,
  height: 0,
  pixels: new Uint8Array([]),
  colors: [],
};

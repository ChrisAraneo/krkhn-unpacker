import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { sliceBytes, toTextFromBytes } from '@krkhn/common';
import { readRawSectorBytes } from './read-raw-sector-bytes';
import {
  CHILD_SECTOR,
  RAW_SIZE,
  RAW_USER_OFFSET,
  createRawReferenceImage,
  createReferenceRead,
} from './reference-image.testutil';

const LAYOUT = { rawSize: RAW_SIZE, userOffset: RAW_USER_OFFSET };
const read = createReferenceRead(createRawReferenceImage());

describe('readRawSectorBytes', () => {
  it('should skip the header of a raw sector', () => {
    expect(toTextFromBytes(readRawSectorBytes(read, LAYOUT, CHILD_SECTOR, 2))).toBe('xy');
  });

  it('should return the given number of bytes', () => {
    expect(size(readRawSectorBytes(read, LAYOUT, CHILD_SECTOR, 2))).toBe(2);
  });

  it('should read bytes from more than one sector', () => {
    expect(size(readRawSectorBytes(read, LAYOUT, 16, 2049))).toBe(2049);
  });

  it('should skip the error-correction bytes between two sectors', () => {
    expect(
      toTextFromBytes(sliceBytes(readRawSectorBytes(read, LAYOUT, 17, 2048 + 3), 2048, 3)),
    ).toBe('abc');
  });

  it('should return an empty byte array when the count is 0', () => {
    expect(size(readRawSectorBytes(read, LAYOUT, CHILD_SECTOR, 0))).toBe(0);
  });
});

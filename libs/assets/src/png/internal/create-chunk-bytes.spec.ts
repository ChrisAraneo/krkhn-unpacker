import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { getBigDoubleWord, matchBytes, sliceBytes, toTextFromBytes } from '@krkhn/common';
import { createChunkBytes } from './create-chunk-bytes';

const END = createChunkBytes('IEND', new Uint8Array());

const CHUNK = createChunkBytes('IDAT', new Uint8Array([1, 2, 3]));

describe('createChunkBytes', () => {
  it('should write the data length at the start', () => {
    expect(getBigDoubleWord(CHUNK, 0)).toBe(3);
  });

  it('should write the chunk type after the length', () => {
    expect(toTextFromBytes(sliceBytes(CHUNK, 4, 4))).toBe('IDAT');
  });

  it('should write the data after the chunk type', () => {
    expect(matchBytes(sliceBytes(CHUNK, 8, 3), new Uint8Array([1, 2, 3]))).toBe(true);
  });

  it('should add a four-byte checksum at the end', () => {
    expect(size(CHUNK)).toBe(4 + 4 + 3 + 4);
  });

  it('should return the exact bytes of an IEND chunk', () => {
    expect(
      matchBytes(
        END,
        new Uint8Array([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]),
      ),
    ).toBe(true);
  });
});

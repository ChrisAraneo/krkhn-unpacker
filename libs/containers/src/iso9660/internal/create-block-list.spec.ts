import { map, size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { createFilledBytes } from '@krkhn/common';
import { createBlockList } from './create-block-list';

describe('createBlockList', () => {
  it('should return one block for 2048 bytes', () => {
    expect(size(createBlockList(createFilledBytes(2048, 0)))).toBe(1);
  });

  it('should split 4096 bytes into two blocks', () => {
    expect(map(createBlockList(createFilledBytes(4096, 0)), (block) => size(block))).toEqual([
      2048, 2048,
    ]);
  });

  it('should not pad the last block', () => {
    expect(map(createBlockList(createFilledBytes(2050, 0)), (block) => size(block))).toEqual([
      2048, 2,
    ]);
  });

  it('should return an empty array when the byte array is empty', () => {
    expect(size(createBlockList(new Uint8Array([])))).toBe(0);
  });
});

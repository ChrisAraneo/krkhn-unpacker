import { map, range } from 'lodash-es';
import { match } from 'ts-pattern';
import { describe, expect, it } from 'vitest';

import { countSpriteFrames } from './count-sprite-frames';

const createOffsets = (used: number): number[] =>
  map(range(1024), (index) =>
    match(index < used)
      .with(true, () => 0x1000 + index)
      .otherwise(() => 0),
  );

describe('countSpriteFrames', () => {
  it('should count the entries that are not 0', () => {
    expect(countSpriteFrames(createOffsets(3))).toBe(3);
  });

  it('should return 1 when there is one frame', () => {
    expect(countSpriteFrames(createOffsets(1))).toBe(1);
  });

  it('should stop at the first entry that is 0', () => {
    expect(countSpriteFrames([0x1000, 0x1010, 0, 0x1020, ...map(range(1020), () => 0)])).toBe(2);
  });

  it('should not count the last entry of the table', () => {
    expect(countSpriteFrames(map(range(1024), () => 0x1000))).toBe(1023);
  });
});

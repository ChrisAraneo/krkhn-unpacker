import { describe, expect, it } from 'vitest';

import { createJoinedBytes, toBytesFromDoubleWord } from '@krkhn/common';
import { readGameOptions } from './read-game-options';
import { REFERENCE_OPTIONS, REFERENCE_OPTIONS_BYTES } from './internal/reference-options.testutil';

describe('readGameOptions', () => {
  it('should read all options', () => {
    expect(readGameOptions(REFERENCE_OPTIONS_BYTES, 0)).toEqual(REFERENCE_OPTIONS);
  });

  it('should read the brightness as a signed byte', () => {
    expect(
      readGameOptions(new Uint8Array([...REFERENCE_OPTIONS_BYTES.subarray(0, 26), 0xc0]), 0)
        .brightness,
    ).toBe(-64);
  });

  it('should read the scroll speed and the mouse speed as single bytes', () => {
    expect([
      readGameOptions(REFERENCE_OPTIONS_BYTES, 0).scrollSpeed,
      readGameOptions(REFERENCE_OPTIONS_BYTES, 0).mouseSpeed,
    ]).toEqual([8, 8]);
  });

  it('should read from the given offset', () => {
    expect(
      readGameOptions(createJoinedBytes([toBytesFromDoubleWord(0), REFERENCE_OPTIONS_BYTES]), 4),
    ).toEqual(REFERENCE_OPTIONS);
  });
});

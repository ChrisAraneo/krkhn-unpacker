import { describe, expect, it } from 'vitest';

import { toSignedDoubleWord } from './to-signed-double-word';

describe('toSignedDoubleWord', () => {
  it('should not change a small positive number', () => {
    expect(toSignedDoubleWord(1299)).toBe(1299);
  });

  it('should convert 0xffffffff to -1', () => {
    expect(toSignedDoubleWord(0xffffffff)).toBe(-1);
  });

  it('should not change 0', () => {
    expect(toSignedDoubleWord(0)).toBe(0);
  });
});

import { describe, expect, it } from 'vitest';

import { toSignedWord } from './to-signed-word';

describe('toSignedWord', () => {
  it('should not change a small positive number', () => {
    expect(toSignedWord(0x0193)).toBe(403);
  });

  it('should convert 0xffff to -1', () => {
    expect(toSignedWord(0xffff)).toBe(-1);
  });

  it('should convert 0x8000 to -32768', () => {
    expect(toSignedWord(0x8000)).toBe(-32768);
  });

  it('should not change 0', () => {
    expect(toSignedWord(0)).toBe(0);
  });
});

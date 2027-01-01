import { describe, expect, it } from 'vitest';

import { toNormalizedPath } from './to-normalized-path';

describe('toNormalizedPath', () => {
  it('should replace backslashes with forward slashes', () => {
    expect(toNormalizedPath('gfx\\units_a\\one1.s32')).toBe('GFX/UNITS_A/ONE1.S32');
  });

  it('should convert the path to uppercase', () => {
    expect(toNormalizedPath('gfx/map.pal')).toBe('GFX/MAP.PAL');
  });

  it('should not change a normalized path', () => {
    expect(toNormalizedPath('SFX/WRONG.WAV')).toBe('SFX/WRONG.WAV');
  });

  it('should remove the separator at the start', () => {
    expect(toNormalizedPath('\\gfx\\map.pal')).toBe('GFX/MAP.PAL');
  });

  it('should return an empty string when the path is an empty string', () => {
    expect(toNormalizedPath('')).toBe('');
  });
});

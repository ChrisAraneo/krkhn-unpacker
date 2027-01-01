import { describe, expect, it } from 'vitest';

import { toImageTarget } from './to-image-target';

describe('toImageTarget', () => {
  it('should add the image folder to the path', () => {
    expect(toImageTarget('MAPS.RES')).toBe('image/MAPS.RES');
  });

  it('should keep the path inside the image', () => {
    expect(toImageTarget('INSTALL/EXTRA.RES')).toBe('image/INSTALL/EXTRA.RES');
  });

  it('should return different paths for two archives with the same name', () => {
    expect([toImageTarget('EXTRA.RES'), toImageTarget('INSTALL/EXTRA.RES')]).toEqual([
      'image/EXTRA.RES',
      'image/INSTALL/EXTRA.RES',
    ]);
  });

  it('should remove the separator at the start', () => {
    expect(toImageTarget('/MAPS.RES')).toBe('image/MAPS.RES');
  });

  it('should not return the original path', () => {
    expect(toImageTarget('EXTRA.RES')).not.toBe('EXTRA.RES');
  });
});

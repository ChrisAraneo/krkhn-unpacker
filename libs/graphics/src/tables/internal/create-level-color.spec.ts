import { describe, expect, it } from 'vitest';

import { createLevelColor } from './create-level-color';

describe('createLevelColor', () => {
  it('should return black for index 0', () => {
    expect(createLevelColor(0)).toEqual({ red: 0, green: 0, blue: 0 });
  });

  it('should increase blue at every index', () => {
    expect(createLevelColor(1)).toEqual({ red: 0, green: 0, blue: 8 });
  });

  it('should increase green every 32 indexes', () => {
    expect(createLevelColor(32)).toEqual({ red: 0, green: 8, blue: 0 });
  });

  it('should increase red every 1024 indexes', () => {
    expect(createLevelColor(1024)).toEqual({ red: 8, green: 0, blue: 0 });
  });

  it('should return the brightest color for the last index', () => {
    expect(createLevelColor(32767)).toEqual({ red: 248, green: 248, blue: 248 });
  });
});

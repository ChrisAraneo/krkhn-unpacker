import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { getByte } from '@krkhn/common';
import { createTableEntries } from './create-table-entries';

const COLORS = [
  { red: 0, green: 0, blue: 0 },
  { red: 255, green: 255, blue: 255 },
  { red: 255, green: 0, blue: 0 },
];

describe('createTableEntries', () => {
  it('should return 32768 entries', () => {
    expect(size(createTableEntries(COLORS))).toBe(32768);
  });

  it('should map black to the black color of the palette', () => {
    expect(getByte(createTableEntries(COLORS), 0)).toBe(0);
  });

  it('should map the brightest color to the white color of the palette', () => {
    expect(getByte(createTableEntries(COLORS), 32767)).toBe(1);
  });

  it('should map red to the red color of the palette', () => {
    expect(getByte(createTableEntries(COLORS), 31 * 1024)).toBe(2);
  });
});

import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { getByte } from '@krkhn/common';
import { createColorTable } from './create-color-table';
import { getTableColor } from './get-table-color';
import { createReferencePalette } from './internal/reference-table.testutil';

describe('createColorTable', () => {
  it('should return 32768 entries', () => {
    expect(size(createColorTable(createReferencePalette()).entries)).toBe(32768);
  });

  it('should map black to the black color of the palette', () => {
    expect(
      getTableColor(createColorTable(createReferencePalette()), { red: 0, green: 0, blue: 0 }),
    ).toBe(0);
  });

  it('should map white to the white color of the palette', () => {
    expect(
      getTableColor(createColorTable(createReferencePalette()), {
        red: 255,
        green: 255,
        blue: 255,
      }),
    ).toBe(1);
  });

  it('should map a color to the nearest color of the palette', () => {
    expect(
      getTableColor(createColorTable(createReferencePalette()), { red: 200, green: 16, blue: 16 }),
    ).toBe(2);
  });

  it('should return an index that exists in the palette', () => {
    expect(getByte(createColorTable(createReferencePalette()).entries, 16644) < 3).toBe(true);
  });
});

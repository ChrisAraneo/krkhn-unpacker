import { describe, expect, it } from 'vitest';

import { findNearestColor } from './find-nearest-color';
import { REFERENCE_COLORS } from './internal/reference-table.testutil';

describe('findNearestColor', () => {
  it('should return the index of an equal color', () => {
    expect(findNearestColor(REFERENCE_COLORS, { red: 255, green: 0, blue: 0 })).toBe(2);
  });

  it('should return the index of the nearest color when no color is equal', () => {
    expect(findNearestColor(REFERENCE_COLORS, { red: 200, green: 20, blue: 20 })).toBe(2);
  });

  it('should return the higher index when two colors have the same distance', () => {
    expect(
      findNearestColor(
        [
          { red: 10, green: 10, blue: 10 },
          { red: 10, green: 10, blue: 10 },
        ],
        { red: 0, green: 0, blue: 0 },
      ),
    ).toBe(1);
  });

  it('should prefer three small differences to one large difference', () => {
    expect(
      findNearestColor(
        [
          { red: 0, green: 0, blue: 90 },
          { red: 30, green: 30, blue: 30 },
        ],
        { red: 0, green: 0, blue: 0 },
      ),
    ).toBe(1);
  });

  it('should return 0 when the palette is empty', () => {
    expect(findNearestColor([], { red: 1, green: 2, blue: 3 })).toBe(0);
  });
});

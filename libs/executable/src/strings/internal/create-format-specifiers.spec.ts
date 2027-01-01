import { describe, expect, it } from 'vitest';

import { createFormatSpecifiers } from './create-format-specifiers';

describe('createFormatSpecifiers', () => {
  it('should return an empty array when the text has no format specifiers', () => {
    expect(createFormatSpecifiers('Ala ma kota')).toEqual([]);
  });

  it('should return a format specifier with one letter', () => {
    expect(createFormatSpecifiers('Masz %d sztuk złota')).toEqual(['d']);
  });

  it('should return a format specifier with flags and width', () => {
    expect(createFormatSpecifiers('__memfree: %s#%d#%s: 0x%08x')).toEqual(['s', 'd', 's', '08x']);
  });

  it('should return equal format specifiers for equal texts', () => {
    expect(createFormatSpecifiers('%s - %d')).toEqual(createFormatSpecifiers('%s - %d'));
  });
});

import { describe, expect, it } from 'vitest';

import { formatHexText } from './format-hex-text';

describe('formatHexText', () => {
  it('should format a byte as two hexadecimal digits', () => {
    expect(formatHexText(0x62, 2)).toBe('62');
  });

  it('should add zeros at the start when the value is too short', () => {
    expect(formatHexText(0x48, 4)).toBe('0048');
  });

  it('should format 0 as 00', () => {
    expect(formatHexText(0, 2)).toBe('00');
  });

  it('should not cut a value that is longer than the width', () => {
    expect(formatHexText(0x12345, 4)).toBe('12345');
  });
});

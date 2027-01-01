import { describe, expect, it } from 'vitest';

import { toPlainLines } from './to-plain-lines';

describe('toPlainLines', () => {
  it('should not change text without line breaks', () => {
    expect(toPlainLines('Zamek')).toBe('Zamek');
  });

  it('should replace CRLF with LF', () => {
    expect(toPlainLines('a\r\nb')).toBe('a\nb');
  });

  it('should replace CR with LF', () => {
    expect(toPlainLines('a\rb')).toBe('a\nb');
  });

  it('should replace every CRLF in the text', () => {
    expect(toPlainLines('a\r\nb\r\nc')).toBe('a\nb\nc');
  });

  it('should not change LF', () => {
    expect(toPlainLines('a\nb')).toBe('a\nb');
  });
});

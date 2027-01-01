import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toMazoviaFromText } from './to-mazovia-from-text';
import { toTextFromMazovia } from './to-text-from-mazovia';

describe('toMazoviaFromText', () => {
  it('should convert ASCII text to bytes', () => {
    expect(toMazoviaFromText('Zamek')).toEqual(new Uint8Array([0x5a, 0x61, 0x6d, 0x65, 0x6b]));
  });

  it('should convert Polish letters to bytes', () => {
    expect(toMazoviaFromText('ąćęłńóśźż')).toEqual(
      new Uint8Array([0x86, 0x8d, 0x91, 0x92, 0xa4, 0xa2, 0x9e, 0xa6, 0xa7]),
    );
  });

  it('should return bytes that convert back to the text without unsupported characters', () => {
    expect(toTextFromMazovia(toMazoviaFromText('Zamek Krzyżacki — ĄĆĘŁŃÓŚŹŻ'))).toBe(
      'Zamek Krzyżacki  ĄĆĘŁŃÓŚŹŻ',
    );
  });

  it('should convert a space and a non-breaking space to different bytes', () => {
    expect([toMazoviaFromText(' '), toMazoviaFromText(String.fromCharCode(0xa0))]).toEqual([
      new Uint8Array([0x20]),
      new Uint8Array([0xff]),
    ]);
  });

  it('should skip a character that is not in the code page', () => {
    expect(toMazoviaFromText('a—b')).toEqual(new Uint8Array([0x61, 0x62]));
  });

  it('should convert a newline to one byte', () => {
    expect(toMazoviaFromText('a\nb')).toEqual(new Uint8Array([0x61, 0x0a, 0x62]));
  });

  it('should return an empty byte array when the text is an empty string', () => {
    expect(size(toMazoviaFromText(''))).toBe(0);
  });
});

import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toTextFromMazovia } from './to-text-from-mazovia';

describe('toTextFromMazovia', () => {
  it('should convert ASCII bytes to text', () => {
    expect(toTextFromMazovia(new Uint8Array([0x5a, 0x61, 0x6d, 0x65, 0x6b]))).toBe('Zamek');
  });

  it('should convert bytes to lowercase Polish letters', () => {
    expect(
      toTextFromMazovia(new Uint8Array([0x86, 0x8d, 0x91, 0x92, 0xa4, 0xa2, 0x9e, 0xa6, 0xa7])),
    ).toBe('ąćęłńóśźż');
  });

  it('should convert bytes to uppercase Polish letters', () => {
    expect(
      toTextFromMazovia(new Uint8Array([0x8f, 0x95, 0x90, 0x9c, 0xa5, 0xa3, 0x98, 0xa0, 0xa1])),
    ).toBe('ĄĆĘŁŃÓŚŹŻ');
  });

  it('should convert a newline byte to one character', () => {
    expect(size(toTextFromMazovia(new Uint8Array([0x61, 0x0a, 0x62])))).toBe(3);
  });

  it('should return one character for each byte', () => {
    expect(size(toTextFromMazovia(new Uint8Array([0x00, 0x7f, 0xb0, 0xff])))).toBe(4);
  });

  it('should return an empty string when the byte array is empty', () => {
    expect(toTextFromMazovia(new Uint8Array([]))).toBe('');
  });
});

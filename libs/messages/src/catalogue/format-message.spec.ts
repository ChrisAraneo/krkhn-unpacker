import { describe, expect, it } from 'vitest';

import { formatMessage } from './format-message';

describe('formatMessage', () => {
  it('should replace a placeholder with its value', () => {
    expect(formatMessage('Unpacking {game}', { game: 'D:\game' })).toBe('Unpacking D:\game');
  });

  it('should replace a placeholder with a number', () => {
    expect(formatMessage('{entries} entries', { entries: 801 })).toBe('801 entries');
  });

  it('should replace all placeholders', () => {
    expect(
      formatMessage('{name}: {changed} of {entries} changed', {
        name: 'DATA.RES',
        changed: 2,
        entries: 801,
      }),
    ).toBe('DATA.RES: 2 of 801 changed');
  });

  it('should keep a placeholder that has no value', () => {
    expect(formatMessage('Unpacking {game}', {})).toBe('Unpacking {game}');
  });

  it('should not change a message without placeholders', () => {
    expect(formatMessage('Nothing was done.', { game: 'D:\game' })).toBe('Nothing was done.');
  });

  it('should not replace a placeholder inside a value', () => {
    expect(formatMessage('{path} is empty', { path: '{path}' })).toBe('{path} is empty');
  });
});

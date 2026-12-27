import { describe, expect, it } from 'vitest';

import { formatErrorMessage } from './format-error-message';

describe('formatErrorMessage', () => {
  it('should return the message of an Error object', () => {
    expect(formatErrorMessage(new Error('not an llrs archive'))).toBe('not an llrs archive');
  });

  it('should return the string when the error is a string', () => {
    expect(formatErrorMessage('file is missing')).toBe('file is missing');
  });

  it('should return Unknown error when the error is a plain object', () => {
    expect(formatErrorMessage({ code: 5 })).toBe('Unknown error');
  });

  it('should return Unknown error when the error is undefined', () => {
    expect(formatErrorMessage(undefined)).toBe('Unknown error');
  });
});

import { describe, expect, it } from 'vitest';

import { toTextFromUtf8 } from '@krkhn/common';
import { createJsonBytes } from './create-json-bytes';

describe('createJsonBytes', () => {
  it('should return the value as indented JSON bytes', () => {
    expect(toTextFromUtf8(createJsonBytes({ season: 2 }))).toBe('{\n  "season": 2\n}\n');
  });

  it('should encode Polish letters as UTF-8', () => {
    expect(toTextFromUtf8(createJsonBytes({ text: 'gęślą' }))).toContain('gęślą');
  });
});

import { endsWith } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { toJsonText } from './to-json-text';

describe('toJsonText', () => {
  it('should return indented JSON', () => {
    expect(toJsonText({ season: 1 })).toBe('{\n  "season": 1\n}\n');
  });

  it('should end with a newline', () => {
    expect(endsWith(toJsonText([1, 2]), '\n')).toBe(true);
  });

  it('should not escape Polish letters', () => {
    expect(toJsonText({ text: 'Zażółć' })).toContain('Zażółć');
  });
});

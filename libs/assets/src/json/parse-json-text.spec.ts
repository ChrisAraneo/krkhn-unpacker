import { describe, expect, it } from 'vitest';

import { parseJsonText } from './parse-json-text';
import { toJsonText } from './to-json-text';

describe('parseJsonText', () => {
  it('should parse text from toJsonText back to an equal value', () => {
    expect(parseJsonText(toJsonText({ season: 1, tiles: [1, 2] }))).toEqual({
      season: 1,
      tiles: [1, 2],
    });
  });

  it('should return undefined when the text is not valid JSON', () => {
    expect(parseJsonText('{ "season": }')).toBeUndefined();
  });

  it('should return undefined when the text is an empty string', () => {
    expect(parseJsonText('')).toBeUndefined();
  });
});

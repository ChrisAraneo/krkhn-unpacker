import { describe, expect, it } from 'vitest';

import { toUtf8Bytes } from '@krkhn/common';
import { createJsonBytes } from './create-json-bytes';
import { parseJsonBytes } from './parse-json-bytes';

describe('parseJsonBytes', () => {
  it('should parse bytes from createJsonBytes back to an equal value', () => {
    expect(parseJsonBytes(createJsonBytes({ text: 'jaźń', tiles: [3] }))).toEqual({
      text: 'jaźń',
      tiles: [3],
    });
  });

  it('should return undefined when the bytes are not valid JSON', () => {
    expect(parseJsonBytes(toUtf8Bytes('\u0000\u0001'))).toBeUndefined();
  });
});

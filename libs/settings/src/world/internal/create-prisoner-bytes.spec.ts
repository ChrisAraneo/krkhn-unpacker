import { describe, expect, it } from 'vitest';

import { createPrisonerBytes } from './create-prisoner-bytes';
import { readPrisoner } from './read-prisoner';

describe('createPrisonerBytes', () => {
  it('should return six bytes', () => {
    expect(createPrisonerBytes({ type: 0x21, owner: 2, x: 10, y: 20 })).toEqual(
      new Uint8Array([0x21, 0x02, 0x0a, 0x00, 0x14, 0x00]),
    );
  });

  it('should write type -1 as 0xff', () => {
    expect(createPrisonerBytes({ type: -1, owner: 0, x: 0, y: 0 })).toEqual(
      new Uint8Array([0xff, 0x00, 0x00, 0x00, 0x00, 0x00]),
    );
  });

  it('should return bytes that parse back to the same prisoner', () => {
    expect(readPrisoner(createPrisonerBytes({ type: 0x22, owner: 4, x: -1, y: 99 }), 0)).toEqual({
      type: 0x22,
      owner: 4,
      x: -1,
      y: 99,
    });
  });
});

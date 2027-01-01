import { describe, expect, it } from 'vitest';

import { readPortState } from './read-port-state';
import { REFERENCE_PORT, createReferenceWorld } from './internal/reference-world.testutil';

describe('readPortState', () => {
  it('should read all fields of the port', () => {
    expect(readPortState(createReferenceWorld())).toEqual(REFERENCE_PORT);
  });

  it('should return 0 for x when all bytes are 0', () => {
    expect(readPortState(new Uint8Array(0x8f29e)).x).toBe(0);
  });
});

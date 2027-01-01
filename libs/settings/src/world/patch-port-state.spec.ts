import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { patchPortState } from './patch-port-state';
import { readPortState } from './read-port-state';
import { REFERENCE_PORT, createReferenceWorld } from './internal/reference-world.testutil';

const WORLD = createReferenceWorld();

describe('patchPortState', () => {
  it('should not change the world when the port is not changed', () => {
    expect(matchBytes(patchPortState(WORLD, readPortState(WORLD)), WORLD)).toBe(true);
  });

  it('should write -1 to x when there is no port', () => {
    expect(readPortState(patchPortState(WORLD, { ...REFERENCE_PORT, x: -1 })).x).toBe(-1);
  });

  it('should write 0 to shipPresent when there is no ship', () => {
    expect(
      readPortState(patchPortState(WORLD, { ...REFERENCE_PORT, shipPresent: 0 })).shipPresent,
    ).toBe(0);
  });
});

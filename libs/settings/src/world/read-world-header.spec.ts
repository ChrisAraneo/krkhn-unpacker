import { describe, expect, it } from 'vitest';

import { readWorldHeader } from './read-world-header';
import { REFERENCE_HEADER, createReferenceWorld } from './internal/reference-world.testutil';

const WORLD = createReferenceWorld();

describe('readWorldHeader', () => {
  it('should read all fields of the header', () => {
    expect(readWorldHeader(WORLD)).toEqual(REFERENCE_HEADER);
  });

  it('should return mission -1 when the game is not a campaign', () => {
    expect(readWorldHeader(WORLD).mission).toBe(-1);
  });

  it('should read the turn as a word', () => {
    expect(readWorldHeader(WORLD).turn).toBe(42);
  });

  it('should return 0 for the turn when all bytes are 0', () => {
    expect(readWorldHeader(new Uint8Array(0x8f29e)).turn).toBe(0);
  });
});

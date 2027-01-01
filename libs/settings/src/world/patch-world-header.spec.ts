import { describe, expect, it } from 'vitest';

import { matchBytes } from '@krkhn/common';
import { patchWorldHeader } from './patch-world-header';
import { readWorldHeader } from './read-world-header';
import { REFERENCE_HEADER, createReferenceWorld } from './internal/reference-world.testutil';

const WORLD = createReferenceWorld();

describe('patchWorldHeader', () => {
  it('should not change the world when the header is not changed', () => {
    expect(matchBytes(patchWorldHeader(WORLD, readWorldHeader(WORLD)), WORLD)).toBe(true);
  });

  it('should write a changed turn', () => {
    expect(readWorldHeader(patchWorldHeader(WORLD, { ...REFERENCE_HEADER, turn: 99 })).turn).toBe(
      99,
    );
  });

  it('should write a changed mission', () => {
    expect(
      readWorldHeader(patchWorldHeader(WORLD, { ...REFERENCE_HEADER, mission: 9 })).mission,
    ).toBe(9);
  });

  it('should not change the bytes before the header', () => {
    expect(
      matchBytes(
        patchWorldHeader(WORLD, { ...REFERENCE_HEADER, turn: 99 }).subarray(0, 0x222e0),
        WORLD.subarray(0, 0x222e0),
      ),
    ).toBe(true);
  });
});

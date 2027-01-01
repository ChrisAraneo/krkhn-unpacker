import { describe, expect, it } from 'vitest';

import { createSizedBytes, toBytesFromText } from '@krkhn/common';
import { SAVE_NAME_SIZE } from './consts';
import { getSaveName } from './get-save-name';
import { REFERENCE_NAME_BYTES, REFERENCE_SAVE_NAME } from './internal/reference-save.testutil';

const WORLD = new Uint8Array();

describe('getSaveName', () => {
  it('should return the name before the null terminator', () => {
    expect(getSaveName({ name: new Uint8Array(REFERENCE_NAME_BYTES), world: WORLD })).toBe(
      REFERENCE_SAVE_NAME,
    );
  });

  it('should return all 16 characters when there is no null terminator', () => {
    expect(
      getSaveName({
        name: createSizedBytes(toBytesFromText('szesnascie-znakow'), SAVE_NAME_SIZE),
        world: WORLD,
      }),
    ).toBe('szesnascie-znako');
  });

  it('should return an empty string when all name bytes are 0', () => {
    expect(getSaveName({ name: new Uint8Array(SAVE_NAME_SIZE), world: WORLD })).toBe('');
  });
});

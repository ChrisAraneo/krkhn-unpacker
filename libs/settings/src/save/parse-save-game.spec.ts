import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { SAVE_NAME_SIZE, SAVE_SIZE, WORLD_SIZE } from './consts';
import { parseSaveGame } from './parse-save-game';
import { REFERENCE_NAME_BYTES, createReferenceSaveBytes } from './internal/reference-save.testutil';

const SAVE = parseSaveGame(createReferenceSaveBytes());

describe('parseSaveGame', () => {
  it('should return the 16 name bytes unchanged', () => {
    expect(SAVE?.name).toEqual(new Uint8Array(REFERENCE_NAME_BYTES));
  });

  it('should return a world of WORLD_SIZE bytes', () => {
    expect(size(SAVE?.world ?? [])).toBe(WORLD_SIZE);
  });

  it('should return undefined when the file is one byte too short', () => {
    expect(parseSaveGame(new Uint8Array(SAVE_SIZE - 1))).toBeUndefined();
  });

  it('should return undefined when the file is empty', () => {
    expect(parseSaveGame(new Uint8Array([]))).toBeUndefined();
  });

  it('should have a save size equal to the name size plus the world size', () => {
    expect(SAVE_NAME_SIZE + WORLD_SIZE).toBe(SAVE_SIZE);
  });
});

import { size } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import { SAVE_NAME_SIZE, WORLD_SIZE } from './consts';
import { createSaveGame } from './create-save-game';
import { getSaveName } from './get-save-name';

const SAVE = createSaveGame('nowa gra', new Uint8Array([1, 2, 3]));

describe('createSaveGame', () => {
  it('should return a name of SAVE_NAME_SIZE bytes', () => {
    expect(size(SAVE.name)).toBe(SAVE_NAME_SIZE);
  });

  it('should return a world of WORLD_SIZE bytes', () => {
    expect(size(SAVE.world)).toBe(WORLD_SIZE);
  });

  it('should write the given name', () => {
    expect(getSaveName(SAVE)).toBe('nowa gra');
  });

  it('should fill the bytes after the name with 0', () => {
    expect(SAVE.name[9]).toBe(0);
  });

  it('should cut a name that is too long', () => {
    expect(getSaveName(createSaveGame('nazwa ktora jest zbyt dluga', new Uint8Array()))).toBe(
      'nazwa ktora jest',
    );
  });
});

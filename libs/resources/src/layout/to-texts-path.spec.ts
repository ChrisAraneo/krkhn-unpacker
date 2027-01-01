import { describe, expect, it } from 'vitest';

import { toTextsPath } from './to-texts-path';

describe('toTextsPath', () => {
  it('should return the path of the texts file in the executable folder', () => {
    expect(toTextsPath('GAME.EXE')).toBe('executable/GAME.EXE.texts.json');
  });

  it('should return a different path for each executable', () => {
    expect([toTextsPath('DOS4GW.EXE'), toTextsPath('SETUP.EXE')]).toEqual([
      'executable/DOS4GW.EXE.texts.json',
      'executable/SETUP.EXE.texts.json',
    ]);
  });

  it('should keep the folders of the executable', () => {
    expect(toTextsPath('BIN/TOOL.EXE')).toBe('executable/BIN/TOOL.EXE.texts.json');
  });
});

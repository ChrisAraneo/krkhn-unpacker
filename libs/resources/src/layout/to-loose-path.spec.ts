import { describe, expect, it } from 'vitest';

import { toLoosePath } from './to-loose-path';

describe('toLoosePath', () => {
  it('should add the loose folder to the path', () => {
    expect(toLoosePath('GAME.CFG', '')).toBe('loose/GAME.CFG');
  });

  it('should add the suffix to the path', () => {
    expect(toLoosePath('GAME.CFG', '.json')).toBe('loose/GAME.CFG.json');
  });

  it('should keep the folders of the file', () => {
    expect(toLoosePath('SAVE/0.DAT', '.bin')).toBe('loose/SAVE/0.DAT.bin');
  });

  it('should accept a suffix with two extensions', () => {
    expect(toLoosePath('STRATEG/RULES.DAT', '.symbols.txt')).toBe(
      'loose/STRATEG/RULES.DAT.symbols.txt',
    );
  });
});

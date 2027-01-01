import { describe, expect, it } from 'vitest';

import { toArchivePath } from './to-archive-path';
import { toLoosePath } from './to-loose-path';
import { toOriginalPath } from './to-original-path';

describe('toOriginalPath', () => {
  it('should add the originals folder to an archive path', () => {
    expect(toOriginalPath(toArchivePath('DATA/DATA.RES', 'GFX/WALK.S32', ''))).toBe(
      'originals/archives/DATA/DATA.RES/GFX/WALK.S32',
    );
  });

  it('should add the originals folder to a loose path', () => {
    expect(toOriginalPath(toLoosePath('GAME.EXE', ''))).toBe('originals/loose/GAME.EXE');
  });

  it('should not change the rest of the path', () => {
    expect(toOriginalPath('a/b/c')).toBe('originals/a/b/c');
  });
});

import { describe, expect, it } from 'vitest';

import { startsWith } from 'lodash-es';

import { toArchiveManifestPath } from './to-archive-manifest-path';
import { toArchivePath } from './to-archive-path';

describe('toArchiveManifestPath', () => {
  it('should return the path of archive.json in the archive folder', () => {
    expect(toArchiveManifestPath('DATA/DATA.RES')).toBe('archives/DATA/DATA.RES/archive.json');
  });

  it('should use the same folder as the files of the archive', () => {
    expect(
      startsWith(toArchiveManifestPath('MAPS.RES'), 'archives/MAPS.RES/') &&
        startsWith(toArchivePath('MAPS.RES', 'M1.MAP', ''), 'archives/MAPS.RES/'),
    ).toBe(true);
  });

  it('should return a different path for each archive', () => {
    expect([toArchiveManifestPath('DATA/DATA.RES'), toArchiveManifestPath('DATA.RES')]).toEqual([
      'archives/DATA/DATA.RES/archive.json',
      'archives/DATA.RES/archive.json',
    ]);
  });
});

import { describe, expect, it } from 'vitest';

import { toArchivePath } from './to-archive-path';

describe('toArchivePath', () => {
  it('should return a path in the archive folder', () => {
    expect(toArchivePath('DATA/DATA.RES', 'GFX/MAP.PAL', '')).toBe(
      'archives/DATA/DATA.RES/GFX/MAP.PAL',
    );
  });

  it('should add the suffix to the path', () => {
    expect(toArchivePath('DATA/DATA.RES', 'GFX/MAP.PAL', '.json')).toBe(
      'archives/DATA/DATA.RES/GFX/MAP.PAL.json',
    );
  });

  it('should keep the folders inside the archive', () => {
    expect(toArchivePath('DATA/DATA.RES', 'GFX/GROUP.CHR/PIC_12.GFX', '.png')).toBe(
      'archives/DATA/DATA.RES/GFX/GROUP.CHR/PIC_12.GFX.png',
    );
  });

  it('should return the path for an archive in the root folder', () => {
    expect(toArchivePath('INSTALL.RES', 'SOUND1.WAV', '.wav')).toBe(
      'archives/INSTALL.RES/SOUND1.WAV.wav',
    );
  });

  it('should return different paths for two archives with the same name', () => {
    expect([
      toArchivePath('DATA/DATA.RES', 'GFX/MAP.PAL', '.json'),
      toArchivePath('DATA.RES', 'GFX/MAP.PAL', '.json'),
    ]).toEqual(['archives/DATA/DATA.RES/GFX/MAP.PAL.json', 'archives/DATA.RES/GFX/MAP.PAL.json']);
  });

  it('should accept a suffix that contains a folder', () => {
    expect(toArchivePath('VIDEO.RES', 'INTRO.IS', '.frames/00000.png')).toBe(
      'archives/VIDEO.RES/INTRO.IS.frames/00000.png',
    );
  });
});

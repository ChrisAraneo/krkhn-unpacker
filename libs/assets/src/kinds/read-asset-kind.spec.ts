import { map } from 'lodash-es';
import { describe, expect, it } from 'vitest';

import {
  KIND_ARCHIVE,
  KIND_BATTLE_MAP,
  KIND_COLOR_TABLE,
  KIND_EXECUTABLE,
  KIND_GAME_OPTIONS,
  KIND_INSTALL_CONFIG,
  KIND_MAIN_MAP,
  KIND_PALETTE,
  KIND_PICTURE,
  KIND_PRIORITY_LIST,
  KIND_RAW,
  KIND_RULE_BASE,
  KIND_SAVE_GAME,
  KIND_SOUND,
  KIND_SPRITE_SET,
  KIND_TEXT,
  KIND_VIDEO,
} from './consts';
import { readAssetKind } from './read-asset-kind';

describe('readAssetKind', () => {
  it('should return KIND_SPRITE_SET for .S32 and .SFN files', () => {
    expect(map(['GFX/WALK.S32', 'GFX/BIG.SFN'], readAssetKind)).toEqual([
      KIND_SPRITE_SET,
      KIND_SPRITE_SET,
    ]);
  });

  it('should return KIND_PALETTE for .PAL, .PFN and .COL files', () => {
    expect(map(['A.PAL', 'B.PFN', 'TABLE.COL'], readAssetKind)).toEqual([
      KIND_PALETTE,
      KIND_PALETTE,
      KIND_PALETTE,
    ]);
  });

  it('should return KIND_PICTURE for .PCX and .GFX files', () => {
    expect(map(['TITLE.PCX', 'MENU.GFX'], readAssetKind)).toEqual([KIND_PICTURE, KIND_PICTURE]);
  });

  it('should return the correct kind for .MAP, .MAB, .WAV, .IS and .MTB files', () => {
    expect(
      map(['M1.MAP', 'B1.MAB', 'SND/CLICK.WAV', 'INTRO.IS', 'TABLE.MTB'], readAssetKind),
    ).toEqual([KIND_MAIN_MAP, KIND_BATTLE_MAP, KIND_SOUND, KIND_VIDEO, KIND_COLOR_TABLE]);
  });

  it('should return the correct kind for .EXE, .CFG, .TXT and .RES files', () => {
    expect(
      map(['GAME.EXE', 'GAME.CFG', 'OPTIONS.CFG', 'README.TXT', 'DATA/DATA.RES'], readAssetKind),
    ).toEqual([KIND_EXECUTABLE, KIND_INSTALL_CONFIG, KIND_GAME_OPTIONS, KIND_TEXT, KIND_ARCHIVE]);
  });

  it('should use the folder name to return the kind of a .DAT file', () => {
    expect(map(['SAVE/0.DAT', 'STRATEG/RULES.DAT', 'SAVE/8_ALT.DAT'], readAssetKind)).toEqual([
      KIND_SAVE_GAME,
      KIND_RULE_BASE,
      KIND_SAVE_GAME,
    ]);
  });

  it('should return KIND_PRIORITY_LIST for STRATEG/PRIOR', () => {
    expect(readAssetKind('STRATEG/PRIOR')).toBe(KIND_PRIORITY_LIST);
  });

  it('should ignore the letter case of the path', () => {
    expect(map(['gfx/walk.s32', 'save/1.dat'], readAssetKind)).toEqual([
      KIND_SPRITE_SET,
      KIND_SAVE_GAME,
    ]);
  });

  it('should return KIND_RAW for unknown file names', () => {
    expect(map(['VFS.RSC', 'DOS4GW.EXE/..', 'SOMETHING'], readAssetKind)).toEqual([
      KIND_RAW,
      KIND_RAW,
      KIND_RAW,
    ]);
  });

  it('should return KIND_RAW for a .DAT file outside the known folders', () => {
    expect(readAssetKind('WHATEVER.DAT')).toBe(KIND_RAW);
  });
});

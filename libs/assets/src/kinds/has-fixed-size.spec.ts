import { describe, expect, it } from 'vitest';

import {
  KIND_BATTLE_MAP,
  KIND_GAME_OPTIONS,
  KIND_INSTALL_CONFIG,
  KIND_MAIN_MAP,
  KIND_PALETTE,
  KIND_PICTURE,
  KIND_RAW,
  KIND_RULE_BASE,
  KIND_SAVE_GAME,
  KIND_SOUND,
  KIND_SPRITE_SET,
  KIND_VIDEO,
} from './consts';
import { hasFixedSize } from './has-fixed-size';

describe('hasFixedSize', () => {
  it('should return true for a main map', () => {
    expect(hasFixedSize(KIND_MAIN_MAP)).toBe(true);
  });

  it('should return true for a battle map', () => {
    expect(hasFixedSize(KIND_BATTLE_MAP)).toBe(true);
  });

  it('should return true for a palette', () => {
    expect(hasFixedSize(KIND_PALETTE)).toBe(true);
  });

  it('should return true for the install config and the game options', () => {
    expect([hasFixedSize(KIND_INSTALL_CONFIG), hasFixedSize(KIND_GAME_OPTIONS)]).toEqual([
      true,
      true,
    ]);
  });

  it('should return true for a save game', () => {
    expect(hasFixedSize(KIND_SAVE_GAME)).toBe(true);
  });

  it('should return false for a sprite set', () => {
    expect(hasFixedSize(KIND_SPRITE_SET)).toBe(false);
  });

  it('should return false for a picture', () => {
    expect(hasFixedSize(KIND_PICTURE)).toBe(false);
  });

  it('should return false for a sound', () => {
    expect(hasFixedSize(KIND_SOUND)).toBe(false);
  });

  it('should return false for a video', () => {
    expect(hasFixedSize(KIND_VIDEO)).toBe(false);
  });

  it('should return false for the rule base', () => {
    expect(hasFixedSize(KIND_RULE_BASE)).toBe(false);
  });

  it('should return false for a raw file', () => {
    expect(hasFixedSize(KIND_RAW)).toBe(false);
  });
});

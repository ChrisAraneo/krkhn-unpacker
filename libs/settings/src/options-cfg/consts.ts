export const OPTIONS_SIZE = 27;

export const ANIMATIONS_OFFSET = 0x00;
export const GRID_OFFSET = 0x04;
export const DEBUG_TEXT_OFFSET = 0x08;
export const FAST_MOVE_OFFSET = 0x0c;
export const MUSIC_OFFSET = 0x10;
export const SFX_OFFSET = 0x14;
export const SCROLL_SPEED_OFFSET = 0x18;
export const MOUSE_SPEED_OFFSET = 0x19;
export const BRIGHTNESS_OFFSET = 0x1a;

/**
 * What the executable's own static initialiser holds: the cut-scene animations
 * on and everything else off.  A missing `OPTIONS.CFG` leaves the game with
 * exactly these.
 */
export const DEFAULT_ANIMATIONS = 1;

export const SPEED_LIMIT = 16;
export const BRIGHTNESS_LIMIT = 64;
